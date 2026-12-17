'use client';

import { useActionState } from 'react';
import { sendContactMessage, type ContactState } from './actions';

const initialState: ContactState = { ok: false, message: '' };

export default function ContactPage() {
  const [state, formAction, pending] = useActionState(sendContactMessage, initialState);

  return (
    <form action={formAction}>
      <input name="email" type="email" placeholder="you@company.com" required />
      <textarea name="message" minLength={10} maxLength={5000} required />
      <button type="submit" disabled={pending}>
        {pending ? 'Sending…' : 'Send message'}
      </button>
      {state.message && <p role="status">{state.message}</p>}
    </form>
  );
}
