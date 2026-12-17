// layout.js wraps EVERY page on the site. It's where we load fonts
// and import the global CSS once.
import { Playfair_Display, Lato } from 'next/font/google';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

// Headline font: a bold, high-contrast serif (like the reference).
// "variable" creates a CSS variable we use in globals.css.
const heading = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-heading-loaded',
});

// Body, nav and label font: a clean, friendly sans.
const sans = Lato({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-sans-loaded',
});

// Shown in the browser tab and used by search engines.
export const metadata = {
  title: 'Vicky Xue | UX Design Portfolio',
  description:
    'Portfolio of Vicky Xue, a CS + Design student at Northeastern. UX, web design, and interactive projects.',
  // These control how the link looks when you paste it into a message or post.
  openGraph: {
    title: 'Vicky Xue | UX Design Portfolio',
    description:
      'Portfolio of Vicky Xue, a CS + Design student at Northeastern. UX, web design, and interactive projects.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${heading.variable} ${sans.variable}`}>
      <body>
        {/* Nav and Footer live here so they appear on every page. */}
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
