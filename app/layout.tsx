import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Austin Lapina — CS Student & Builder',
  description:
    'Portfolio of Austin Lapina, a CS student at FSU building full-stack SaaS products.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="bg-zinc-950 text-zinc-100 antialiased font-sans">{children}</body>
    </html>
  );
}
