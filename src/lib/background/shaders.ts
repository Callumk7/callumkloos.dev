/**
 * Fragment shaders for the page background. Each variant is a full-screen
 * effect drawn behind the content, kept deliberately dim so text stays readable.
 */

export const vertexShader = /* glsl */ `#version 300 es
in vec2 a_pos;
void main() {
	gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

const common = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 u_res;    // canvas size in device pixels
uniform float u_time;  // seconds
uniform vec2 u_mouse;  // pointer position, 0–1, origin bottom-left
uniform float u_presence; // 0–1: eases to 0 when the pointer leaves the window
uniform float u_px;    // device pixels per CSS pixel
uniform vec3 u_background; // --color-background, 0–1 sRGB
uniform vec3 u_pattern;    // --color-pattern, 0–1 sRGB

out vec4 outColor;

float hash(vec2 p) {
	vec3 p3 = fract(vec3(p.xyx) * 0.1031);
	p3 += dot(p3, p3.yzx + 33.33);
	return fract((p3.x + p3.y) * p3.z);
}

// 2D simplex noise (Ashima Arts, MIT). Returns roughly -1..1.
vec3 permute(vec3 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }

float snoise(vec2 v) {
	const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
	vec2 i = floor(v + dot(v, C.yy));
	vec2 x0 = v - i + dot(i, C.xx);
	vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
	vec4 x12 = x0.xyxy + C.xxzz;
	x12.xy -= i1;
	i = mod(i, 289.0);
	vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
	vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
	m = m * m;
	m = m * m;
	vec3 x = 2.0 * fract(p * C.www) - 1.0;
	vec3 h = abs(x) - 0.5;
	vec3 ox = floor(x + 0.5);
	vec3 a0 = x - ox;
	m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
	vec3 g;
	g.x = a0.x * x0.x + h.x * x0.y;
	g.yz = a0.yz * x12.xz + h.yz * x12.yw;
	return 130.0 * dot(m, g);
}

float fbm(vec2 p, int octaves) {
	float value = 0.0;
	float amp = 0.5;
	for (int i = 0; i < 6; i++) {
		if (i >= octaves) break;
		value += amp * snoise(p);
		p = p * 2.02 + vec2(1.7, 9.2);
		amp *= 0.5;
	}
	return value;
}

// Aspect-corrected coordinates centred on the viewport; the short side spans -0.5..0.5.
vec2 centered(vec2 frag) {
	return (frag - 0.5 * u_res) / min(u_res.x, u_res.y);
}

// Ordered dithering threshold, 0..1.
float bayer2(vec2 a) {
	a = floor(a);
	return fract(a.x / 2.0 + a.y * a.y * 0.75);
}
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

// Tiny per-pixel noise so dark gradients don't band.
vec4 finish(vec3 col) {
	col += (hash(gl_FragCoord.xy + fract(u_time) * 97.0) - 0.5) / 255.0;
	return vec4(max(col, 0.0), 1.0);
}
`;

export interface Variant {
	label: string;
	/** Render resolution relative to the screen. Soft effects can go lower. */
	scale: number;
	fragment: string;
}

export const variants = {
	dither: {
		label: "Dither",
		scale: 1,
		fragment: /* glsl */ `${common}
		// Slow noise rendered through an 8×8 Bayer matrix as chunky single-colour pixels.
		// The pointer bends the noise field around it (a slight outward push and twist)
		// without changing how dense or bright the pattern is.
		void main() {
			float size = 2.0 * u_px;
			vec2 cell = floor(gl_FragCoord.xy / size);
			vec2 p = centered((cell + 0.5) * size);

			vec2 mouse = centered(u_mouse * u_res);
			vec2 toMouse = p - mouse;
			float m = exp(-dot(toMouse, toMouse) * 18.0) * u_presence;
			float angle = m * 1.2;
			mat2 twist = mat2(cos(angle), sin(angle), -sin(angle), cos(angle));
			vec2 q = mouse + twist * toMouse * (1.0 - m * 0.45);

			float v = 0.5 + 0.5 * fbm(q * 0.8 + vec2(u_time * 0.02, -u_time * 0.013), 4);
			v = smoothstep(0.35, 0.95, v) * 0.4;
			float on = step(bayer8(cell) + 0.001, v);
			outColor = finish(mix(u_background, u_pattern, on * 0.09));
		}`,
	},
} satisfies Record<string, Variant>;

export type VariantName = keyof typeof variants;

export const variantNames = Object.keys(variants) as VariantName[];

export function isVariant(value: unknown): value is VariantName {
	return typeof value === "string" && value in variants;
}
