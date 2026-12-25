import { useCallback, useEffect, useState } from "react"
import { useMediaQuery } from "./useMediaQuery";

const THEME_KEY = "theme";
const THEME_QUERY = "(prefers-color-scheme: dark)";

export const Theme = {
	light: "light",
	dark: "dark"
} as const;

export const ThemeOption = {
	...Theme,
	system: "system"
} as const;

export type Theme = typeof Theme[keyof typeof Theme];
export type ThemeOption = typeof ThemeOption[keyof typeof ThemeOption];

export function useTheme() {
	const [theme, setThemeValue] = useState<Theme>(useMediaQuery(THEME_QUERY) ? Theme.dark : Theme.light);

	const setTheme = useCallback((newTheme: ThemeOption) => {
		let darkMode = false;

		if (newTheme === ThemeOption.system) {
			localStorage.removeItem(THEME_KEY);
			darkMode = window.matchMedia(THEME_QUERY).matches;
			setThemeValue(darkMode ? Theme.dark : Theme.light);
		} else {
			localStorage.setItem(THEME_KEY, newTheme);
			darkMode = newTheme === Theme.dark;
			setThemeValue(newTheme);
		}

		// Toggle the CSS theme class. Needs to match the custom-variant value in src/styles/global.css
		document.documentElement.classList.toggle("dark", darkMode);
	}, [setThemeValue]);

	useEffect(() => {
		const onThemeChange = () => {
			const localStorageTheme = localStorage.getItem(THEME_KEY);
			setTheme(localStorageTheme !== ThemeOption.dark && localStorageTheme !== ThemeOption.light
				? ThemeOption.system
				: localStorageTheme
			);
		}

		const query = window.matchMedia(THEME_QUERY);
		query.addEventListener("change", onThemeChange);

		return () => query.removeEventListener("change", onThemeChange);
	}, [setTheme]);

	return { theme, setTheme };
}
