import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';
import { FavoritesProvider } from '@/context/FavoritesContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FavoritesDrawer from '@/components/FavoritesDrawer';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const poppins = Poppins({
  variable: '--font-poppins',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Red Orange | Premium Real Estate East Bangalore',
  description:
    'Find your perfect property with Red Orange. Explore premium plotted developments, luxury villas, and elegant apartments across Sarjapur, Varthur, Bagalur, and East Bangalore.',
  keywords: [
    'Red Orange',
    'Real Estate Bangalore',
    'Plots Sarjapur',
    'Villas Sarjapur Road',
    'Apartments Sarjapur',
    'Plotted Developments Bangalore',
    'Property Listings Bangalore',
  ],
  authors: [{ name: 'Red Orange Real Estate' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} h-full scroll-smooth`}>
      <body className="flex min-h-screen flex-col bg-brand-cream text-neutral-900 antialiased font-sans">
        <FavoritesProvider>
          <Navbar />
          <FavoritesDrawer />
          <main className="flex-grow">{children}</main>
          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}
