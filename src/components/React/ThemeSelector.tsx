import { SunMoonIcon } from "lucide-react";
import { Button } from "./Button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuTrigger } from "./DropdownMenu";
import { ThemeOption, useTheme } from "../../util/useTheme";

export function ThemeSelector() {
	const { setTheme } = useTheme();

	return <DropdownMenu>
		<DropdownMenuTrigger asChild>
			<Button
				kind="secondary"
				size="icon"
				aria-label="Open theme selection menu"
			>
				<SunMoonIcon />
			</Button>
		</DropdownMenuTrigger>
		<DropdownMenuContent>
			<DropdownMenuRadioGroup onValueChange={value => setTheme(value as ThemeOption)}>
				<DropdownMenuRadioItem value={ThemeOption.light}>Light</DropdownMenuRadioItem>
				<DropdownMenuRadioItem value={ThemeOption.dark}>Dark</DropdownMenuRadioItem>
				<DropdownMenuRadioItem value={ThemeOption.system}>System</DropdownMenuRadioItem>
			</DropdownMenuRadioGroup>
		</DropdownMenuContent>
	</DropdownMenu>;
}
