export function BackLink({ href = "/", children = "← Back" }: { href?: string; children?: string }) {
	return (
		<a href={href} className="text-sm text-foreground-subtle transition-colors hover:text-accent print:hidden">
			{children}
		</a>
	);
}
