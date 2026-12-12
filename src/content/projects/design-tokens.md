---
# Sample case study — replace with a real project.
title: Shared design tokens
summary: Moving three products onto one set of colour, spacing and type values.
year: 2024
role: Developer, working with one designer
stack: [Tailwind CSS, Style Dictionary, Figma]
order: 3
---

Three internal products had drifted apart visually. Each had its own copy of the brand colours, with slightly different values, and spacing was whatever each team had picked at the time.

## What we did

The designer and I agreed a small set of tokens covering colour, spacing, radius and type scale, and stored them as JSON in one repository. Style Dictionary generates a Tailwind theme and a set of CSS custom properties from that file, and each product installs the package.

We kept the token names semantic, such as `surface`, `text-muted` and `border-subtle`, rather than describing the colour itself. That let us add a dark theme later by swapping values without touching components.

## Migration

Rather than a single large change, we moved one product at a time:

- A codemod replaced hard-coded hex values with the nearest token and flagged anything more than a small distance away for manual review.
- Visual regression tests on the main screens caught the cases the codemod got wrong.
- Each product kept its old values available for one release, so teams could ship unrelated work in the meantime.

## Notes

The codemod handled most of the work, but the review list it produced was where the real decisions were. Several of the "wrong" colours turned out to be deliberate, and became new tokens instead.
