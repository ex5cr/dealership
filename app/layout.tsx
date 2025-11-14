import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const metadata: Metadata = {
  title: 'Aurora Motors | Premium Car Dealership & Configurator',
  description:
    'Explore Aurora Motors vehicles and configure your perfect build with dynamic pricing, trims, colors, and packages.',
  icons: {
    icon: [
      {
        rel: 'icon',
        url: '/favicon.ico'
      }
    ]
  },
  openGraph: {
    title: 'Aurora Motors | Premium Car Dealership & Configurator',
    description:
      'Interactive car configurator with live pricing, premium trims, and custom packages from Aurora Motors.',
    url: 'https://aurora-motors.example.com',
    siteName: 'Aurora Motors Dealership',
    type: 'website'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

