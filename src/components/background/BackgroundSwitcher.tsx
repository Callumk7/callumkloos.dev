import type { BackgroundChoice } from "../../lib/background/renderer";
import { variantNames, variants } from "../../lib/background/shaders";

const options: { value: BackgroundChoice; label: string }[] = [
	{ value: "none", label: "None" },
	...variantNames.map((name) => ({ value: name, label: variants[name].label })),
];

/** Dev-only control for comparing background variants. */
export function BackgroundSwitcher({
	value,
	onChange,
}: {
	value: BackgroundChoice;
	onChange: (value: BackgroundChoice) => void;
}) {
	return (
		<div className="fixed right-4 bottom-4 z-50 print:hidden flex gap-1 rounded-full border border-border bg-background/70 p-1 text-xs backdrop-blur">
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={option.value === value}
					onClick={() => onChange(option.value)}
					className="rounded-full px-2.5 py-1 text-foreground-subtle hover:text-foreground aria-pressed:bg-surface aria-pressed:text-foreground"
				>
					{option.label}
				</button>
			))}
		</div>
	);
}
