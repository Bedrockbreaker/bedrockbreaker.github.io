import { MenuIcon } from "lucide-react";
import { Yggdrasil } from "../../assets/branding/Yggdrasil";
import { useScrollTrigger } from "../../util/useScrollTrigger";
import { Button } from "./Button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "./Sheet";

export function Navigation() {
	const scrollTriggered = useScrollTrigger(0);

	return <>
		<nav
			className={
				"transition-all duration-300 fixed top-0 flex flex-row items-center h-14 w-full mb-8 z-10 border-b "
				+ (scrollTriggered ? "shadow-lg bg-tertiary border-b-accent" : "bg-primary border-b-primary")
			}
		>
			<div className="flex flex-row max-w-7xl p-6 mx-auto grow overflow-x-hidden items-center">
				<div className="hidden md:flex md:flex-row p-6 overflow-x-hidden gap-8 text-nowrap">
					<a href="/" className="text-xl font-semibold tracking-tight uppercase hover:text-anchor transition-colors select-none">
						About
					</a>
					<a href="/tech" className="text-xl font-semibold tracking-tight uppercase hover:text-anchor transition-colors select-none">
						Deep Dives
					</a>
					<a href="/selected-work" className="text-xl font-semibold tracking-tight uppercase hover:text-anchor transition-colors select-none">
						Selected Works
					</a>
					<a href="/resume" className="text-xl font-semibold tracking-tight uppercase hover:text-anchor transition-colors select-none">
						Résumé
					</a>
					<a href="/contact" className="text-xl font-semibold tracking-tight uppercase hover:text-anchor transition-colors select-none">
						Contact
					</a>
				</div>
				<div className="grow" />
				<Sheet>
					<SheetTrigger asChild className="md:hidden">
						<Button
							kind={scrollTriggered ? "ghost" : "outline"}
							size="icon"
							aria-label="Open navigation menu"
							className={scrollTriggered ? "border" : ""}
						>
							<MenuIcon />
						</Button>
					</SheetTrigger>
					<SheetContent side="left">
						<SheetTitle className="sr-only">Navigation</SheetTitle>
						<SheetDescription className="sr-only">Main pages within site</SheetDescription>
						<div className="flex flex-col gap-6 p-6 mt-6">
							<a href="/" aria-label="Home" className="mx-auto">
								<Yggdrasil className="w-32 h-32" />
							</a>
							<Button asChild><a href="/" className="select-none">About</a></Button>
							<Button asChild><a href="/tech" className="select-none">Deep Dives</a></Button>
							<Button asChild><a href="/selected-work" className="select-none">Selected Works</a></Button>
							<Button asChild><a href="/resume" className="select-none">Résumé</a></Button>
							<Button asChild><a href="/contact" className="select-none">Contact</a></Button>
						</div>
					</SheetContent>
				</Sheet>
			</div>
		</nav>
		{/* The mt offset needs to be +8 beyond the nav's height (h-XX) */}
		<div className="mt-22"></div>
	</>;
}