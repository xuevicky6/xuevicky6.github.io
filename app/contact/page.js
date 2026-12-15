// app/contact/page.js -> /contact
// Reuses the same Contact section as the homepage.
import Contact from '../../components/Contact';

// The title shown in the browser tab.
export const metadata = { title: 'Contact | Vicky Xue' };

export default function ContactPage() {
  return (
    <main id="top">
      <Contact />
    </main>
  );
}
