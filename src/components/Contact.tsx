'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { track } from '@/lib/track';
import Turnstile from './Turnstile';

const EMAIL = 'krinakhunt12@gmail.com';
const INQUIRIES = ['Job opportunity', 'Freelance project', 'Collaboration', 'General question'];
// Off under `next dev`, which has no Worker to verify the check.
const SITE_KEY = process.env.NODE_ENV === 'development' ? '' : process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const Contact = () => {
  const [sending, setSending] = useState(false);
  // A token works once, so the widget is redrawn after every attempt.
  const [attempt, setAttempt] = useState(0);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    // A build without the key cannot send, so hand the message to the visitor's email app instead.
    if (!process.env.NEXT_PUBLIC_CONTACT_KEY && !SITE_KEY) {
      const subject = encodeURIComponent(`New inquiry: ${data.get('inquiry_type')}`);
      const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')} (${data.get('email')})`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      toast('Opening your email app to send this');
      return;
    }
    const token = data.get('cf-turnstile-response');
    data.delete('cf-turnstile-response');
    if (SITE_KEY && !token) {
      toast('Finish the security check, then send again');
      return;
    }
    data.append('subject', `New inquiry: ${data.get('inquiry_type')}`);
    data.append('from_name', String(data.get('name')));
    setSending(true);
    try {
      let key = process.env.NEXT_PUBLIC_CONTACT_KEY;
      if (SITE_KEY) {
        const check = await fetch('/api/contact-check', { method: 'POST', body: JSON.stringify({ token }) }).then(r => r.json());
        if (!check.ok) throw new Error('not verified');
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
    <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <p className="text-lg text-muted">Hiring, or have something to build? Send a message, or reach me directly.</p>
        <ul className="mt-6 space-y-3 text-lg font-semibold">
          <li><a className="underline decoration-accent decoration-2 underline-offset-4" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
          <li><a className="underline decoration-line decoration-2 underline-offset-4" href="https://www.linkedin.com/in/krinakhunt" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a className="underline decoration-line decoration-2 underline-offset-4" href="https://github.com/krinakhunt12" target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
        </ul>
      </div>

      <form onSubmit={submit} className="panel space-y-4 p-6 md:p-8">
        {/* Honeypot: people never see it, and web3forms drops anything that ticks it */}
        <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-semibold">Name<input className="field mt-1 font-normal" name="name" autoComplete="name" maxLength={100} required /></label>
          <label className="block text-sm font-semibold">Email<input className="field mt-1 font-normal" type="email" name="email" autoComplete="email" maxLength={200} required /></label>
        </div>
        <label className="block text-sm font-semibold">What is it about?
          <select className="field mt-1 font-normal" name="inquiry_type" required defaultValue="">
            <option value="" disabled>Choose one</option>
            {INQUIRIES.map(o => <option key={o}>{o}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">Message<textarea className="field mt-1 font-normal" name="message" rows={5} maxLength={5000} required /></label>
        {SITE_KEY && <Turnstile key={attempt} siteKey={SITE_KEY} />}
        <button type="submit" disabled={sending} className="btn btn-primary w-full disabled:opacity-60">{sending ? 'Sending…' : 'Send message'}</button>
      </form>
    </div>
  );
};

export default Contact;
