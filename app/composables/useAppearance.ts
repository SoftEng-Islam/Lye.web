import { useStorage } from '@vueuse/core'

/**
 * Shared appearance settings.
 * - Dark mode is handled by @nuxtjs/color-mode (`useColorMode`).
 * - The accent theme id is persisted in the legacy `lye-store` key and its
 *   hex values are written to the shadcn brand tokens on <html>.
 */

export interface LyeStoreState {
	darkMode: boolean
	themeColor: number
}

const state = useStorage<LyeStoreState>(
	'lye-store',
	{ darkMode: true, themeColor: 1 },
	undefined,
	{ mergeDefaults: true },
)

export type ThemeColorName = 'gra' | 'pur' | 'pin' | 'blu' | 'gre' | 'yel'

export interface AccentTheme {
	id: number
	name: ThemeColorName
	label: string
	light: { primary: string; foreground: string; glow: string }
	dark: { primary: string; foreground: string }
}

export const accentThemes: AccentTheme[] = [
	{
		id: 1,
		name: 'gra',
		label: 'Gray',
		light: { primary: '#3f3f46', foreground: '#ffffff', glow: '#d8d4cb' },
		dark: { primary: '#a1a1aa', foreground: '#171815' },
	},
	{
		id: 2,
		name: 'pur',
		label: 'Purple',
		light: { primary: '#6d28d9', foreground: '#ffffff', glow: '#c4b5fd' },
		dark: { primary: '#a78bfa', foreground: '#171815' },
	},
	{
		id: 3,
		name: 'pin',
		label: 'Pink',
		light: { primary: '#be185d', foreground: '#ffffff', glow: '#f9a8d4' },
		dark: { primary: '#f472b6', foreground: '#171815' },
	},
	{
		id: 4,
		name: 'blu',
		label: 'Blue',
		light: { primary: '#1d4ed8', foreground: '#ffffff', glow: '#93c5fd' },
		dark: { primary: '#60a5fa', foreground: '#171815' },
	},
	{
		id: 5,
		name: 'gre',
		label: 'Green',
		light: { primary: '#15803d', foreground: '#ffffff', glow: '#86efac' },
		dark: { primary: '#4ade80', foreground: '#171815' },
	},
	{
		id: 6,
		name: 'yel',
		label: 'Yellow',
		light: { primary: '#a16207', foreground: '#ffffff', glow: '#fde047' },
		dark: { primary: '#facc15', foreground: '#171815' },
	},
]

export function accentThemeById(id: number): AccentTheme {
	return accentThemes.find((t) => t.id === id) ?? accentThemes[0]!
}

const ACCENT_VARS = [
	'--primary',
	'--primary-foreground',
	'--ring',
	'--sidebar-primary',
	'--sidebar-primary-foreground',
	'--sidebar-ring',
	'--chart-1',
	'--glow',
] as const

/** Writes the accent theme hexes to the shadcn brand tokens on <html>. */
export function applyAccent(themeId: number, isDark: boolean) {
	if (!import.meta.client) return
	const root = document.documentElement
	const theme = accentThemeById(themeId)
	const accent = isDark ? theme.dark.primary : theme.light.primary
	const foreground = isDark ? theme.dark.foreground : theme.light.foreground

	root.style.setProperty('--primary', accent)
	root.style.setProperty('--primary-foreground', foreground)
	root.style.setProperty('--ring', accent)
	root.style.setProperty('--sidebar-primary', accent)
	root.style.setProperty('--sidebar-primary-foreground', foreground)
	root.style.setProperty('--sidebar-ring', accent)
	root.style.setProperty('--chart-1', accent)
	root.style.setProperty('--glow', theme.light.glow)
}

export function useAppearance() {
	const colorMode = useColorMode()
	const preferredDark = usePreferredDark()

	const isDark = computed(
		() => colorMode.value === 'dark' || (colorMode.value === 'system' && preferredDark.value),
	)

	function apply() {
		applyAccent(state.value.themeColor, isDark.value)
	}

	return { state, colorMode, isDark, apply, accentThemes, accentThemeById, applyAccent, ACCENT_VARS }
}
