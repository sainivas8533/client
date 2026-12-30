import type { Metadata } from 'next';
import { DM_Sans, Noto_Sans_Telugu, Playfair_Display } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import SmoothScrollProvider from '@/components/motion/SmoothScrollProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';
import FloatingConcierge from '@/components/layout/FloatingConcierge';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const telugu = Noto_Sans_Telugu({
  subsets: ['telugu'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-telugu',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Laxmi Oil Mill | Double Filtered Groundnut Oil — Karimnagar, Telangana',
  description:
    '20 years of Double Filtered Groundnut Oil manufacturing at Gangadhara X Road, Karimnagar, Telangana. Retail, wholesale & distributor orders across India — 500ml to 15 KG.',
  openGraph: {
    title: 'Laxmi Oil Mill | Double Filtered Groundnut Oil',
    description:
      'Pure, non-refined expeller-crushed groundnut oil from Karimnagar, Telangana. Visit our running mill anytime.',
    images: ['/images/gallery/hero.jpg'],
    type: 'website',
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
      className={`${playfair.variable} ${dmSans.variable} ${telugu.variable}`}
    >
      <body className="font-sans antialiased bg-ivory-100 text-obsidian-900">
        <StoreProvider>
          <SmoothScrollProvider>
            <Header />
            <main className="relative min-h-screen">{children}</main>
            <Footer />
            <CartDrawer />
            <FloatingConcierge />
          </SmoothScrollProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
