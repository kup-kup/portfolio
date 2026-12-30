import { defineConfig } from 'astro/config';

export default defineConfig({
  // keeps the /projects.html URL that already exists
  build: { format: 'file' },
});
