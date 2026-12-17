import { resend } from '@/lib/resend';
import { markUndeliverable } from '@/lib/email-status';

export async function POST(req: Request) {
  const payload = await req.text(); // raw body: required for signature checks

  let event;
  try {
    event = resend.webhooks.verify({
      payload,
      headers: {
        id: req.headers.get('svix-id') ?? '',
        timestamp: req.headers.get('svix-timestamp') ?? '',
        signature: req.headers.get('svix-signature') ?? '',
      },
      webhookSecret: process.env.RESEND_WEBHOOK_SECRET ?? '',
    });
  } catch {
    return new Response('Invalid signature', { status: 400 });
  }

  switch (event.type) {
    case 'email.bounced':
      if (event.data.bounce.type === 'Permanent') {
        await Promise.all(event.data.to.map((to) => markUndeliverable(to, 'bounce')));
      }
      break;
    case 'email.complained':
      await Promise.all(event.data.to.map((to) => markUndeliverable(to, 'complaint')));
      break;
  }

  return new Response('OK');
}
