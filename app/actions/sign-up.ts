'use server';

import { after } from 'next/server';
import { redirect } from 'next/navigation';
import WelcomeEmail from '@/emails/welcome-email';
import { sendEmail } from '@/lib/email';
import { createUser } from '@/lib/users'; // your own user logic

export async function signUp(formData: FormData) {
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim().toLowerCase();
  const user = await createUser({ name, email });

  // Send after the response, so a slow email API never delays sign-up.
  after(async () => {
    try {
      await sendEmail({
        to: user.email,
        subject: 'Welcome to Acme',
        react: WelcomeEmail({ name: user.name, dashboardUrl: 'https://acme.com/dashboard' }),
        idempotencyKey: `welcome-user/${user.id}`,
      });
    } catch (err) {
      console.error('Welcome email failed', err);
    }
  });

  redirect('/dashboard');
}
