import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Katlantik - Cape Verde Travel Experiences',
  description: 'Discover unforgettable excursions, premium rentals, and real estate opportunities on Boa Vista Island, Cape Verde',
  openGraph: {
    title: 'Katlantik - Cape Verde Travel Experiences',
    description: 'Premium excursions, luxury rentals, and real estate opportunities in Cape Verde',
    url: 'https://katlantik-remake.vercel.app',
    siteName: 'Katlantik',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Katlantik - Cape Verde Travel Experiences',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Katlantik - Cape Verde Travel Experiences',
    description: 'Premium excursions, luxury rentals, and real estate opportunities in Cape Verde',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}