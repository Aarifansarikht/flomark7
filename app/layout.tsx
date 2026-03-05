import type { Metadata } from 'next';
import { Inter, Space_Grotesk, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'FLOMARK | Premium Drainage Solutions',
  description: 'Manufacturing & exporting company of quality drainage products, water line fittings & bathroom accessories.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable} ${spaceGrotesk.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased text-gray-900 bg-[#e8ecef]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
