import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Next.js 16 + Resend example' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
