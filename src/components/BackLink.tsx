export function BackLink({ href = "/", children = "← Back" }: { href?: string; children?: string }) {
	return (
		<a href={href} className="text-sm text-emerald-50/50 transition-colors hover:text-emerald-300">
			{children}
		</a>
	);
}
