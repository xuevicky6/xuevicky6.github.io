// About: Paper background. Your photo (with washi tape) on the left,
// and a short intro on the right.
import FadeIn from './FadeIn';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <div className={`container ${styles.inner}`}>

        {/* Your portrait, with an empty card peeking out from behind it. */}
        <FadeIn className={styles.photos}>

          {/* Front card: your portrait, with a strip of tape on top */}
          <div className={`${styles.frame} ${styles.large}`}>
            <img
              src="/images/vicky.jpg"
              alt="Portrait of Vicky Xue standing outdoors in a gray sweatshirt, carrying a tote bag"
              width="900"
              height="1200"
            />
            <img
              src="/images/washi-tape.png"
              alt=""
              className={styles.tape}
              width="400"
              height="400"
            />
          </div>

          {/* Empty card tucked behind the portrait, tilted the other way */}
          <div className={styles.back} aria-hidden="true" />

        </FadeIn>

        <FadeIn delay={0.1}>
          <h2>A little about me.</h2>
          <p className={styles.intro}>
            I&apos;m a CS + Design student at Northeastern interested in
            creative technology, design, and web development.
          </p>
        </FadeIn>

      </div>
    </section>
  );
}
