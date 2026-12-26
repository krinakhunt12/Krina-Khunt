// Sign-in for /admin: one owner, checked against the ADMIN_EMAIL and ADMIN_PASSWORD secrets.
import { stats } from './stats.js';

const COOKIE = '__Host-admin';
const HOURS = 8;

const bytes = text => new TextEncoder().encode(text);
const digest = text => crypto.subtle.digest('SHA-256', bytes(text));
const same = async (a, b) => crypto.subtle.timingSafeEqual(await digest(a), await digest(b));
const base64 = buffer => btoa(String.fromCharCode(...new Uint8Array(buffer))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

/** STATS_PASSWORD is the older name, still accepted. */
export const account = env => {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = env.ADMIN_PASSWORD || env.STATS_PASSWORD;
  return email && password ? { email, password } : null;
};

export async function checkLogin(env, email, password) {
  const owner = account(env);
  // Both are always compared, so the time taken does not say which one was wrong.
  const [emailOk, passwordOk] = await Promise.all([same(email.trim().toLowerCase(), owner.email), same(password, owner.password)]);
  return emailOk && passwordOk;
}

/** Signed with the credentials, so changing either one signs every browser out. */
async function sign(env, text) {
  const { email, password } = account(env);
  const key = await crypto.subtle.importKey('raw', bytes(`${email}\n${password}`), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return base64(await crypto.subtle.sign('HMAC', key, bytes(text)));
}

const cookie = (value, seconds) => `${COOKIE}=${value}; Max-Age=${seconds}; Path=/; HttpOnly; Secure; SameSite=Strict`;

export async function startSession(env) {
  const data = `${Date.now() + HOURS * 3_600_000}.${await stats(env).sessionNumber()}`;
  return cookie(`${data}.${await sign(env, data)}`, HOURS * 3600);
}

export async function signedIn(request, env) {
  const value = (request.headers.get('Cookie') ?? '').split('; ').find(c => c.startsWith(`${COOKIE}=`))?.slice(COOKIE.length + 1);
  const [expires, number, signature] = (value ?? '').split('.');
  if (!signature || !(Number(expires) > Date.now())) return false;
  if (!(await same(signature, await sign(env, `${expires}.${number}`)))) return false;
  return Number(number) === (await stats(env).sessionNumber());
}

/** Signing out ends every session, so a copied cookie stops working too. */
export async function endSession(env) {
  await stats(env).endSessions();
  return cookie('', 0);
}

export const visitorKey = async request => base64(await digest(`admin|${request.headers.get('CF-Connecting-IP') ?? ''}`));
