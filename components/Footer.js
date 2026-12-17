// Footer: quiet Stone band with a copyright and a back-to-top link.
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={`${styles.footer} wavy-top`}>
      <div className={`container ${styles.inner}`}>
        <span className="label">&copy; 2026 Vicky Xue</span>
        <a href="#top" className="label">Back to top</a>
      </div>
    </footer>
  );
}
