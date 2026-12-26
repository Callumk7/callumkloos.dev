import { useEffect, useMemo, useRef, useState } from "react";

export interface CarouselImage {
	src: string;
	srcSet?: string;
	sizes?: string;
	width: number;
	height: number;
}

export interface CarouselAnnotation {
	text: string;
	/** With `y`, places a numbered pin this far across the image, 0–100. */
	x?: number;
	/** With `x`, places a numbered pin this far down the image, 0–100. */
	y?: number;
}

export interface CarouselSlide {
	image: CarouselImage;
	alt: string;
	/** A short heading shown above the slide's notes. */
	title?: string;
	annotations?: CarouselAnnotation[];
}

interface Step {
	slide: number;
	/** How many of the slide's notes are showing. */
	shown: number;
}

/** How far you scroll to move on by one note. */
const STEP_LENGTH = "55svh";
/** The tallest an image gets while pinned, so it and its notes fit on screen together. */
const MAX_IMAGE_HEIGHT = "52svh";

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const pad = (value: number) => String(value).padStart(2, "0");

/** One step per note, or one for a slide without notes. */
function toSteps(slides: CarouselSlide[]): Step[] {
	return slides.flatMap((slide, index) => {
		const count = slide.annotations?.length ?? 0;
		return count === 0
			? [{ slide: index, shown: 0 }]
			: Array.from({ length: count }, (_, i) => ({ slide: index, shown: i + 1 }));
	});
}

/**
 * A scroll-driven sequence of images for case studies. While you scroll through it, the carousel
 * stays pinned to the screen: each step reveals the next note on the current slide, then moves on
 * to the next slide. After the last note, the page scrolls on as normal.
 *
 * The server renders every slide one after another with all its notes showing. That is what you
 * get without JavaScript and when printing; once hydrated, on screen, it becomes the pinned version.
 */
export function ScrollCarousel({ slides, label }: { slides: CarouselSlide[]; label?: string }) {
	const rootRef = useRef<HTMLDivElement>(null);
	const stageRef = useRef<HTMLDivElement>(null);
	const [enhanced, setEnhanced] = useState(false);
	const [current, setCurrent] = useState(0);

	const steps = useMemo(() => toSteps(slides), [slides]);
	const firstSteps = useMemo(
		() => slides.map((_, index) => steps.findIndex((step) => step.slide === index)),
		[slides, steps],
	);

	// Render the static version first, so hydration matches the server's HTML.
	useEffect(() => setEnhanced(true), []);

	useEffect(() => {
		const root = rootRef.current;
		const stage = stageRef.current;
		if (!enhanced || !root || !stage) return;

		let frame = 0;
		const update = () => {
			const rect = root.getBoundingClientRect();
			const distance = rect.height - stage.offsetHeight;
			const progress = distance > 0 ? clamp(-rect.top / distance, 0, 1) : 0;
			const position = progress * steps.length;
			// The progress bar reads this directly, so scrolling doesn't re-render every frame.
			root.style.setProperty("--position", String(position));
			setCurrent(Math.min(Math.floor(position), steps.length - 1));
		};
		const schedule = () => {
			cancelAnimationFrame(frame);
			frame = requestAnimationFrame(update);
		};

		update();
		window.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
		};
	}, [enhanced, steps.length]);

	const scrollToSlide = (index: number) => {
		const root = rootRef.current;
		const stage = stageRef.current;
		if (!root || !stage) return;
		const distance = root.offsetHeight - stage.offsetHeight;
		// Land a little way into the slide's first step, clear of the boundary with the last.
		const position = (firstSteps[index] + 0.2) / steps.length;
		// The page's `scroll-behavior` decides whether to glide, honouring reduced motion.
		window.scrollTo({ top: root.getBoundingClientRect().top + window.scrollY + position * distance });
	};

	const { slide: active, shown } = steps[current] ?? { slide: 0, shown: 0 };

	return (
		<div
			ref={rootRef}
			role={label ? "group" : undefined}
			aria-label={label}
			// Enough room for the stage to stay pinned while you scroll through every step.
			style={enhanced ? { height: `calc(100svh + ${steps.length} * ${STEP_LENGTH})` } : undefined}
			className="print:h-auto!"
		>
			<div
				ref={stageRef}
				className={
					enhanced
						? "sticky top-0 flex h-svh flex-col justify-center gap-5 py-6 print:static print:h-auto"
						: undefined
				}
			>
				{enhanced && (
					<div className="flex items-baseline justify-between gap-4 text-sm print:hidden">
						{label && <p className="font-medium text-foreground">{label}</p>}
						<p aria-hidden="true" className="ml-auto text-foreground-subtle tabular-nums">
							{pad(active + 1)} / {pad(slides.length)}
						</p>
					</div>
				)}

				<div
					className={
						enhanced ? "grid print:flex print:flex-col print:gap-10" : "flex flex-col gap-10"
					}
				>
					{slides.map((slide, index) => (
						<Slide
							key={index}
							slide={slide}
							enhanced={enhanced}
							state={index < active ? "past" : index === active ? "active" : "upcoming"}
							// Past slides keep every note, so they don't flicker as they fade out.
							shown={index < active ? Infinity : index === active ? shown : 0}
						/>
					))}
				</div>

				{enhanced && (
					<div className="flex gap-1.5 print:hidden">
						{slides.map((slide, index) => {
							const first = firstSteps[index];
							const length = (firstSteps[index + 1] ?? steps.length) - first;
							return (
								<button
									key={index}
									type="button"
									aria-label={`Go to slide ${index + 1}${slide.title ? `: ${slide.title}` : ""}`}
									aria-current={index === active ? "step" : undefined}
									onClick={() => scrollToSlide(index)}
									style={{ flexGrow: length }}
									className="group flex h-6 min-w-0 basis-0 cursor-pointer items-center"
								>
									<span className="h-0.5 w-full overflow-hidden rounded-full bg-border transition-colors group-hover:bg-border-strong">
										<span
											className="block h-full origin-left bg-accent"
											style={{
												scale: `clamp(0, calc((var(--position, 0) - ${first}) / ${length}), 1) 1`,
											}}
										/>
									</span>
								</button>
							);
						})}
					</div>
				)}
			</div>
		</div>
	);
}

function Slide({
	slide,
	enhanced,
	state,
	shown,
}: {
	slide: CarouselSlide;
	enhanced: boolean;
	state: "past" | "active" | "upcoming";
	shown: number;
}) {
	const { image, alt, title, annotations = [] } = slide;
	const ratio = `${image.width} / ${image.height}`;

	// Pinned notes are numbered in order; the rest get a dot.
	let count = 0;
	const notes = annotations.map((annotation, index) => {
		const placed = annotation.x !== undefined && annotation.y !== undefined;
		return {
			...annotation,
			placed,
			number: placed ? ++count : undefined,
			shown: index < shown,
			current: state === "active" && index === shown - 1,
		};
	});

	return (
		<figure
			data-state={enhanced ? state : undefined}
			className={
				enhanced
					? "pointer-events-none col-start-1 row-start-1 translate-y-0 opacity-0 transition duration-450 data-[state=active]:pointer-events-auto data-[state=active]:opacity-100 data-[state=past]:-translate-y-3 data-[state=upcoming]:translate-y-3 motion-reduce:transition-none print:translate-y-0 print:opacity-100"
					: undefined
			}
		>
			<div
				className="relative mx-auto overflow-hidden rounded-lg border border-border bg-surface print:w-full!"
				style={{
					aspectRatio: ratio,
					width: enhanced ? `min(100%, ${MAX_IMAGE_HEIGHT} * ${ratio})` : "100%",
				}}
			>
				<img
					src={image.src}
					srcSet={image.srcSet}
					sizes={image.sizes}
					width={image.width}
					height={image.height}
					alt={alt}
					loading="lazy"
					decoding="async"
					className="absolute inset-0 m-0 size-full rounded-none object-contain"
				/>
				{/* Decoration: the list below holds the same notes. */}
				<ol aria-hidden="true" className="pointer-events-none absolute inset-0 m-0 list-none p-0">
					{notes.map(
						(note, index) =>
							note.placed && (
								<li
									key={index}
									className="absolute m-0 -translate-x-1/2 -translate-y-1/2"
									style={{ left: `${note.x}%`, top: `${note.y}%` }}
								>
									<span
										data-shown={!enhanced || note.shown || undefined}
										// While scrolling, earlier pins step back so the newest one stands out.
										data-receded={(enhanced && note.shown && !note.current) || undefined}
										data-current={(enhanced && note.current) || undefined}
										className="grid size-5.5 scale-50 place-items-center rounded-full bg-accent text-[0.6875rem] leading-none font-semibold text-on-accent tabular-nums opacity-0 shadow-[0_0_0_3px_var(--color-background)] transition duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] data-shown:scale-100 data-shown:opacity-100 data-receded:bg-border-strong data-receded:text-foreground motion-safe:data-current:animate-pin-pulse motion-reduce:transition-none print:scale-100 print:bg-accent print:text-on-accent print:opacity-100"
									>
										{note.number}
									</span>
								</li>
							),
					)}
				</ol>
			</div>

			{(title || notes.length > 0) && (
				<figcaption className="mt-4">
					{title && <p className="mb-2 font-semibold text-foreground">{title}</p>}
					{notes.length > 0 && (
						<ol className="m-0 flex list-none flex-col gap-2 p-0">
							{notes.map((note, index) => (
								<li
									key={index}
									data-shown={!enhanced || note.shown || undefined}
									data-current={(enhanced && note.current) || undefined}
									className={`m-0 flex gap-3 transition duration-300 motion-reduce:transition-none print:translate-y-0 print:opacity-100 ${
										enhanced
											? "translate-y-1 text-foreground-subtle opacity-0 data-current:text-foreground data-shown:translate-y-0 data-shown:opacity-100"
											: ""
									}`}
								>
									<NoteMarker number={note.number} />
									<span>{note.text}</span>
								</li>
							))}
						</ol>
					)}
				</figcaption>
			)}
		</figure>
	);
}

/** The note's pin number, or a plain dot for a note without a pin. */
function NoteMarker({ number }: { number?: number }) {
	if (number === undefined) {
		return (
			<span aria-hidden="true" className="mt-0.5 grid size-5.5 flex-none place-items-center">
				<span className="size-1.5 rounded-full bg-accent" />
			</span>
		);
	}
	return (
		<span className="mt-0.5 grid size-5.5 flex-none place-items-center rounded-full bg-accent text-[0.6875rem] leading-none font-semibold text-on-accent tabular-nums">
			{number}
		</span>
	);
}
