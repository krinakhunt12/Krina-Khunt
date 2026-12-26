// Cookieless site statistics: daily totals only, kept in one SQLite Durable Object.
import { DurableObject } from 'cloudflare:workers';

const KEEP_DAYS = 400;

/** The calendar day in India, so "today" on the dashboard matches the owner's clock. */
export const today = (offset = 0) => new Date(Date.now() + 5.5 * 3_600_000 - offset * 86_400_000).toISOString().slice(0, 10);

export class SiteStats extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS stats (day TEXT, kind TEXT, name TEXT, n INTEGER, PRIMARY KEY (day, kind, name));
      CREATE TABLE IF NOT EXISTS seen (day TEXT, id TEXT, PRIMARY KEY (day, id));
      CREATE TABLE IF NOT EXISTS salt (day TEXT PRIMARY KEY, value TEXT);
      CREATE TABLE IF NOT EXISTS settings (name TEXT PRIMARY KEY, value TEXT);
      CREATE TABLE IF NOT EXISTS logins (who TEXT, at INTEGER);`);
  }

  add(day, kind, name) {
    this.sql.exec('INSERT INTO stats VALUES (?, ?, ?, 1) ON CONFLICT (day, kind, name) DO UPDATE SET n = n + 1', day, kind, name);
  }

  /** Changes every day and is then thrown away, so a visitor cannot be followed from one day to the next. */
  salt(day) {
    const row = this.sql.exec('SELECT value FROM salt WHERE day = ?', day).toArray()[0];
    if (row) return row.value;
    const value = crypto.randomUUID();
    this.sql.exec('DELETE FROM salt');
    this.sql.exec('DELETE FROM seen');
    this.sql.exec('DELETE FROM stats WHERE day < ?', today(KEEP_DAYS));
    this.sql.exec('INSERT INTO salt VALUES (?, ?)', day, value);
    return value;
  }

  async record({ kind, name, visitor }) {
    const day = today();
    if (kind !== 'view') return this.add(day, kind, name);

    this.add(day, 'view', name);
    this.add(day, 'hour', new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(11, 13));
    const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${this.salt(day)}|${visitor.key}`));
    const id = btoa(String.fromCharCode(...new Uint8Array(bytes)));
    if (visitor.referrer) this.add(day, 'referrer', visitor.referrer);
    if (!this.sql.exec('INSERT OR IGNORE INTO seen VALUES (?, ?) RETURNING id', day, id).toArray().length) return;
    this.add(day, 'visitor', '');
    this.add(day, 'country', visitor.country);
    this.add(day, 'device', visitor.device);
  }

  getPalette() {
    return this.sql.exec("SELECT value FROM settings WHERE name = 'palette'").toArray()[0]?.value ?? null;
  }

  setPalette(id) {
    this.sql.exec("INSERT INTO settings VALUES ('palette', ?) ON CONFLICT (name) DO UPDATE SET value = excluded.value", id);
  }

  // Five wrong passwords from one address lock it out for fifteen minutes.
  lockedOut(who) {
    this.sql.exec('DELETE FROM logins WHERE at < ?', Date.now() - 15 * 60_000);
    return this.sql.exec('SELECT COUNT(*) AS n FROM logins WHERE who = ?', who).one().n >= 5;
  }

  failedLogin(who) {
    this.sql.exec('INSERT INTO logins VALUES (?, ?)', who, Date.now());
  }

  clearLogins(who) {
    this.sql.exec('DELETE FROM logins WHERE who = ?', who);
  }

  sessionNumber() {
    return Number(this.sql.exec("SELECT value FROM settings WHERE name = 'session'").toArray()[0]?.value ?? 0);
  }

  endSessions() {
    this.sql.exec("INSERT INTO settings VALUES ('session', ?) ON CONFLICT (name) DO UPDATE SET value = excluded.value", String(this.sessionNumber() + 1));
  }

  report(days) {
    const since = today(days - 1);
    const top = kind => this.sql.exec('SELECT name, SUM(n) AS n FROM stats WHERE kind = ? AND day >= ? GROUP BY name ORDER BY n DESC, name LIMIT 25', kind, since).toArray();
    return {
      // Totals for the same length of time just before, to show whether things went up or down.
      before: this.sql.exec('SELECT kind, SUM(n) AS n FROM stats WHERE day >= ? AND day < ? GROUP BY kind', today(days * 2 - 1), since).toArray(),
      daily: this.sql.exec('SELECT day, kind, SUM(n) AS n FROM stats WHERE day >= ? GROUP BY day, kind', since).toArray(),
      pages: top('view'),
      clicks: top('click'),
      events: top('event'),
      referrers: top('referrer'),
      countries: top('country'),
      devices: top('device'),
      hours: this.sql.exec("SELECT name, SUM(n) AS n FROM stats WHERE kind = 'hour' AND day >= ? GROUP BY name", since).toArray(),
      bots: top('bot'),
    };
  }
}

export const stats = env => env.STATS.get(env.STATS.idFromName('site'));
