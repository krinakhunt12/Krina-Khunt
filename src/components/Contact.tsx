'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { SITE } from '@/lib/site';
import { track } from '@/lib/track';
import CopyEmail from './CopyEmail';
import Turnstile from './Turnstile';

const EMAIL = SITE.email;
// `label` is what arrives in the email, so it stays readable there.
const TOPICS = [
  { symbol: 'Jb', label: 'Job opportunity', hint: 'A role on your team' },
  { symbol: 'Fr', label: 'Freelance project', hint: 'Something to build' },
  { symbol: 'Cb', label: 'Collaboration', hint: 'Work on it together' },
  { symbol: 'Hi', label: 'General question', hint: 'Or just say hello' },
];
const LINKS = [
  { symbol: 'Em', name: 'Email', value: EMAIL, href: `mailto:${EMAIL}` },
  { symbol: 'In', name: 'LinkedIn', value: 'in/krinakhunt', href: SITE.linkedin },
  { symbol: 'Gh', name: 'GitHub', value: 'krinakhunt12', href: SITE.github },
];
const LIMIT = 5000;
// Off under `next dev`, which has no Worker to verify the check.
const SITE_KEY = process.env.NODE_ENV === 'development' ? '' : process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const Contact = () => {
  const [sending, setSending] = useState(false);
  // A token works once, so the widget is redrawn after every attempt.
  const [attempt, setAttempt] = useState(0);
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [length, setLength] = useState(0);

  const chosen = TOPICS.find(t => t.label === topic);
  const first = name.trim().split(/\s+/)[0];

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const token = data.get('cf-turnstile-response');
    data.delete('cf-turnstile-response');
    if (SITE_KEY && !token) {
      toast('Finish the security check, then send again');
      return;
    }
    // Web3Forms lays the email out itself; the subject and sender name are what can be set.
    data.append('subject', `${data.get('Topic')} from ${data.get('name')} · krinakhunt.in`);
    data.append('from_name', `${data.get('name')} via krinakhunt.in`);
    setSending(true);
    try {
      let key = process.env.NEXT_PUBLIC_CONTACT_KEY;
      if (SITE_KEY) {
        const res = await fetch('/api/contact-check', { method: 'POST', body: JSON.stringify({ token }) });
        const check = await res.json();
        // 503 means the Worker has no secret to check with. That is a setup gap, not a bot, so the message still goes.
        if (!check.ok && res.status !== 503) throw new Error('not verified');
        key = check.key || key;
      }
      data.append('access_key', key!);
      const res = await fetch(process.env.NEXT_PUBLIC_CONTACT_API!, { method: 'POST', body: data });
      const json = await res.json();
      if (!json.success) throw new Error('rejected');
      toast.success('Message sent');
      track('event', 'Message sent');
      form.reset();
    } catch {
      toast.error(`Message not sent. Please email ${EMAIL}`);
    } finally {
      setAttempt(n => n + 1);
      setSending(false);
    }
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:items-start">
      <div>
        <p className="text-2xl md:text-3xl">Hiring, or have something to build?</p>
        <p className="mt-2 text-lg text-muted">Send a message, or reach me directly.</p>
        <ul className="mt-8 space-y-3">
          {LINKS.map(l => (
            <li key={l.symbol}>
              <a href={l.href} className="contact-element group" {...(l.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}>
                <b aria-hidden="true">{l.symbol}</b>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">{l.name}</span>
                  <span className="block font-semibold break-all">{l.value}</span>
                </span>
                <span aria-hidden="true" className="text-xl text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent">↗</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-4"><CopyEmail email={EMAIL} /></div>
      </div>

      <form onSubmit={submit} onReset={() => { setName(''); setTopic(''); setLength(0); }} className="panel overflow-hidden">
        {/* The message as a reaction, filled in as the form is */}
        <p className="reaction" aria-hidden="true">
          <span data-on={Boolean(first)}>{first || 'You'}</span><i>+</i>
          <span data-on={Boolean(chosen)}>{chosen?.label ?? 'Your idea'}</span><i>→</i>
          <span data-on={Boolean(first && chosen && length)}>A reply from Krina</span>
        </p>

        <div className="space-y-5 p-6 md:p-8">
          {/* Honeypot: people never see it, and web3forms drops anything that ticks it */}
          <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <fieldset>
            <legend className="text-sm font-semibold">What is it about?</legend>
            <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TOPICS.map(t => (
                <label key={t.symbol} className="topic">
                  <input type="radio" name="Topic" value={t.label} required className="sr-only" checked={topic === t.label} onChange={() => setTopic(t.label)} />
                  <b aria-hidden="true">{t.symbol}</b>
                  <span className="text-sm font-semibold">{t.label}</span>
                  <small>{t.hint}</small>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold">Name<input className="field mt-1 font-normal" name="name" autoComplete="name" maxLength={100} required value={name} onChange={e => setName(e.target.value)} /></label>
            <label className="block text-sm font-semibold">Email<input className="field mt-1 font-normal" type="email" name="email" autoComplete="email" maxLength={200} required /></label>
          </div>

          <label className="block text-sm font-semibold">
            <span className="flex justify-between">Message<span className="font-normal text-muted" aria-hidden="true">{length} / {LIMIT}</span></span>
            <textarea className="field mt-1 font-normal" name="message" rows={5} maxLength={LIMIT} required placeholder={chosen?.label === 'Job opportunity' ? 'The role, the company and how to reach you' : 'What do you have in mind?'} onChange={e => setLength(e.target.value.length)} />
          </label>

          {SITE_KEY && <Turnstile key={attempt} siteKey={SITE_KEY} />}
          <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:opacity-60">{sending ? 'Sending…' : 'Send message'}</button>
        </div>
      </form>
    </div>
  );
};

export default Contact;
