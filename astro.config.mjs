import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import preact from '@astrojs/preact';

const repo = process.env.GITHUB_REPOSITORY?.split('/')[1];
export default defineConfig({
  site: process.env.SITE_URL || (process.env.GITHUB_REPOSITORY ? `https://${process.env.GITHUB_REPOSITORY.split('/')[0]}.github.io` : 'https://example.com'),
  base: process.env.SITE_URL ? '/' : repo ? `/${repo}` : '/',
  integrations: [mdx(), preact()],
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  build: { assets: '_assets' }
});
