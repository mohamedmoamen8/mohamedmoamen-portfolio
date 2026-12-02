import { useState } from 'react';
import type { FormEvent } from 'react';
import { profile } from '../data';
import { Reveal } from './Reveal';

type Status = 'idle' | 'sending' | 'success' | 'error';

// Set VITE_FORMSPREE_ENDPOINT in .env (see .env.example). Falls back gracefully.
const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

interface Errors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<Errors>({});

  const validate = (data: FormData): Errors => {
    const e: Errors = {};
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (name.length < 2) e.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Please enter a valid email.';
    if (message.length < 10) e.message = 'A little more detail, please (10+ characters).';
    return e;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus('sending');
    try {
      if (!ENDPOINT) {
        // No endpoint configured: simulate a successful send for local preview.
        await new Promise((r) => setTimeout(r, 700));
      } else {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        });
        if (!res.ok) throw new Error('Request failed');
      }
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="section">
      <div className="wrap">
        <Reveal>
          <h2 className="section-title">contact</h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="overflow-hidden rounded-card border border-line bg-surface shadow-soft">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e0806f]" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                <span className="ml-2 font-mono text-xs text-muted">
                  guest@mohamed-portfolio: send-message
                </span>
              </div>

              <form onSubmit={onSubmit} noValidate className="space-y-4 p-4 sm:p-5">
                <Field
                  label="name"
                  name="name"
                  placeholder="your name"
                  error={errors.name}
                  type="text"
                  autoComplete="name"
                />
                <Field
                  label="email"
                  name="email"
                  placeholder="you@example.com"
                  error={errors.email}
                  type="email"
                  autoComplete="email"
                />
                <div>
                  <label htmlFor="cf-message" className="mb-1 block font-mono text-xs text-muted">
                    <span className="text-accent">$ </span>message
                  </label>
                  <textarea
                    id="cf-message"
                    name="message"
                    rows={4}
                    placeholder="type your message here..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'cf-message-err' : undefined}
                    className="w-full resize-y rounded-lg border border-line bg-surface-2 px-3 py-2 font-mono text-sm text-text caret-accent outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
                  />
                  {errors.message && (
                    <p id="cf-message-err" className="mt-1 font-mono text-xs text-[#e0806f]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="btn btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === 'sending' ? 'sending…' : 'send'}
                  </button>
                  <StatusMessage status={status} />
                </div>
              </form>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-widest text-muted">reach me</p>
              <IconLink href={`mailto:${profile.email}`} icon="✉" text={profile.email} />
              <IconLink href={profile.phoneHref} icon="☎" text={profile.phone} />
              <IconLink href={profile.github} icon="◐" text="github.com/mohamedmoamen8" external />
              <IconLink
                href={profile.linkedin}
                icon="in"
                text="linkedin.com/in/mohamed-moamen"
                external
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field(props: {
  label: string;
  name: string;
  placeholder: string;
  error?: string;
  type: string;
  autoComplete: string;
}) {
  const { label, name, placeholder, error, type, autoComplete } = props;
  return (
    <div>
      <label htmlFor={`cf-${name}`} className="mb-1 block font-mono text-xs text-muted">
        <span className="text-accent">$ </span>
        {label}
      </label>
      <input
        id={`cf-${name}`}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `cf-${name}-err` : undefined}
        className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 font-mono text-sm text-text caret-accent outline-none transition-colors placeholder:text-muted/70 focus:border-accent"
      />
      {error && (
        <p id={`cf-${name}-err`} className="mt-1 font-mono text-xs text-[#e0806f]">
          {error}
        </p>
      )}
    </div>
  );
}

function StatusMessage({ status }: { status: Status }) {
  if (status === 'success')
    return (
      <span className="font-mono text-xs text-accent" role="status">
        ✓ sent — talk soon.
      </span>
    );
  if (status === 'error')
    return (
      <span className="font-mono text-xs text-[#e0806f]" role="alert">
        failed — try again.
      </span>
    );
  return null;
}

function IconLink(props: {
  href: string;
  icon: string;
  text: string;
  external?: boolean;
}) {
  const { href, icon, text, external } = props;
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="inline-flex w-fit items-center gap-3 rounded-lg border border-line bg-surface px-3 py-2 font-mono text-xs text-text transition-all duration-200 ease-calm hover:-translate-y-0.5 hover:border-accent hover:text-accent"
    >
      <span className="w-5 text-center text-sm text-accent" aria-hidden="true">
        {icon}
      </span>
      {text}
    </a>
  );
}