'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
  User,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SocialLinkButton } from '@/components/ui/SocialLinkButton';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'idle' | 'success' | 'error' | 'unconfigured';
    message?: string;
  }>({ type: 'idle' });

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter at least 2 characters.';
    if (!EMAIL_PATTERN.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (subject.trim().length < 3) next.subject = 'Please enter a subject (3+ characters).';
    if (message.trim().length < 10) next.message = 'Please enter a message (10+ characters).';
    return next;
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi Hruday,\n\nName: ${name}\nEmail: ${email}\n\n${message}`
  )}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const clientErrors = validateClient();
    setErrors(clientErrors);

    if (Object.keys(clientErrors).length > 0) {
      setStatus({ type: 'error', message: 'Please fix the validation errors highlighted below.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
        error?: string;
        message?: string;
        fieldErrors?: FormErrors;
      };

      if (response.ok && payload.ok) {
        setStatus({
          type: 'success',
          message: payload.message || 'Your message has been delivered successfully.',
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setErrors({});
        return;
      }

      if (payload.fieldErrors) {
        setErrors(payload.fieldErrors);
      }

      if (payload.code === 'EMAIL_NOT_CONFIGURED') {
        setStatus({
          type: 'unconfigured',
          message: payload.error,
        });
      } else {
        setStatus({
          type: 'error',
          message: payload.error || 'Unable to send message right now. Please try emailing directly.',
        });
      }
    } catch {
      setStatus({
        type: 'error',
        message: 'Network error while reaching the contact API. Please use the direct email link.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something"
          highlight="Amazing Together."
          description="I'm always interested in connecting with developers, exploring innovative technologies, and contributing to impactful software projects."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="glass-card glow-border flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <User className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">Name</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">{PROFILE.name}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block text-sm font-medium text-cyan-300 hover:underline"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">Phone</p>
                  <a
                    href={PROFILE.phoneHref}
                    className="mt-0.5 block text-sm font-medium text-slate-100 hover:text-cyan-200"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-300">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">Location</p>
                  <p className="mt-0.5 text-sm font-medium text-slate-100">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
              <a
                href={`mailto:${PROFILE.email}`}
                className="glow-border inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:shadow-[0_0_20px_rgba(34,211,238,0.25)]"
              >
                <Mail className="h-4 w-4 text-cyan-300" />
                <span>Email</span>
              </a>
              <SocialLinkButton platform="linkedin" url={PROFILE.linkedinUrl} showLabel />
              <SocialLinkButton platform="github" url={PROFILE.githubUrl} showLabel />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="glass-card glow-border rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, internship, or inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full resize-none rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-400/60 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status.type !== 'idle' && (
                <div
                  role="status"
                  className={`rounded-2xl border p-4 text-xs leading-relaxed ${
                    status.type === 'success'
                      ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                      : status.type === 'unconfigured'
                        ? 'border-amber-400/35 bg-amber-500/10 text-amber-100'
                        : 'border-rose-400/35 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {status.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    )}
                    <div className="space-y-2">
                      <p>{status.message}</p>
                      {status.type === 'unconfigured' && (
                        <a
                          href={mailtoHref}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300/40 bg-amber-400/15 px-3 py-1.5 font-mono text-[11px] font-medium text-amber-100 hover:bg-amber-400/25"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Open Message in Email App
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="glow-border inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-[0_0_24px_rgba(34,211,238,0.28)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                  <Send className="h-4 w-4 text-cyan-300" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
