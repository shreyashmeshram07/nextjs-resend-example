import { Resend } from 'resend';

// RESEND_API_KEY has no NEXT_PUBLIC_ prefix, so Next.js never ships it to the browser.
export const resend = new Resend(process.env.RESEND_API_KEY);
