import '@/styles/globals.css';
import type { Metadata } from 'next';
import { Fraunces, Inter, Sacramento } from 'next/font/google';
import { Providers } from './_components/Providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-display' });
const sacramento = Sacramento({ subsets: ['latin'], weight: '400', variable: '--font-neon' });

export const metadata: Metadata = {
  title: 'Cocktail Finder',
  description: 'Discover and explore cocktails',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en' className={`${inter.variable} ${fraunces.variable} ${sacramento.variable}`}>
      <body className='font-sans'>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
