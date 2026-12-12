import { Fragment, type ReactNode } from "react";

export interface MetaRow {
	label: string;
	value: ReactNode;
}

/** Label / value pairs in two aligned columns, e.g. a project's year and stack. */
export function MetaList({ rows }: { rows: MetaRow[] }) {
	return (
		<dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
			{rows.map((row) => (
				<Fragment key={row.label}>
					<dt className="text-foreground-subtle">{row.label}</dt>
					<dd className="text-foreground-muted">{row.value}</dd>
				</Fragment>
			))}
		</dl>
	);
}
