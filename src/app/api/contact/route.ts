import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validatePayload(body: unknown): {
  valid: boolean;
  errors?: Record<string, string>;
  data?: ContactPayload;
} {
  if (!body || typeof body !== 'object') {
    return { valid: false, errors: { form: 'Invalid request body.' } };
  }

  const raw = body as Record<string, unknown>;
  const name = typeof raw.name === 'string' ? raw.name.trim() : '';
  const email = typeof raw.email === 'string' ? raw.email.trim() : '';
  const subject = typeof raw.subject === 'string' ? raw.subject.trim() : '';
  const message = typeof raw.message === 'string' ? raw.message.trim() : '';

  const errors: Record<string, string> = {};

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Please enter your name (2–100 characters).';
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  if (subject.length < 3 || subject.length > 150) {
    errors.subject = 'Please enter a subject (3–150 characters).';
  }
  if (message.length < 10 || message.length > 4000) {
    errors.message = 'Please enter a message (10–4000 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: { name, email, subject, message },
  };
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Malformed JSON payload.' },
      { status: 400 }
    );
  }

  const validation = validatePayload(body);
  if (!validation.valid || !validation.data) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Validation failed. Please check the highlighted fields.',
        fieldErrors: validation.errors,
      },
      { status: 422 }
    );
  }

  const { name, email, subject, message } = validation.data;
  const recipient = process.env.CONTACT_TO_EMAIL || 'hrudayg@outlook.com';

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  if (resendApiKey) {
    const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `Portfolio Contact <${fromEmail}>`,
        to: [recipient],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      }),
    });

    if (!resendResponse.ok) {
      const errorText = await resendResponse.text().catch(() => 'Unknown provider error');
      return NextResponse.json(
        {
          ok: false,
          error: 'Email provider rejected the delivery request.',
          details: errorText,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      provider: 'resend',
      message: 'Your message has been delivered successfully.',
    });
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (smtpHost && smtpUser && smtpPass) {
    const smtpPort = Number(process.env.SMTP_PORT || '587');
    const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;

    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"${name}" <${smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject: `[Portfolio] ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      });

      return NextResponse.json({
        ok: true,
        provider: 'smtp',
        message: 'Your message has been delivered successfully.',
      });
    } catch {
      return NextResponse.json(
        {
          ok: false,
          error: 'Failed to send email via SMTP server. Please verify SMTP credentials.',
        },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      code: 'EMAIL_NOT_CONFIGURED',
      error:
        'Live email transport is not configured on this server yet (set RESEND_API_KEY or SMTP_* variables in .env.local). You can send your message directly using your email client below.',
    },
    { status: 503 }
  );
}
