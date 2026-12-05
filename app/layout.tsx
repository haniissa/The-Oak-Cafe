import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans, Tajawal } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-fraunces',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'The Oak Cafe & Lounge — Abdali, Amman',
  description:
    "Amman's all-day Levantine table, specialty coffee house, and evening olive tree terrace in Abdali. Reserve a table or order fast delivery across Amman.",
  openGraph: {
    title: 'The Oak Cafe & Lounge — Abdali, Amman',
    description:
      "Amman's all-day Levantine table, specialty coffee house, and evening olive tree terrace in Abdali.",
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Oak Cafe & Lounge — Abdali, Amman',
    description:
      "Amman's all-day Levantine table, specialty coffee house, and evening olive tree terrace in Abdali.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      dir="ltr"
      data-theme="oakcafe"
      className={`${fraunces.variable} ${plusJakarta.variable} ${tajawal.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-oak-surface text-oak-on-surface antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
