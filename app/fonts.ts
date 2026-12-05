import { Mona_Sans, Syne } from 'next/font/google';

export const monaSans = Mona_Sans({
  subsets: ['latin'],
  display: 'swap',
  weight: 'variable',
  variable: '--font-mona-sans',
});

export const syne = Syne({
  subsets: ['latin'],
  display: 'swap',
  weight: 'variable',
  variable: '--font-syne',
});
