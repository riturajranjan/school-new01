import './globals.css';
import type { Metadata } from 'next';
import { Fredoka, Nunito } from 'next/font/google';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-fredoka',
  display: 'swap',
});

const nunito = Nunito({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-nunito',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://littlesprout.example.com'),
  title: 'LittleSprout Preschool — Where Little Minds Grow Big Dreams',
  description:
    'A magical little world where children come to play, explore, imagine and grow. Premium play-based preschool education for ages 2–6.',
  openGraph: {
    title: 'LittleSprout Preschool — Where Little Minds Grow Big Dreams',
    description:
      'A magical little world where children come to play, explore, imagine and grow.',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: [{ url: 'https://bolt.new/static/og_default.png' }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="font-body overflow-x-hidden">{children}</body>
    </html>
  );
}
