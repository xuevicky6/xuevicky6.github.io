// Nav: name on the left, a few small uppercase links on the right.
// Link from Next.js moves between pages without a full reload.
import Link from 'next/link';
import styles from './Nav.module.css';

export default function Nav() {
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        {/* Your name, in the heading font */}
        <Link href="/" className={styles.logo}>Vicky Xue</Link>

        {/* Each href is the address of a page on the site */}
        <nav className={styles.links}>
          <Link href="/" className="label">Hello</Link>
          <Link href="/projects" className="label">Projects</Link>
          <Link href="/contact" className="label">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
