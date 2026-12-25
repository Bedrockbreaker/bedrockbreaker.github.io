import { defineCollection } from "astro/content/config";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const deepDives = defineCollection({
	loader: glob({
		pattern: "**/*.{md,mdx}",
		base: "./src/content/tech"
	}),
	schema: z.object({
		title: z.string().nonempty(),
		subtitle: z.string().nonempty(),
		description: z.string().nonempty(),
	})
});

export const collections = { deepDives };
