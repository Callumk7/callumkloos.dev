import { useEffect, useRef, useState } from "react";
import {
	createBackgroundRenderer,
	type BackgroundChoice,
	type BackgroundRenderer,
} from "../../lib/background/renderer";
import { isVariant, type VariantName } from "../../lib/background/shaders";
import { BackgroundSwitcher } from "./BackgroundSwitcher";

const STORAGE_KEY = "background-variant";
const showSwitcher = import.meta.env.DEV;

function isChoice(value: unknown): value is BackgroundChoice {
	return value === "none" || isVariant(value);
}

/** ?bg=name, then a choice saved by the dev switcher, then the default. */
function readInitialChoice(fallback: VariantName): BackgroundChoice {
	const fromQuery = new URLSearchParams(window.location.search).get("bg");
	if (isChoice(fromQuery)) return fromQuery;
	if (showSwitcher) {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (isChoice(saved)) return saved;
	}
	return fallback;
}

/** The animated WebGL background. Hydrate it as a client island. */
export default function Background({ variant = "dither" }: { variant?: VariantName }) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const rendererRef = useRef<BackgroundRenderer | null>(null);
	const [choice, setChoice] = useState<BackgroundChoice | null>(null);
	const [ready, setReady] = useState(false);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const renderer = createBackgroundRenderer(canvas, { onReadyChange: setReady });
		rendererRef.current = renderer;
		const initial = readInitialChoice(variant);
		renderer?.setVariant(initial);
		setChoice(initial);
		return () => {
			renderer?.destroy();
			rendererRef.current = null;
		};
	}, [variant]);

	useEffect(() => {
		if (choice) rendererRef.current?.setVariant(choice);
	}, [choice]);

	function select(next: BackgroundChoice) {
		localStorage.setItem(STORAGE_KEY, next);
		setChoice(next);
	}

	return (
		<>
			<canvas
				ref={canvasRef}
				aria-hidden="true"
				data-ready={ready ? "" : undefined}
				className="pointer-events-none fixed inset-x-0 top-0 -z-10 print:hidden h-lvh w-full opacity-0 transition-opacity duration-1000 data-ready:opacity-100"
			/>
			{showSwitcher && choice && <BackgroundSwitcher value={choice} onChange={select} />}
		</>
	);
}
