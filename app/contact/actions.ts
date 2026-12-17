'use server';

import { createHash } from 'node:crypto';
import ContactEmail from '@/emails/contact-email';
import { sendEmail } from '@/lib/email';

export type ContactState = { ok: boolean; message: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const from = String(formData.get('email') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();

  if (!EMAIL_RE.test(from) || message.length < 10 || message.length > 5000) {
    return { ok: false, message: 'Enter a valid email and a message of 10 to 5,000 characters.' };
  }

  // Same sender + same text = same key, so a double-click sends one email.
  const key = createHash('sha256').update(`${from}\n${message}`).digest('hex');

  try {
    await sendEmail({
      to: 'support@acme.com',
      replyTo: from,
      subject: `Contact form: ${from}`,
      react: ContactEmail({ from, message }),
      idempotencyKey: `contact/${key}`,
    });
    return { ok: true, message: 'Thanks! We reply within one business day.' };
  } catch {
    return { ok: false, message: 'We could not send your message. Please try again.' };
  }
}
