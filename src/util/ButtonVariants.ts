import type { HTMLAttributes } from "astro/types";

import { CreateVariantsConfig, type VariantProps } from "./ClassVariants";

export const GetClasses = CreateVariantsConfig(
	"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all "
	+ "disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none "
	+ "[&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none "
	+ "focus-visible:border-(--ring-primary) focus-visible:ring-primary/50 focus-visible:ring-[3px] "
	+ "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
	{
		variants: {
			kind: {
				default: "bg-tertiary text-primary shadow-xs hover:bg-secondary/90",
				destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 "
					+ "focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
				outline: "border bg-primary shadow-xs hover:bg-secondary",
				secondary: "bg-secondary text-primary shadow-xs hover:bg-secondary/80",
				ghost: "hover:bg-secondary hover:text-primary dark:hover:bg-secondary/50",
				link: "text-primary underline-offset-4 hover:underline"
			},
			size: {
				default: "h-9 rounded-md px-4 py-2 has-[>svg]:px-3",
				sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
				lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
				icon: "size-9 rounded-md",
				custom: ""
			}
		},
		defaults: {
			kind: "default",
			size: "default"
		}
	}
);

export interface ButtonPropsAstro extends
	HTMLAttributes<"a">,
	VariantProps<typeof GetClasses> { }

export interface ButtonPropsReact extends
	React.ButtonHTMLAttributes<HTMLButtonElement>,
	VariantProps<typeof GetClasses> {
	asChild?: boolean;
}
