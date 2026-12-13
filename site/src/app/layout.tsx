import type { Metadata } from 'next';
import localFont from 'next/font/local';
import TypeDial from '@/components/TypeDial/TypeDial';
import '@/styles/tokens.css';
import '@/styles/fonts.css';
import '@/styles/type.css';
import '@/styles/globals.css';

const allo = localFont({
  src: [
    {
      path: '../fonts/AlloVariable.woff2',
      weight: '100 900',
      style: 'normal',
    },
    {
      path: '../fonts/Allo-Oblique.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../fonts/Allo-MediumOblique.woff2',
      weight: '500',
      style: 'italic',
    },
    {
      path: '../fonts/Allo-SemiBoldOblique.woff2',
      weight: '600',
      style: 'italic',
    },
  ],
  variable: '--font-allo-face',
  display: 'swap',
  // Metric-adjusted local fallback while Allo loads.
  adjustFontFallback: 'Arial',
  fallback: ['Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

const SITE_URL = 'https://remibousk.com';
const OG_IMAGE = '/images/9sFnJYCbSWOEMtc6kSRQadieHHY.png';
const DESCRIPTION =
  'leading design for founders, and global companies on new ventures, strategy and company defining experiences.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Remi Bouskila',
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    title: 'Remi Bouskila',
    description: DESCRIPTION,
    url: SITE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Remi Bouskila',
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [
      { url: '/favicon/icon-light.png', media: '(prefers-color-scheme: light)' },
      { url: '/favicon/icon-dark.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/favicon/apple-touch-icon.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={allo.variable}>
      <body>
        {children}
        <TypeDial />
      </body>
    </html>
  );
}
