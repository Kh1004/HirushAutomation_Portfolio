import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import {
  CONTACT_ALLOWED_OFFICES,
  CONTACT_EMAIL_REGEX,
  CONTACT_LIMITS,
  CONTACT_PHONE_REGEX,
} from '@/lib/contact';

const ALLOWED_OFFICES = new Set<string>(CONTACT_ALLOWED_OFFICES);

type RateLimitEntry = { count: number; resetAt: number };
const rateLimitStore = new Map<string, RateLimitEntry>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

function cleanSingleLine(value: unknown, max: number) {
  return String(value ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, max);
}

function cleanMultiline(value: unknown, max: number) {
  return String(value ?? '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim()
    .slice(0, max);
}

function getClientIp(req: Request) {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown';
  return req.headers.get('x-real-ip') || 'unknown';
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX) return true;
  entry.count += 1;
  return false;
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const data = body as Record<string, unknown>;
    const honeypot = cleanSingleLine(data.companyWebsite, 100);
    if (honeypot) {
      return NextResponse.json({ ok: true });
    }

    const name = cleanSingleLine(data.name, CONTACT_LIMITS.name);
    const email = cleanSingleLine(data.email, CONTACT_LIMITS.email).toLowerCase();
    const phone = cleanSingleLine(data.phone, CONTACT_LIMITS.phone);
    const office = cleanSingleLine(data.office, 40);
    const subject = cleanSingleLine(data.subject, CONTACT_LIMITS.subject);
    const message = cleanMultiline(data.message, CONTACT_LIMITS.message);

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }
    if (name.length < 2 || subject.length < 3 || message.length < 10) {
      return NextResponse.json({ error: 'Please provide more details.' }, { status: 400 });
    }
    if (!CONTACT_EMAIL_REGEX.test(email) || email.length > CONTACT_LIMITS.email) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }
    if (phone && !CONTACT_PHONE_REGEX.test(phone)) {
      return NextResponse.json({ error: 'Please enter a valid contact number.' }, { status: 400 });
    }
    if (office && !ALLOWED_OFFICES.has(office)) {
      return NextResponse.json({ error: 'Invalid office selection.' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'mail.privateemail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: (process.env.SMTP_SECURE || 'true') === 'true',
      auth: {
        user: requiredEnv('SMTP_USER'),
        pass: requiredEnv('SMTP_PASS'),
      },
    });

    const rawPrefix = process.env.CONTACT_SUBJECT_PREFIX;
    const prefix = rawPrefix === undefined ? '[Website Enquiry]' : cleanSingleLine(rawPrefix, 60);
    const to = cleanSingleLine(process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || '', 254);
    const fromEmail = cleanSingleLine(process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER || '', 254);
    const fromName = cleanSingleLine(process.env.CONTACT_FROM_NAME || 'Hirush Automail', 100);

    if (!to || !fromEmail || !CONTACT_EMAIL_REGEX.test(to) || !CONTACT_EMAIL_REGEX.test(fromEmail)) {
      console.error('Contact form mail configuration invalid');
      return NextResponse.json({ error: 'Mail configuration error' }, { status: 500 });
    }

    const info = await transporter.sendMail({
      from: `"${fromName.replace(/"/g, '')}" <${fromEmail}>`,
      to,
      replyTo: email,
      subject: prefix ? `${prefix} ${subject}`.trim() : subject,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Contact Number: ${phone || '-'}`,
        `Office: ${office || '-'}`,
        `Subject: ${subject}`,
        '',
        'Message:',
        message,
      ].join('\n'),
    });

    console.log('Contact form email sent:', {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
      response: info.response,
      envelope: info.envelope,
    });

    return NextResponse.json({ ok: true, messageId: info.messageId });
  } catch (error) {
    console.error('Contact form email error:', error);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
