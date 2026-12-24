import { cpSync } from 'node:fs';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://benjaminreisman.com',
  output: 'static',
  devToolbar: { enabled: false },
  integrations: [{
    name: 'preserve-london-archive',
    hooks: {
      'astro:build:done': ({ dir }) => {
        cpSync('London2019', new URL('London2019/', dir), { recursive: true });
      },
    },
  }],
});
