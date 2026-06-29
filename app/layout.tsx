import type { Metadata } from 'next';
import { Playfair_Display, Manrope } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  weight: ['400', '500', '600', '700', '800', '900'],
  style: ['normal', 'italic'],
});

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['200', '300', '400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: 'FLORYANA – Artisan Fleuriste & Livraison de Fleurs à Rabat',
  description:
    "Découvrez FLORYANA, votre fleuriste d'exception basé à Rabat (Hassan). Création artisanale de bouquets sur mesure, box chocolat haut de gamme et décors floraux pour événements. Livraison rapide sur Rabat, Témara et Salé.",
  keywords: [
    'fleuriste rabat',
    'livraison fleurs rabat',
    'fleurs rabat',
    'floryana',
    'floryana rabat',
    'bouquet de fleurs',
    'box chocolat rabat',
    'fleurs temara',
    'fleurs sale',
  ],
  authors: [{ name: 'FLORYANA' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${playfair.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body selection:bg-primary-container selection:text-on-primary-container overflow-x-hidden">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
