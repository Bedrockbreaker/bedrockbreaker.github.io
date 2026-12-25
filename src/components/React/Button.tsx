import { Slot } from "@radix-ui/react-slot";

import { GetClasses, type ButtonPropsReact } from "../../util/ButtonVariants";

export function Button({
	className,
	kind,
	size,
	asChild = false,
	...props
}: ButtonPropsReact) {
	const ComponentType = asChild ? Slot : "button";

	return <ComponentType
		data-slot="button"
		className={GetClasses({ kind, size, className })}
		{...props}
	/>;
}