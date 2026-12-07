import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function requiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing env: ${name}`);
  return value;
}

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => null);
    if (!body || typeof body !== 'object') {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const name = String((body as Record<string, unknown>).name || '').trim();
    const email = String((body as Record<string, unknown>).email || '').trim();
    const phone = String((body as Record<string, unknown>).phone || '').trim();
    const office = String((body as Record<string, unknown>).office || '').trim();
    const subject = String((body as Record<string, unknown>).subject || '').trim();
    const message = String((body as Record<string, unknown>).message || '').trim();

    if (!name || !email || !subject || !message || !EMAIL_REGEX.test(email)) {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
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

    const prefix = (process.env.CONTACT_SUBJECT_PREFIX || '[Website Enquiry]').trim();
    const to = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || '';
    const fromEmail = process.env.CONTACT_FROM_EMAIL || process.env.SMTP_USER || '';
    const fromName = process.env.CONTACT_FROM_NAME || 'Hirush Automail';

    if (!to || !fromEmail) {
      return NextResponse.json({ error: 'Mail configuration missing' }, { status: 500 });
    }

    const info = await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to,
      replyTo: email,
      subject: `${prefix} ${subject}`.trim(),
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
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Contact form email error:', message);
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 });
  }
}
