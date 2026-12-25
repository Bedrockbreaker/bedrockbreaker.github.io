import { defineConfig, fontProviders } from "astro/config";
import cloudflare from "@astrojs/cloudflare";
import react from "@astrojs/react";
import mdx from "@astrojs/mdx";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	adapter: cloudflare(),
	session: false,
	integrations: [react(), mdx()],
	vite: {
		plugins: [tailwindcss()]
	},
	fonts: [
		{
			provider: fontProviders.google(),
			name: "Inter",
			cssVariable: "--font-inter",
			styles: ["normal", "italic"],
			weights: ["100 900"]
		},
		{
			provider: fontProviders.google(),
			name: "Noto Sans",
			cssVariable: "--font-noto-sans",
			styles: ["normal", "italic"],
			weights: ["100 900"]
		}
	],
	prefetch: {
		prefetchAll: true
	}
});