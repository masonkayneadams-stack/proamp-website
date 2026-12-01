// Prefix for site-relative links and images. Empty on a custom domain;
// "/proamp-website" when served from <user>.github.io/proamp-website/.
// Set at build time by the GitHub Pages workflow.
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** Site URL for a root-relative path; page links get a trailing slash to match the static export. */
export function u(path: string) {
  const i = path.search(/[?#]/);
  let p = i < 0 ? path : path.slice(0, i);
  const rest = i < 0 ? '' : path.slice(i);
  if (!p.endsWith('/') && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return BASE_PATH + p + rest;
}
