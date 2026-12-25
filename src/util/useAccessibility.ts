import { useCallback, useEffect, useState } from "react";
import { useMediaQuery } from "./useMediaQuery";

const QUERY = "(prefers-reduced-motion: reduce)";

export const PrefersReducedMotion = {
	reduce: "reduce",
	noPreference: "no-preference"
} as const;

export type PrefersReducedMotion = typeof PrefersReducedMotion[keyof typeof PrefersReducedMotion];

export function useAccessibility() {
	const [prefersReducedMotion, setPrefersReducedMotion] = useState<PrefersReducedMotion>(
		useMediaQuery(QUERY)
			? PrefersReducedMotion.reduce
			: PrefersReducedMotion.noPreference);

	useEffect(() => {
		const onPrefersReducedMotionChange = () => {
			setPrefersReducedMotion(query.matches ? PrefersReducedMotion.reduce : PrefersReducedMotion.noPreference);
		};

		const query = window.matchMedia(QUERY);
		query.addEventListener("change", onPrefersReducedMotionChange);

		return () => query.removeEventListener("change", onPrefersReducedMotionChange);
	}, []);

	return { prefersReducedMotion };
}