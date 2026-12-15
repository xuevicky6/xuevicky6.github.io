// Hero: the big dark intro at the top of the homepage.
// A greeting, two buttons, and the bee doodle flying beside the name.
import Link from 'next/link';
import FadeIn from './FadeIn';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>

        <div className={styles.text}>
          <FadeIn>
            <h1>Hello! I&apos;m Vicky Xue.</h1>
          </FadeIn>

          {/* delay staggers the fades so things appear one after another */}
          <FadeIn delay={0.1}>
            <div className={styles.buttons}>
              <Link href="/contact" className="button button-paper">Contact me</Link>
              <a href="#projects" className="button button-paper">
                View projects
              </a>
            </div>
          </FadeIn>
        </div>

        {/* The bee doodle. It floats gently up and down (see CSS). */}
        <FadeIn delay={0.2} className={styles.beeWrap}>
          <div className={styles.bee}>
            <div className={styles.crop}>
              <img
                src="/images/bee.png"
                alt="Illustration of a small bee flying along a dashed trail"
                width="600"
                height="600"
              />
            </div>
          </div>
        </FadeIn>

      </div>
    </section>
  );
}
