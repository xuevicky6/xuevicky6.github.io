'use client';
// "use client" because the filter buttons use state (they change as you click).

import { useState } from 'react';
import FadeIn from './FadeIn';
import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';
import styles from './Projects.module.css';

// Your projects come from data/projects.js (edit them there).
// For now the real projects only show under "Everything", and the other
// tabs show "Coming soon" placeholders. When you're ready for the tabs to
// show projects by category, change this to true.
const SHOW_PROJECTS_IN_CATEGORIES = false;

// The filter buttons. "Everything" shows all projects.
// Each name must match a category used in data/projects.js.
const filters = ['Everything', 'UX/UI', 'Games', 'Web', 'Digital art'];

// Shown when a category has no projects yet. Three cards in different
// shapes so the grid still looks staggered. Delete this once you have work.
const comingSoon = [{ ratio: 'tall' }, { ratio: 'medium' }, { ratio: 'short' }];

// wavyTop / wavyBottom turn the rippled edges on or off for this section.
export default function Projects({ wavyTop = true, wavyBottom = true }) {
  // active remembers which filter is selected
  const [active, setActive] = useState('Everything');

  // Which projects to show for the selected filter
  let visible = [];
  if (active === 'Everything') {
    visible = projects;
  } else if (SHOW_PROJECTS_IN_CATEGORIES) {
    visible = projects.filter((p) => p.category === active);
  }

  return (
    <section
      id="projects"
      className={`${styles.section} ${wavyTop ? 'wavy-top' : ''} ${wavyBottom ? 'wavy-bottom' : ''}`}
    >
      <div className="container">
        <FadeIn>
          <h2 className={styles.heading}>Projects</h2>
        </FadeIn>

        {/* Filter chips */}
        <div className={styles.filters}>
          {filters.map((name) => (
            <button
              key={name}
              onClick={() => setActive(name)}
              className={`${styles.chip} ${active === name ? styles.active : ''}`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* The grid: CSS grid puts 3 cards per row */}
        <div className={styles.grid}>
          {/* Empty category: show "Coming soon" placeholder cards instead */}
          {visible.length === 0 &&
            comingSoon.map((p, i) => (
              <FadeIn key={`${active}-soon-${i}`} delay={i * 0.1} className={styles.item}>
                <ProjectCard comingSoon category={active} ratio={p.ratio} />
              </FadeIn>
            ))}

          {visible.map((p, i) => (
            // delay grows by 0.1s per card (capped) so they fade in one by one
            <FadeIn key={`${active}-${p.slug}`} delay={Math.min(i, 5) * 0.1} className={styles.item}>
              <ProjectCard
                title={p.title}
                category={p.category}
                image={p.thumb}
                alt={p.thumbAlt}
                description={p.description}
                thumbRatio={p.thumbRatio}
                thumbPosition={p.thumbPosition}
                href={`/projects/${p.slug}`}
              />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
