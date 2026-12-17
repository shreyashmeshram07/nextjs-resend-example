# Next.js 16 + Resend: production-ready email

Working example code for the DevDecide guide **[How to Send Emails in Next.js 16 with Resend: Production Guide](https://www.devdecide.com/blogs/send-email-nextjs-resend)**.

It goes beyond "first email sent" and covers what breaks in production:

- **React Email 6** templates with the new unified `react-email` package
- **One `sendEmail()` helper** with idempotency keys and retries on 429, 5xx and network errors
- **Welcome email** sent from a sign-up Server Action using `after()`, so sign-up is never slowed down
- **Contact form** with `useActionState`, validation and double-submit protection
- **Batch sending** in chunks of 100
- **Signed webhooks** that record hard bounces and spam complaints in Supabase
- **Express example** showing the same `lib/` files outside Next.js

Tested December 2026 with Next.js 16.5.3, resend 6.48.0, react-email 6.11.21 and @supabase/supabase-js 2.120.1.

## Quick start

```bash
git clone git clone https://github.com/shreyashmeshram07/nextjs-resend-example.git
cd nextjs-resend-example
npm install
cp .env.example .env.local   # then fill in your keys
npm run dev                  # app on http://localhost:3000
npm run email                # template preview on http://localhost:3001
```

Before sending real email:

1. **Verify a sending subdomain** (for example `mail.yourdomain.com`) in [Resend → Domains](https://resend.com/domains) and add the DNS records it shows (SPF, DKIM and DMARC).
2. **Change the sender address** from `hello@mail.acme.com` to an address on your verified domain, in `lib/email.ts` and `lib/batch.ts`.
3. **Change the contact form recipient** from `support@acme.com` in `app/contact/actions.ts`.
4. **Create an API key** with *Sending access* only and put it in `RESEND_API_KEY`.

> Testing without a domain? Resend lets you send from `onboarding@resend.dev`, but only to your own account's email address.

## Webhooks and bounce tracking (optional)

1. Run `supabase/migrations/001_undeliverable_emails.sql` in your Supabase SQL editor.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `SUPABASE_SECRET_KEY` to `.env.local`.
3. In Resend → Webhooks, add `https://your-app.com/api/webhooks/resend`, subscribe to `email.bounced` and `email.complained`, and copy the signing secret into `RESEND_WEBHOOK_SECRET`.

Resend already stops sending to hard-bounced and complained addresses. The webhook records them in **your** database too, so your app can ask the user to update their email address.

## Project structure

```
app/
  actions/sign-up.ts             Sign-up Server Action that sends the welcome email
  contact/actions.ts             Contact form Server Action
  contact/page.tsx               Contact form using useActionState
  api/webhooks/resend/route.ts   Verifies webhook signatures, records bounces and complaints
emails/
  welcome-email.tsx              React Email 6 template (with PreviewProps)
  contact-email.tsx
lib/
  resend.ts                      Resend client (server-only env var)
  email.ts                       sendEmail(): idempotency keys and retries
  batch.ts                       Batch sending, 100 emails per call
  email-status.ts                Supabase helpers for undeliverable addresses
  users.ts                       Placeholder: replace with your own user logic
examples/
  express-server.ts              Same helpers in Express (needs: npm i express)
supabase/migrations/
  001_undeliverable_emails.sql
```

## Supabase Auth emails

To send Supabase Auth emails (confirmations, magic links, password resets) through Resend, open **Supabase → Authentication → Emails → SMTP Settings**, enable custom SMTP and use:

| Field | Value |
|---|---|
| Host | `smtp.resend.com` |
| Port | `465` |
| Username | `resend` |
| Password | your Resend API key |

Full walkthrough in the [guide](https://www.devdecide.com/blogs/send-email-nextjs-resend).

## More from DevDecide

- [Best transactional email APIs in 2026](https://www.devdecide.com/blogs/best-transactional-email-api): Resend vs Postmark, SES, Mailgun, SendGrid and more
- [Resend vs SendGrid](https://www.devdecide.com/comparisons/resend-vs-sendgrid)
- [How to use Supabase with Next.js](https://www.devdecide.com/blogs/supabase-with-nextjs)

## License

MIT
