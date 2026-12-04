/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === "true";
const basePath = isGithubPages ? "/Nadi-Astrology" : "";

const nextConfig = {
  output: "export",
  basePath: basePath,
  trailingSlash: true,
  // Keep `next dev` cache/assets isolated so `next build` cannot overwrite the
  // stylesheets and manifests used by an already-running local dev server.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
