import type { NextConfig } from "next";

// Static export: `npm run build` writes plain HTML/CSS/JS to `out/`,
// which can be uploaded to any web host.
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Pages workflow when the site is
// served from a sub-path (e.g. /proamp-website); it is empty on a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
};

export default nextConfig;
