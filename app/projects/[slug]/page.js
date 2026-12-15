// A folder named [slug] is a "dynamic route": one template, many pages.
// /projects/sleep-cycle, /projects/bai-wei-eats, etc. all use this file,
// and the slug in the address picks which project to show.
import Link from 'next/link';
import { notFound } from 'next/navigation';
import FadeIn from '../../../components/FadeIn';
import { projects, getProject } from '../../../data/projects';
import styles from './page.module.css';

// Tells Next which pages to build ahead of time (needed for a static site).
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

// Any address that isn't in the list is a 404 (there's no server to ask).
export const dynamicParams = false;

// Sets the browser tab title for each project.
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: `${project.pageTitle} | Vicky Xue` };
}

// A row of one or more images. size picks how big they show.
function Images({ images }) {
  if (!images) return null;
  return (
    <div className={styles.gallery}>
      {images.map((img) => (
        <img
          key={img.src}
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          loading="lazy"
          className={`${styles.img} ${styles[img.size] || ''}`}
        />
      ))}
    </div>
  );
}

export default async function ProjectPage({ params }) {
  // In this version of Next, params has to be awaited.
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <main id="top" className={styles.page}>
      <div className="container">

        <Link href="/projects" className={`label ${styles.back}`}>
          &larr; Back to projects
        </Link>

        <FadeIn>
          <p className="label">{project.category}</p>
          <h1 className={styles.title}>{project.pageTitle}</h1>
        </FadeIn>

        {/* Role / team / tools, if the project has them */}
        {project.details && (
          <dl className={styles.details}>
            {project.details.map((d) => (
              <div key={d.label}>
                <dt className="label">{d.label}</dt>
                <dd>{d.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* The big picture at the top */}
        <FadeIn className={styles.cover}>
          {project.cover.video ? (
            // A video: controls let people play, pause and set the volume.
            // It never starts by itself, so there's no surprise sound.
            <video
              controls
              playsInline
              preload="metadata"
              poster={project.cover.poster}
              aria-label={project.cover.label}
            >
              <source src={project.cover.video} type="video/mp4" />
              Your browser can&apos;t play this video.
            </video>
          ) : (
            <img
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
            />
          )}
        </FadeIn>

        {/* The story, one section at a time */}
        <div className={styles.content}>
          {project.sections.map((section) => (
            <FadeIn key={section.heading} className={styles.section}>
              <h2>{section.heading}</h2>

              {section.text?.map((para) => (
                <p key={para.slice(0, 30)}>{para}</p>
              ))}

              {/* "Key design decisions" has smaller blocks inside it */}
              {section.decisions?.map((d) => (
                <div key={d.title} className={styles.decision}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                  <Images images={d.images} />
                </div>
              ))}

              <Images images={section.images} />
            </FadeIn>
          ))}
        </div>

        <Link href="/projects" className={`label ${styles.back} ${styles.backBottom}`}>
          &larr; Back to projects
        </Link>

      </div>
    </main>
  );
}
