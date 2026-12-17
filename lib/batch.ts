import WelcomeEmail from '@/emails/welcome-email';
import { resend } from './resend';

export async function sendBatch(users: { id: string; email: string; name: string }[], runId: string) {
  // Up to 100 emails per call; each call counts as one request against the rate limit.
  for (let i = 0; i < users.length; i += 100) {
    const chunk = users.slice(i, i + 100);
    const { error } = await resend.batch.send(
      chunk.map((u) => ({
        from: 'Acme <hello@mail.acme.com>',
        to: u.email,
        subject: 'Your weekly summary',
        react: WelcomeEmail({ name: u.name, dashboardUrl: 'https://acme.com/dashboard' }),
      })),
      { idempotencyKey: `weekly-summary/${runId}/${i / 100}` },
    );
    if (error) throw new Error(`Batch ${i / 100} failed: ${error.message}`);
  }
}
