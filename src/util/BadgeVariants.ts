import type { HTMLAttributes } from "astro/types";

import { CreateVariantsConfig, type VariantProps } from "./ClassVariants";

export const BadgeVariants = {
	default: "border-transparent bg-primary text-primary [a&]:hover:bg-primary/90",
	secondary: "border-transparent bg-secondary text-primary [a&]:hover:bg-secondary/90",
	destructive: "border-transparent bg-destructive text-white "
		+ "[a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 "
		+ "dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
	outline: "text-primary [a&]:hover:bg-secondary [a&]:hover:text-primary",

	pink: "border-transparent bg-theme-pink text-white [a&]:hover:bg-theme-pink/90",
	red: "border-transparent bg-theme-red text-white [a&]:hover:bg-theme-red/90",
	orange: "border-transparent bg-theme-orange text-white [a&]:hover:bg-theme-orange/90",
	green: "border-transparent bg-theme-green text-white [a&]:hover:bg-theme-green/90",
	blue: "border-transparent bg-theme-blue text-white [a&]:hover:bg-theme-blue/90",
	purple: "border-transparent bg-theme-purple text-white [a&]:hover:bg-theme-purple/90",
} as const;

export const GetClasses = CreateVariantsConfig(
	"inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium "
	+ "w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none "
	+ "focus-visible:border-primary focus-visible:ring-primary/50 focus-visible:ring-[3px] "
	+ "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 "
	+ "aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
	{
		variants: {
			kind: {
				...BadgeVariants
			}
		},
		defaults: {
			kind: "default"
		}
	}
);

export interface BadgePropsAstro extends
	HTMLAttributes<"span">,
	VariantProps<typeof GetClasses> { }
