import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
	loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/projects" }),
	schema: z.object({
		title: z.string(),
		summary: z.string(),
		year: z.number(),
		role: z.string().optional(),
		stack: z.array(z.string()).default([]),
		url: z.url().optional(),
		order: z.number().default(0),
		draft: z.boolean().default(false),
	}),
});

export const collections = { projects };
