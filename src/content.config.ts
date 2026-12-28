import { defineCollection } from "astro/content/config";
import { glob, file } from "astro/loaders";
import { z } from "astro/zod";

import { BadgeVariants } from "./util/BadgeVariants";

const badgeSchema = z.array(z.object({
	text: z.string().nonempty(),
	kind: z.enum(Object.keys(BadgeVariants) as Array<keyof typeof BadgeVariants>)
}));

const deepDives = defineCollection({
	loader: glob({
		pattern: "**/*.{md,mdx}",
		base: "./src/content/tech"
	}),
	schema: ({ image, }) => z.object({
		title: z.string().nonempty(),
		description: z.string().nonempty(),
		thumbnail: image(),
		thumbnailAlt: z.string().nonempty(),
		badges: badgeSchema
	})
});

const projects = defineCollection({
	loader: file("./src/content/projects.json"),
	schema: ({ image }) => z.object({
		title: z.string().nonempty(),
		description: z.string().nonempty(),
		thumbnail: image(),
		thumbnailAlt: z.string().nonempty(),
		badges: badgeSchema,
		links: z.array(z.object({
			url: z.url(),
			text: z.string().nonempty(),
			icon: z.enum(["steam", "itchio", "curseforge", "github", "external"])
		})).optional()
	})
});

export const collections = { deepDives, projects };
