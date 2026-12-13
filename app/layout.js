// layout.js wraps EVERY page on the site. It's where we load fonts
// and import the global CSS once.
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

// Headline font. "variable" creates a CSS variable we use in globals.css.
const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400'],
  variable: '--font-serif-loaded',
});

// Body and label font.
const sans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-sans-loaded',
});

// Shown in the browser tab and used by search engines.
export const metadata = {
  title: 'Vicky Xue | UX Design Portfolio',
  description: 'UX design portfolio of Vicky Xue.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {/* Nav and Footer live here so they appear on every page. */}
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
