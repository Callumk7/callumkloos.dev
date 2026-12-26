import ScrollCarousel from "./ScrollCarousel.astro";

/**
 * Components a case study's MDX can use without importing them. Pass to `<Content components>`.
 * Images still need importing in the MDX file, so Astro can find and optimise them.
 */
export const mdxComponents = { ScrollCarousel };
