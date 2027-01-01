import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const projects = defineCollection({
  loader: glob({
    pattern: "**/[^_]*.md",
    base: "./src/content/projects",
  }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    description: z.string(),
    image: z.string(),
    featured: z.boolean().default(false),
    creative: z.boolean().default(false),
    url: z.string().url().optional(),
    status: z.string().optional(),
    stack: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    order: z.number().default(99),
  }),
});

export const collections = {
  projects,
};