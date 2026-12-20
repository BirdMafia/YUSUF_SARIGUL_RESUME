import { defineConfig } from 'astro/config';

export default defineConfig({
  // Static site: every page is plain HTML and CSS, no client-side framework.
  output: 'static',
  trailingSlash: 'ignore',
});
