import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://yan-orbit.github.io',
  // Blog images are published in several sizes, and the browser picks one that fits.
  image: { layout: 'constrained' },
});
