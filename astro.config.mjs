import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';
import { publicOrigin, isPublicRelease } from './src/data/site.ts';
if (existsSync('.env')) process.loadEnvFile('.env');
const site = publicOrigin().href;
export default defineConfig({site, output:'static', integrations: isPublicRelease() ? [sitemap()] : [], vite:{plugins:[tailwindcss()]}});
