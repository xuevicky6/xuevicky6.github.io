// page.js is the homepage (the "/" route).
// Nav and Footer come from layout.js. We'll add the real sections next.
import FadeIn from '../components/FadeIn';

export default function Home() {
  return (
    <main id="top" className="container" style={{ padding: '96px 48px' }}>
      {/* Temporary test content so you can see FadeIn work */}
      <FadeIn>
        <p className="label">Setup check</p>
        <h1>Hello, I&apos;m Vicky.</h1>
      </FadeIn>
    </main>
  );
}
