import './globals.css';
import { Inter, Space_Grotesk } from 'next/font/google';
import { ReactNode } from 'react';
import { Metadata } from 'next';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
});

export const metadata: Metadata = {
  title: {
    default: 'Micro Padma Nusantara - B2B Digital, Software, ICT & IoT Solutions',
    template: '%s | Micro Padma Nusantara',
  },
  description:
    'Custom websites, software development, ERP/CRM business systems, ICT, and IoT solutions tailored to your operational needs.',
  metadataBase: new URL('https://mpnsolutions.my.id'),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        verification: {
          google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
        },
      }
    : {}),
  openGraph: {
    title: 'Micro Padma Nusantara - B2B Digital, Software, ICT & IoT Solutions',
    description:
      'Custom websites, software development, ERP/CRM business systems, ICT, and IoT solutions tailored to your operational needs.',
    url: 'https://mpnsolutions.my.id',
    siteName: 'Micro Padma Nusantara',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Micro Padma Nusantara - B2B Digital, Software, ICT & IoT Solutions',
    description:
      'Custom websites, software development, ERP/CRM business systems, ICT, and IoT solutions.',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}>
      <head>
        <link rel="sitemap" href="/sitemap.xml" />
      </head>
      <body suppressHydrationWarning className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}
