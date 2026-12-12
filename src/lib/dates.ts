const monthYear = new Intl.DateTimeFormat("en-GB", {
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

/** "2025-12" → "Dec 2025" */
export function formatMonth(value: string): string {
	return monthYear.format(new Date(`${value}-01T00:00:00Z`));
}
