import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { SmoothScroll } from '@/components/smooth-scroll';
import { Cursor } from '@/components/cursor';
import { ScrollProgress } from '@/components/scroll-progress';
import { PRODUCT_NAME } from '@/lib/saas-assets';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: `${PRODUCT_NAME} — Run projects, docs & workflows in one place`,
  description:
    'NexFlow is the modern workspace for product teams: projects, docs, automations, and 500+ integrations—secure, fast, and built to scale with you.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Cursor />
        <ScrollProgress />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
