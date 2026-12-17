// A folder inside "app" becomes a URL: app/projects/page.js -> /projects
// This page reuses the same Projects section as the homepage.
import Projects from '../../components/Projects';

// The title shown in the browser tab.
export const metadata = { title: 'Projects | Vicky Xue' };

export default function ProjectsPage() {
  return (
    <main id="top">
      <Projects wavyTop={false} />
    </main>
  );
}
