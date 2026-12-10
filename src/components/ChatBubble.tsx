'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail, Phone, X } from 'lucide-react';
import { contactSection, hero, offices, site } from '@/data/site';

const digits = (phone: string) => phone.replace(/[^\d]/g, '');

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.45 9.45 0 01-4.82-1.32l-.35-.21-3.58.94.96-3.49-.23-.36a9.43 9.43 0 01-1.45-5.04c0-5.22 4.25-9.47 9.48-9.47 2.53 0 4.91.99 6.7 2.78a9.41 9.41 0 012.77 6.7c0 5.22-4.25 9.47-9.47 9.47zm8.06-17.53A11.34 11.34 0 0012.04.62C5.76.62.65 5.73.65 12.01c0 2 .52 3.96 1.52 5.69L.55 23.6l6.04-1.58a11.36 11.36 0 005.44 1.39h.01c6.28 0 11.39-5.11 11.39-11.39 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
  );
}

/* speech-bubble icon with three typing dots */
function BubbleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 7.5A3.5 3.5 0 019.5 4h13A3.5 3.5 0 0126 7.5v10a3.5 3.5 0 01-3.5 3.5H14l-5.5 5v-5h0A3.5 3.5 0 016 17.5v-10z"
        fill="currentColor"
      />
      <circle className="chat-dot" cx="11.5" cy="12.5" r="1.6" fill="var(--chat-dot, #B81005)" />
      <circle className="chat-dot [animation-delay:0.15s]" cx="16" cy="12.5" r="1.6" fill="var(--chat-dot, #B81005)" />
      <circle className="chat-dot [animation-delay:0.3s]" cx="20.5" cy="12.5" r="1.6" fill="var(--chat-dot, #B81005)" />
    </svg>
  );
}

export default function ChatBubble() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [onDark, setOnDark] = useState(false);
  const tab = open ? 0 : -1;

  // turn the bubble white while it sits over a dark or red section (marked data-dark)
  useEffect(() => {
    let frame = 0;
    const check = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const btn = buttonRef.current;
        if (!btn) return;
        const r = btn.getBoundingClientRect();
        const x = r.left + r.width / 2;
        const y = r.top + r.height / 2;
        const dark = document
          .elementsFromPoint(x, y)
          .some((el) => !btn.contains(el) && el.closest('[data-dark]'));
        setOnDark(dark);
      });
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    const t = window.setTimeout(check, 1500);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(t);
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, []);

  // close on Escape or a click outside the panel
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (!panelRef.current?.contains(t) && !buttonRef.current?.contains(t)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <>
      {/* chat window */}
      <div
        ref={panelRef}
        id="chat-panel"
        role="dialog"
        aria-label={contactSection.heading}
        aria-hidden={!open}
        className={`fixed bottom-[96px] right-4 z-50 flex w-[min(370px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-[22px] rounded-br-md bg-white shadow-[0_30px_80px_-20px_rgba(17,19,21,0.55)] ring-1 ring-black/5 transition-all duration-300 sm:right-6 ${
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'invisible translate-y-4 scale-90 opacity-0'
        }`}
      >
        {/* header */}
        <div className="flex items-center gap-3 bg-night px-4 py-3.5 text-white">
          <span className="relative">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white p-1.5">
              <Image src={site.logo} alt="" width={40} height={40} className="h-full w-full object-contain" />
            </span>
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-night bg-emerald-400" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[15px] font-bold">{site.name}</span>
            <span className="block text-[12px] text-emerald-300">{contactSection.eyebrow}</span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            tabIndex={tab}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* conversation */}
        <div className="max-h-[55vh] space-y-4 overflow-y-auto bg-mist px-4 py-5 [background-image:radial-gradient(#E2E2DF_1px,transparent_1.2px)] [background-size:18px_18px]">
          {/* incoming message */}
          <div className="flex items-end gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white p-1 shadow-sm">
              <Image src={site.logo} alt="" width={24} height={24} className="h-full w-full object-contain" />
            </span>
            <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm">
              <p className="text-[14px] font-bold text-ink">{contactSection.heading}</p>
              <p className="mt-1 text-[13px] leading-[1.6] text-body">{hero.description.split('. ')[0]}.</p>
            </div>
          </div>

          {/* reply options */}
          <div className="space-y-2 pl-9">
            {offices.map((office) =>
              office.phones.map((phone) => (
                <div key={phone} className="flex items-center gap-2 rounded-2xl rounded-tr-sm bg-white p-2 pl-4 shadow-sm">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-brand-red">
                      {office.country}
                    </span>
                    <span className="block text-[13.5px] font-semibold text-ink">{phone}</span>
                  </span>
                  <a
                    href={`https://wa.me/${digits(phone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={tab}
                    aria-label={`WhatsApp ${phone}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-white transition-transform hover:scale-110"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={`tel:+${digits(phone)}`}
                    tabIndex={tab}
                    aria-label={`Call ${phone}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-red text-white transition-transform hover:scale-110"
                  >
                    <Phone className="h-4 w-4" />
                  </a>
                </div>
              ))
            )}
            <a
              href={`mailto:${site.email}`}
              tabIndex={tab}
              className="flex items-center gap-3 rounded-2xl rounded-tr-sm bg-white p-2 pl-4 text-[13.5px] font-semibold text-ink shadow-sm transition-colors hover:text-brand-red"
            >
              <span className="min-w-0 flex-1 break-all">{site.email}</span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-night text-white">
                <Mail className="h-4 w-4" />
              </span>
            </a>
          </div>
        </div>

        {/* action */}
        <div className="border-t border-line bg-white p-3">
          <Link
            href={hero.secondaryCta.href}
            onClick={() => setOpen(false)}
            tabIndex={tab}
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-brand-red px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-brand-red-dark"
          >
            {hero.secondaryCta.label}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* launcher */}
      <div className="group fixed bottom-6 right-4 z-50 flex items-center gap-3 sm:right-6">
        {!open && (
          <span className="pointer-events-none hidden translate-x-2 rounded-full bg-night px-4 py-2 ring-1 ring-white/15 text-[13px] font-semibold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
            {contactSection.eyebrow}
          </span>
        )}
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="chat-panel"
          aria-label={open ? 'Close chat' : 'Open chat'}
          style={{ ['--chat-dot' as string]: onDark ? '#ffffff' : '#B81005' }}
          className={`relative flex h-[60px] w-[60px] items-center justify-center rounded-full rounded-br-md transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red ${
            onDark
              ? 'bg-white text-brand-red shadow-[0_15px_35px_-10px_rgba(0,0,0,0.6)]'
              : 'bg-gradient-to-br from-brand-red-light to-brand-red-dark text-white shadow-[0_15px_35px_-10px_rgba(184,16,5,0.85)]'
          }`}
        >
          {!open && <span aria-hidden="true" className={`chat-ping absolute inset-0 rounded-full rounded-br-md border-2 ${onDark ? 'border-white' : 'border-brand-red'}`} />}
          <span className={`absolute transition-all duration-300 ${open ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}>
            <BubbleIcon className="h-8 w-8" />
          </span>
          <span className={`absolute transition-all duration-300 ${open ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}>
            <X className="h-6 w-6" />
          </span>
          {!open && (
            <span aria-hidden="true" className={`absolute right-0.5 top-0.5 h-3.5 w-3.5 rounded-full border-2 bg-emerald-400 ${onDark ? 'border-brand-red' : 'border-white'}`} />
          )}
        </button>
      </div>
    </>
  );
}
