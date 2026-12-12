import type { ComponentProps } from "react";

const base =
	"underline decoration-emerald-50/20 underline-offset-4 transition-colors hover:text-emerald-300 hover:decoration-emerald-300";

/** An inline underlined link. Pass a text colour through className. */
export function TextLink({ className, ...props }: ComponentProps<"a">) {
	return <a className={className ? `${base} ${className}` : base} {...props} />;
}
