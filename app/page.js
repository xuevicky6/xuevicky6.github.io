// page.js is the homepage (the "/" route).
// Nav and Footer come from layout.js. Each section is its own component.
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main id="top">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </main>
  );
}
