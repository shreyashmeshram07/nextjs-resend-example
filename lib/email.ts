import type { ReactElement } from 'react';
import { resend } from './resend';

const FROM = 'Acme <hello@mail.acme.com>';

// Resend error names that are safe to retry.
const RETRYABLE = new Set([
  'rate_limit_exceeded',
  'concurrent_idempotent_requests',
  'application_error',
  'internal_server_error',
]);

type SendEmailArgs = {
  to: string;
  subject: string;
  react: ReactElement;
  idempotencyKey: string; // e.g. `welcome-user/${user.id}`
  replyTo?: string;
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const backoff = (attempt: number) => 2 ** attempt * 250 + Math.random() * 250; // ~0.5s, ~1s, ~2s

export async function sendEmail(args: SendEmailArgs, maxAttempts = 3): Promise<string> {
  const { to, subject, react, idempotencyKey, replyTo } = args;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    let result;
    try {
      result = await resend.emails.send(
        { from: FROM, to, subject, react, replyTo },
        { idempotencyKey },
      );
    } catch (err) {
      // Network failures throw. The idempotency key makes a retry safe.
      if (attempt === maxAttempts) throw err;
      await sleep(backoff(attempt));
      continue;
    }

    const { data, error } = result;
    if (!error) return data.id;

    const retryable = RETRYABLE.has(error.name) || (error.statusCode ?? 0) >= 500;
    if (!retryable || attempt === maxAttempts) {
      throw new Error(`Email "${subject}" failed: ${error.name}: ${error.message}`);
    }
    await sleep(backoff(attempt));
  }
  throw new Error('unreachable');
}
