import { variants, vertexShader, type VariantName } from "./shaders";

export type BackgroundChoice = VariantName | "none";

export interface BackgroundRenderer {
	setVariant(choice: BackgroundChoice): void;
	destroy(): void;
}

interface Options {
	/** Called with true once a frame has been drawn, and false when the background is turned off. */
	onReadyChange?: (ready: boolean) => void;
}

const MAX_DPR = 2;
const FRAME_INTERVAL = 1000 / 30; // the effects are slow; 30fps is plenty
const TIME_OFFSET = 40; // start partway into the animation rather than at t=0

type RGB = [number, number, number];

/** Resolve a CSS colour token (e.g. --color-pattern) to 0–1 sRGB, whatever format it's written in. */
function readColorToken(name: string, fallback: RGB): RGB {
	const probe = document.createElement("span");
	probe.style.display = "none";
	probe.style.color = `var(${name})`;
	document.body.append(probe);
	const color = getComputedStyle(probe).color;
	probe.remove();

	const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
	if (!ctx || !color) return fallback;
	ctx.fillStyle = color;
	ctx.fillRect(0, 0, 1, 1);
	const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
	return [r / 255, g / 255, b / 255];
}

/**
 * Draws a shader variant to a full-screen canvas and keeps it animated.
 * Returns null when WebGL2 isn't available, leaving the page's plain background.
 */
export function createBackgroundRenderer(
	canvas: HTMLCanvasElement,
	{ onReadyChange }: Options = {},
): BackgroundRenderer | null {
	const maybeGl = canvas.getContext("webgl2", {
		alpha: false,
		antialias: false,
		depth: false,
		stencil: false,
		powerPreference: "low-power",
	});
	if (!maybeGl) return null;
	const gl = maybeGl;

	const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
	const colors = {
		background: readColorToken("--color-background", [0, 0, 0]),
		pattern: readColorToken("--color-pattern", [1, 1, 1]),
	};

	let buffer: WebGLBuffer | null = null;
	let program: WebGLProgram | null = null;
	let uniforms: Record<"res" | "time" | "mouse" | "presence" | "px" | "background" | "pattern", WebGLUniformLocation | null> | null = null;
	let current: BackgroundChoice = "none";
	let ready = false;
	let scale = 1;
	let px = 1;
	let raf = 0;
	let last = 0;
	let elapsed = TIME_OFFSET;
	const mouse = { x: -1, y: -1 };
	const target = { x: -1, y: -1 };
	let hasPointer = false;
	let presence = 0;
	let presenceTarget = 0;

	function setReady(value: boolean) {
		if (ready === value) return;
		ready = value;
		onReadyChange?.(value);
	}

	function compile(type: number, source: string) {
		const shader = gl.createShader(type)!;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
			const log = gl.getShaderInfoLog(shader);
			gl.deleteShader(shader);
			throw new Error(`Background shader failed to compile:\n${log}`);
		}
		return shader;
	}

	function setupGeometry() {
		// One triangle that covers the whole screen.
		buffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
	}

	function useProgram(name: VariantName) {
		const variant = variants[name];
		const vs = compile(gl.VERTEX_SHADER, vertexShader);
		const fs = compile(gl.FRAGMENT_SHADER, variant.fragment);
		const next = gl.createProgram()!;
		gl.attachShader(next, vs);
		gl.attachShader(next, fs);
		gl.bindAttribLocation(next, 0, "a_pos");
		gl.linkProgram(next);
		gl.deleteShader(vs);
		gl.deleteShader(fs);
		if (!gl.getProgramParameter(next, gl.LINK_STATUS)) {
			const log = gl.getProgramInfoLog(next);
			gl.deleteProgram(next);
			throw new Error(`Background shader failed to link:\n${log}`);
		}

		if (program) gl.deleteProgram(program);
		program = next;
		gl.useProgram(program);
		uniforms = {
			res: gl.getUniformLocation(program, "u_res"),
			time: gl.getUniformLocation(program, "u_time"),
			mouse: gl.getUniformLocation(program, "u_mouse"),
			presence: gl.getUniformLocation(program, "u_presence"),
			px: gl.getUniformLocation(program, "u_px"),
			background: gl.getUniformLocation(program, "u_background"),
			pattern: gl.getUniformLocation(program, "u_pattern"),
		};
		scale = variant.scale;
	}

	function resize() {
		px = Math.min(window.devicePixelRatio || 1, MAX_DPR) * scale;
		const width = Math.max(1, Math.round(canvas.clientWidth * px));
		const height = Math.max(1, Math.round(canvas.clientHeight * px));
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
		}
		gl.viewport(0, 0, width, height);
	}

	function draw() {
		if (!program || !uniforms) return;
		gl.uniform2f(uniforms.res, canvas.width, canvas.height);
		gl.uniform1f(uniforms.time, elapsed);
		gl.uniform2f(uniforms.mouse, mouse.x, mouse.y);
		gl.uniform1f(uniforms.presence, presence);
		gl.uniform1f(uniforms.px, px);
		gl.uniform3f(uniforms.background, ...colors.background);
		gl.uniform3f(uniforms.pattern, ...colors.pattern);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
		setReady(true);
	}

	function frame(now: number) {
		raf = requestAnimationFrame(frame);
		if (last && now - last < FRAME_INTERVAL - 1) return;
		const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
		last = now;
		elapsed += dt;
		// Ease the pointer so effects that follow it glide rather than snap.
		const ease = 1 - Math.exp(-dt * 5);
		mouse.x += (target.x - mouse.x) * ease;
		mouse.y += (target.y - mouse.y) * ease;
		presence += (presenceTarget - presence) * (1 - Math.exp(-dt * 3));
		draw();
	}

	function start() {
		if (raf || current === "none" || document.hidden || reducedMotion.matches) return;
		last = 0;
		raf = requestAnimationFrame(frame);
	}

	function stop() {
		cancelAnimationFrame(raf);
		raf = 0;
	}

	function setVariant(choice: BackgroundChoice) {
		if (choice === current && (choice === "none" || program)) return;
		stop();
		current = choice;
		if (choice === "none") {
			setReady(false);
			return;
		}
		useProgram(choice);
		resize();
		draw(); // draw one frame straight away; with reduced motion it's the only one
		start();
	}

	// Event handlers, kept as named functions so destroy() can remove them.
	function onPointerMove(event: PointerEvent) {
		target.x = event.clientX / window.innerWidth;
		target.y = 1 - event.clientY / window.innerHeight;
		if (!hasPointer) {
			hasPointer = true;
			mouse.x = target.x;
			mouse.y = target.y;
		}
		presenceTarget = 1;
	}
	// Fade the pointer effect out when the pointer leaves the page or a touch ends.
	function release() {
		presenceTarget = 0;
	}
	function onPointerUp(event: PointerEvent) {
		if (event.pointerType === "touch") release();
	}
	function onVisibilityChange() {
		if (document.hidden) stop();
		else start();
	}
	function onMotionPreferenceChange() {
		if (reducedMotion.matches) stop();
		else start();
	}
	function onContextLost(event: Event) {
		event.preventDefault();
		stop();
		program = null;
		buffer = null;
	}
	function onContextRestored() {
		setupGeometry();
		const choice = current;
		current = "none";
		setVariant(choice);
	}

	const resizeObserver = new ResizeObserver(() => {
		if (current === "none") return;
		resize();
		draw();
	});

	window.addEventListener("pointermove", onPointerMove);
	window.addEventListener("pointerup", onPointerUp);
	window.addEventListener("pointercancel", release);
	window.addEventListener("blur", release);
	document.documentElement.addEventListener("mouseleave", release);
	document.addEventListener("visibilitychange", onVisibilityChange);
	reducedMotion.addEventListener("change", onMotionPreferenceChange);
	canvas.addEventListener("webglcontextlost", onContextLost);
	canvas.addEventListener("webglcontextrestored", onContextRestored);
	resizeObserver.observe(canvas);

	setupGeometry();

	return {
		setVariant,
		destroy() {
			stop();
			resizeObserver.disconnect();
			window.removeEventListener("pointermove", onPointerMove);
			window.removeEventListener("pointerup", onPointerUp);
			window.removeEventListener("pointercancel", release);
			window.removeEventListener("blur", release);
			document.documentElement.removeEventListener("mouseleave", release);
			document.removeEventListener("visibilitychange", onVisibilityChange);
			reducedMotion.removeEventListener("change", onMotionPreferenceChange);
			canvas.removeEventListener("webglcontextlost", onContextLost);
			canvas.removeEventListener("webglcontextrestored", onContextRestored);
			if (program) gl.deleteProgram(program);
			if (buffer) gl.deleteBuffer(buffer);
			program = null;
			buffer = null;
			current = "none";
			setReady(false);
		},
	};
}
