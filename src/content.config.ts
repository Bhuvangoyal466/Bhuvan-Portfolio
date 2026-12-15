import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
const experience = defineCollection({loader:file('src/content/experience.json'),schema:z.object({order:z.number(),organization:z.string(),role:z.string(),dates:z.string(),location:z.string(),summary:z.string(),details:z.array(z.string()),publish:z.boolean()})});
const achievements = defineCollection({loader:file('src/content/achievements.json'),schema:z.object({order:z.number(),title:z.string(),label:z.string(),description:z.string(),publish:z.boolean()})});
export const collections = {experience, achievements};
