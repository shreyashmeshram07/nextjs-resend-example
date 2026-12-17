import Link from 'next/link';
import { signUp } from './actions/sign-up';

export default function Home() {
  return (
    <main style={{ fontFamily: 'system-ui', maxWidth: 420, margin: '64px auto', display: 'grid', gap: 16 }}>
      <h1>Next.js 16 + Resend example</h1>
      <form action={signUp} style={{ display: 'grid', gap: 8 }}>
        <input name="name" placeholder="Your name" required />
        <input name="email" type="email" placeholder="you@example.com" required />
        <button type="submit">Sign up (sends a welcome email)</button>
      </form>
      <Link href="/contact">Contact form example →</Link>
    </main>
  );
}
