// ProjectCard: one project tile. Paper surface, image on top,
// a small label (the category), and the title in the heading font.
// If you give it an href, the whole card is a link to that page.
import Link from 'next/link';
import styles from './ProjectCard.module.css';

// comingSoon makes an empty placeholder card (ratio sets its shape).
// image + alt: the picture and its description for screen readers.
// description: short text that fades in over the picture on hover.
// thumbRatio / thumbPosition: optional crop of the picture.
export default function ProjectCard({
  title = 'Project title',
  category,
  image,
  alt,
  description,
  thumbRatio,
  thumbPosition,
  href,
  comingSoon = false,
  ratio = 'tall',
}) {
  const card = (
    <article className={styles.card}>
      {/* overflow hidden on .imgWrap lets the image zoom without spilling out */}
      <div className={styles.imgWrap}>
        {comingSoon ? (
          <div className={`${styles.soon} ${styles[ratio]}`}>Coming soon</div>
        ) : (
          <div
            className={`${styles.img} ${thumbRatio ? styles.cropped : ''}`}
            style={thumbRatio ? { aspectRatio: thumbRatio } : undefined}
          >
            <img
              src={image}
              alt={alt}
              style={thumbPosition ? { objectPosition: thumbPosition } : undefined}
            />
          </div>
        )}

        {/* Fades in on hover (hidden from screen readers, since the same
            text is on the project's own page) */}
        {description && (
          <p className={styles.desc} aria-hidden="true">{description}</p>
        )}
      </div>
      <div className={styles.body}>
        <h3>{title}</h3>
        <p className={`label ${styles.meta}`}>{category}</p>
      </div>
    </article>
  );

  // Wrap the card in a link only when there is somewhere to go
  return href ? (
    <Link href={href} className={styles.link}>
      {card}
    </Link>
  ) : (
    card
  );
}
