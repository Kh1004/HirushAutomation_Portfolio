'use client';

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { offices, site } from '@/data/site';
import {
  CONTACT_ALLOWED_OFFICES,
  CONTACT_EMAIL_REGEX,
  CONTACT_LIMITS,
  CONTACT_PHONE_REGEX,
} from '@/lib/contact';

const ALLOWED_OFFICES = new Set<string>(CONTACT_ALLOWED_OFFICES);

const FIELD =
  'w-full rounded-lg px-3.5 text-[14px] text-ink bg-white border border-neutral-300 hover:border-neutral-500 focus:outline-none focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 transition-colors';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    office: offices[0].country,
    subject: '',
    message: '',
    companyWebsite: '',
  });
  const [error, setError] = useState<string>('');
  const [sending, setSending] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState<{
    name: string;
    email: string;
    phone: string;
    subject: string;
    office: string;
  } | null>(null);

  // service, product and training buttons link here with ?subject=...
  useEffect(() => {
    const subject = new URLSearchParams(window.location.search).get('subject');
    if (subject) {
      setFormData((prev) => ({ ...prev, subject: subject.slice(0, CONTACT_LIMITS.subject) }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setError('');
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim().toLowerCase();
    const trimmedPhone = formData.phone.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();
    const trimmedOffice = formData.office.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setError('Please complete all required fields.');
      return;
    }
    if (trimmedName.length < 2 || trimmedSubject.length < 3 || trimmedMessage.length < 10) {
      setError('Please provide more details in the form.');
      return;
    }
    if (trimmedName.length > CONTACT_LIMITS.name || trimmedEmail.length > CONTACT_LIMITS.email || trimmedPhone.length > CONTACT_LIMITS.phone || trimmedSubject.length > CONTACT_LIMITS.subject || trimmedMessage.length > CONTACT_LIMITS.message) {
      setError('One or more fields are too long.');
      return;
    }
    if (!CONTACT_EMAIL_REGEX.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (trimmedPhone && !CONTACT_PHONE_REGEX.test(trimmedPhone)) {
      setError('Please enter a valid contact number.');
      return;
    }
    if (!ALLOWED_OFFICES.has(trimmedOffice)) {
      setError('Please select a valid office.');
      return;
    }

    setError('');
    setSending(true);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          office: trimmedOffice,
          subject: trimmedSubject,
          message: trimmedMessage,
          companyWebsite: formData.companyWebsite,
        }),
      });

      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      if (!res.ok) {
        throw new Error(data?.error || 'Failed to send message');
      }

      setSubmittedSummary({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        subject: trimmedSubject,
        office: trimmedOffice,
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        office: trimmedOffice,
        subject: '',
        message: '',
        companyWebsite: '',
      });
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setError('Request timed out. Please try again.');
      } else {
        const message = err instanceof Error ? err.message : 'Could not send message. Please try again.';
        setError(message || 'Could not send message. Please try again.');
      }
    } finally {
      window.clearTimeout(timeout);
      setSending(false);
    }
  };

  return (
    <section className="py-16 md:py-24">
      <div className="container-page">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 grid gap-5 content-start">
            {offices.map((office) => (
              <address
                key={office.id}
                className="relative overflow-hidden rounded-2xl border border-line bg-white p-6 not-italic transition-colors hover:border-brand-red/50 md:p-7"
              >
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] bg-brand-red" />
                <div className="mb-2 flex items-center gap-2 text-[13px] font-bold uppercase tracking-[0.1em] text-brand-red">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-red text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  {office.country}
                </div>
                <h2 className="text-[19px] font-bold text-ink mb-4">{office.company}</h2>
                <div className="flex items-start gap-3 text-[14px] text-body leading-relaxed mb-3">
                  <MapPin className="w-4 h-4 text-brand-red mt-1 shrink-0" />
                  <div>
                    {office.addressLines.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
                {office.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 py-1 text-[14px] text-ink hover:text-brand-red"
                  >
                    <Phone className="w-4 h-4 text-brand-red shrink-0" />
                    <span>{phone}</span>
                  </a>
                ))}
                <a
                  href={`mailto:${office.email}`}
                  className="flex items-center gap-3 py-1 text-[14px] text-ink hover:text-brand-red break-all"
                >
                  <Mail className="w-4 h-4 text-brand-red shrink-0" />
                  <span>{office.email}</span>
                </a>
              </address>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-line bg-mist p-6 md:p-10 lg:col-span-7">
            <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-brand-red" />
            <AnimatePresence mode="wait">
              {submittedSummary ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="h-full min-h-[320px] flex flex-col items-center justify-center text-center p-6 rounded-xl bg-white border border-line"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#B81005]/10 text-[#B81005] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-[20px] font-bold text-ink mb-2">Message Sent</h3>
                  <p className="text-[14px] text-body max-w-[420px] leading-[1.6] mb-5">
                    {submittedSummary.name}
                    {submittedSummary.phone ? ` · ${submittedSummary.phone}` : ''} · {submittedSummary.subject} ({submittedSummary.office})
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="rounded-lg px-4 py-2 text-[13px] font-semibold text-white bg-[#B81005] hover:bg-[#940D05] transition-colors duration-150"
                    >
                      New Message
                    </button>
                    <a
                      href={`mailto:${site.email}?subject=${encodeURIComponent(
                        submittedSummary.subject
                      )}&body=${encodeURIComponent(
                        `Name: ${submittedSummary.name}\nEmail: ${submittedSummary.email}\nContact Number: ${submittedSummary.phone || '-'}\nOffice: ${submittedSummary.office}\nSubject: ${submittedSummary.subject}`
                      )}`}
                      className="rounded-lg px-4 py-2 text-[13px] font-medium text-ink border border-neutral-300 hover:border-brand-red hover:text-brand-red transition-colors duration-150"
                    >
                      {site.email}
                    </a>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-company-website">Company Website</label>
                    <input
                      id="contact-company-website"
                      type="text"
                      name="companyWebsite"
                      value={formData.companyWebsite}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  {error && (
                    <div
                      role="alert"
                      className="rounded-lg p-3 bg-[#B81005]/10 border border-[#B81005]/30 text-[13px] font-medium text-[#940D05]"
                    >
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[13px] font-medium text-ink mb-1.5"
                      >
                        Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        maxLength={CONTACT_LIMITS.name}
                        className={`${FIELD} h-11`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[13px] font-medium text-ink mb-1.5"
                      >
                        Email <span className="text-brand-red">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        maxLength={CONTACT_LIMITS.email}
                        className={`${FIELD} h-11`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[13px] font-medium text-ink mb-1.5"
                      >
                        Contact Number <span className="text-neutral-500 font-normal">(optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        maxLength={CONTACT_LIMITS.phone}
                        className={`${FIELD} h-11`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-office"
                        className="block text-[13px] font-medium text-ink mb-1.5"
                      >
                        Office
                      </label>
                      <select
                        id="contact-office"
                        name="office"
                        value={formData.office}
                        onChange={handleChange}
                        className={`${FIELD} h-11`}
                      >
                        {offices.map((office) => (
                          <option key={office.id} value={office.country}>
                            {office.country}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-[13px] font-medium text-ink mb-1.5"
                    >
                      Subject <span className="text-brand-red">*</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      maxLength={CONTACT_LIMITS.subject}
                      className={`${FIELD} h-11`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[13px] font-medium text-ink mb-1.5"
                    >
                      Message <span className="text-brand-red">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      maxLength={CONTACT_LIMITS.message}
                      className={`${FIELD} py-2.5 min-h-[120px] resize-y`}
                    />
                  </div>

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                    <a
                      href={`mailto:${site.email}`}
                      className="text-[12.5px] font-medium text-brand-red hover:underline"
                    >
                      {site.email}
                    </a>
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2 rounded-lg px-6 py-3 text-[14px] font-semibold text-white bg-brand-red hover:bg-brand-red-dark disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 ml-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B81005]"
                    >
                      <Send className="w-4 h-4" />
                      {sending ? 'Sending...' : 'Send Message'}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
