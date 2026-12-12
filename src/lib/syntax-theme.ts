import type { ShikiConfig } from "astro";

type Theme = Exclude<ShikiConfig["theme"], string>;

const token = (name: string) => `var(--color-code-${name})`;

/**
 * A Shiki theme whose colours are CSS variables, so code blocks follow the
 * --color-code-* tokens in src/styles/theme.css. Change colours there, not here.
 * This file only decides which kind of syntax gets which token.
 */
export const syntaxTheme: Theme = {
	name: "site",
	type: "dark",
	colors: {
		"editor.foreground": token("foreground"),
		"editor.background": token("background"),
	},
	tokenColors: [
		{
			scope: ["comment", "punctuation.definition.comment", "string.quoted.docstring"],
			settings: { foreground: token("comment"), fontStyle: "italic" },
		},
		{
			scope: ["punctuation", "meta.brace", "keyword.operator", "keyword.operator.accessor"],
			settings: { foreground: token("punctuation") },
		},
		{
			scope: [
				"keyword",
				"storage",
				"storage.type",
				"storage.modifier",
				"keyword.operator.new",
				"keyword.operator.expression",
				"keyword.operator.logical.python",
				"keyword.operator.word",
				"entity.name.tag",
				"markup.heading",
			],
			settings: { foreground: token("keyword") },
		},
		{
			scope: [
				"string",
				"string.template",
				"punctuation.definition.string",
				"markup.inline.raw",
				"markup.underline.link",
			],
			settings: { foreground: token("string") },
		},
		{
			scope: [
				"constant.numeric",
				"constant.language",
				"constant.character",
				"constant.other",
				"variable.other.constant",
				"variable.other.enummember",
				"support.constant",
			],
			settings: { foreground: token("constant") },
		},
		{
			scope: [
				"entity.name.function",
				"support.function",
				"variable.function",
				"meta.function-call entity.name.function",
				"entity.other.attribute-name",
			],
			settings: { foreground: token("function") },
		},
		{
			scope: [
				"entity.name.type",
				"entity.name.class",
				"entity.other.inherited-class",
				"support.type",
				"support.class",
				"storage.type.primitive",
			],
			settings: { foreground: token("type") },
		},
		{ scope: ["markup.bold", "markup.heading"], settings: { fontStyle: "bold" } },
		{ scope: ["markup.italic"], settings: { fontStyle: "italic" } },
	],
};
