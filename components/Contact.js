// Contact: light Paper section with your email button
// and links to your profiles.
import FadeIn from './FadeIn';
import { MailIcon, LinkedInIcon, GitHubIcon, InstagramIcon } from './Icons';
import styles from './Contact.module.css';

// Your links. To change one, edit its address here.
// icon is the little drawing shown next to the name (see Icons.js).
const links = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vicky-xue-419402327/', Icon: LinkedInIcon },
  { name: 'GitHub', url: 'https://github.com/xuevicky6', Icon: GitHubIcon },
  { name: 'Instagram', url: 'https://www.instagram.com/biqio.illust/', Icon: InstagramIcon },
];

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <div className={`container ${styles.inner}`}>

        <FadeIn>
          <h2>Reach me here!</h2>
          <p className={styles.text}>
            The best way to reach me is by email.
          </p>
          {/* mailto: opens the visitor's email app */}
          <a href="mailto:xue.vi@northeastern.edu" className="button">
            <MailIcon />
            xue.vi@northeastern.edu
          </a>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className={`label ${styles.linksLabel}`}>Find me online</p>
          <ul className={styles.links}>
            {links.map(({ name, url, Icon }) => (
              <li key={name}>
                {/* target="_blank" opens in a new tab; rel is a safety setting for that */}
                <a href={url} target="_blank" rel="noopener noreferrer">
                  <Icon />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </FadeIn>

      </div>
    </section>
  );
}
