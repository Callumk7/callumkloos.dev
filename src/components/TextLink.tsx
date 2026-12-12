import type { ComponentProps } from "react";

const base =
	"underline decoration-border-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

/** An inline underlined link. Pass a text colour through className. */
export function TextLink({ className, ...props }: ComponentProps<"a">) {
	return <a className={className ? `${base} ${className}` : base} {...props} />;
}
