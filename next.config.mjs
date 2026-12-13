/** @type {import('next').NextConfig} */
const nextConfig = {
  // "export" makes `npm run build` produce plain static files in the
  // "out" folder, which is what GitHub Pages can host.
  output: 'export',

  // Next's image optimizer needs a server, which GitHub Pages doesn't have,
  // so we turn it off.
  images: { unoptimized: true },

  // Makes /projects become projects/index.html, which GitHub Pages
  // serves reliably.
  trailingSlash: true,

  // No basePath needed: this repo is a user site (xuevicky6.github.io),
  // so the site lives at the root of the domain.
};

export default nextConfig;
