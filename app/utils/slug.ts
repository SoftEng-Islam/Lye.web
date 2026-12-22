// URL slug helpers for oil and guide routes.
export function slugify(value: string): string {
	return value
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '')
}

export function oilSlug(name: string): string {
	return slugify(name)
}
