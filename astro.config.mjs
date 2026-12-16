import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const repoShared = fileURLToPath(new URL('./shared', import.meta.url));
const monorepoShared = fileURLToPath(new URL('../shared', import.meta.url));
const sharedDirectory = existsSync(repoShared) ? repoShared : monorepoShared;

export default defineConfig({
  integrations: [react()],
  output: 'server',
  vite: {
    resolve: {
      alias: {
        '@shared': sharedDirectory,
      },
    },
  },
  adapter: cloudflare({
    sessionKVBindingName: 'SESSIONS_KV',
    prerenderEnvironment: 'node',
    imageService: 'compile',
  }),
  site: 'https://portfolio.xaostech.io',
  // CSP is emitted from src/middleware.ts (single source of truth).
  // See shared/types/security.ts for why Astro's security.csp was removed.
});
