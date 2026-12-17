import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton, SectionHeader } from './MotionPrimitives';

/**
 * Contact Section & Footer:
 * - Interactive contact form supporting Formspree/Web3Forms endpoint (if configured),
 *   Netlify Forms (when hosted on Netlify), and automatic mailto fallback.
 * - Direct contact details with one-click email copy.
 */
export function ContactFooter() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked in restricted contexts
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({ type: 'error', text: 'Please fill in your name, email, and message.' });
      return;
    }

    setStatus({ type: 'sending', text: 'Sending your message...' });

    // Option 1: Custom Formspree / API endpoint configured in portfolioData.js
    if (PERSONAL_INFO.formEndpoint) {
      try {
        const res = await fetch(PERSONAL_INFO.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });
        if (res.ok) {
          setStatus({
            type: 'success',
            text: 'Message sent! Thank you for reaching out — I will reply soon.',
          });
          setFormData({ name: '', email: '', message: '' });
          return;
        }
      } catch {
        // Fall through to mailto fallback
      }
    }

    // Option 2: Try Netlify Forms endpoint when deployed on Netlify
    try {
      const encoded = new URLSearchParams({
        'form-name': 'contact',
        name: trimmedName,
        email: trimmedEmail,
        message: trimmedMessage,
      }).toString();

      const netlifyRes = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encoded,
      });

      // Only treat as real Netlify submission if hosted in production (not local Vite HTML fallback)
      if (netlifyRes.ok && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1') {
        setStatus({
          type: 'success',
          text: 'Message submitted! Thank you for connecting.',
        });
        setFormData({ name: '', email: '', message: '' });
        return;
      }
    } catch {
      // Fall through to mailto
    }

    // Option 3: Reliable mailto fallback that works everywhere (local, Vercel, static hosting)
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );
    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;

    setStatus({
      type: 'success',
      text: `Opened your email client to send directly to ${PERSONAL_INFO.email}.`,
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <>
      <section id="contact" className="relative py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Get In Touch"
            title="Let's Connect on Data & Analytics"
            subtitle="Looking for a Data Analyst role or internship collaboration. Reach out directly via email, phone, LinkedIn, or the form below."
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Direct Contact Cards */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="space-y-4 lg:col-span-5"
            >
              {/* Email Card with Copy Button */}
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-300">
                      <Mail className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="mt-0.5 block break-all text-sm font-semibold text-slate-900 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-700 dark:text-slate-300 dark:hover:text-cyan-300"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Phone Card */}
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-300">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <a
                      href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 block text-sm font-semibold text-slate-900 hover:text-cyan-600 dark:text-white dark:hover:text-cyan-300"
                    >
                      {PERSONAL_INFO.phone}
                    </a>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="glass-card rounded-2xl p-5">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/12 text-cyan-600 dark:text-cyan-300">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* LinkedIn, GitHub & Resume Row */}
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  <LinkedinIcon className="h-4 w-4 text-cyan-500" />
                  LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:text-slate-200 dark:hover:text-cyan-300"
                >
                  <GithubIcon className="h-4 w-4 text-cyan-500" />
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download={PERSONAL_INFO.resumeFileName}
                  className="glass-card inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-cyan-700 transition hover:border-cyan-500/50 dark:text-cyan-300"
                >
                  <Download className="h-4 w-4" />
                  Download Resume (PDF)
                </a>
              </div>
            </motion.div>

            {/* Right Column: Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
            >
              <form
                name="contact"
                method="POST"
                data-netlify="true"
                onSubmit={handleSubmit}
                className="space-y-5"
                noValidate
              >
                <input type="hidden" name="form-name" value="contact" />

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Recruiter / Hiring Manager"
                      className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/75 dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/75 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share role details, project feedback, or interview availability..."
                    className="mt-2 w-full resize-y rounded-xl border border-slate-300/80 bg-white/80 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cyan-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900/75 dark:text-white"
                  />
                </div>

                {status.text && (
                  <p
                    role="status"
                    className={`rounded-xl px-4 py-2.5 text-xs font-medium ${
                      status.type === 'error'
                        ? 'bg-rose-500/12 text-rose-600 dark:text-rose-300'
                        : 'bg-cyan-500/12 text-cyan-700 dark:text-cyan-300'
                    }`}
                  >
                    {status.text}
                  </p>
                )}

                <MagneticButton>
                  <button
                    type="submit"
                    disabled={status.type === 'sending'}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:brightness-110 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status.type === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>
                </MagneticButton>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/70 py-10 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
          <div className="text-center sm:text-left">
            <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {PERSONAL_INFO.location} · Built with React, Tailwind CSS &amp; Framer Motion
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email Pranav Thakare"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:border-cyan-500/50 hover:text-cyan-600 dark:border-slate-800 dark:text-slate-300 dark:hover:text-cyan-300"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
