import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { existsSync } from 'node:fs';
if (existsSync('.env')) process.loadEnvFile('.env');
const site = process.env.SITE_URL || undefined;
if (site && (!/^https:\/\/[^/]+\/?$/.test(site) || /localhost|example\.(com|org|net)/i.test(site))) throw new Error('SITE_URL must be the real HTTPS origin');
export default defineConfig({site, output:'static', integrations: site && process.env.RELEASE_APPROVED === 'true' ? [sitemap()] : [], vite:{plugins:[tailwindcss()]}});
