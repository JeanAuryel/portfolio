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
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          wide: z.boolean().default(false),
        })
      )
      .default([]),
    featured: z.boolean().default(false),
    creative: z.boolean().default(false),
    url: z.string().url().optional(),
    urlLabel: z.string().default("Visiter le site"),
    downloadUrl: z.string().url().optional(),
    downloadLabel: z.string().default("Télécharger"),
    status: z.string().optional(),
    stack: z.array(z.string()),
    tags: z.array(z.string()).default([]),
    order: z.number().default(99),
  }),
});

export const collections = {
  projects,
};