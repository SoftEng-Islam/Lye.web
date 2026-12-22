// https://nuxt.com/docs/api/configuration/nuxt-config

import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { z } from 'zod'

export default defineNuxtConfig({
	/* ------------------------------------------------------------------ */
	/* Core                                                               */
	/* ------------------------------------------------------------------ */
	compatibilityDate: '2025-07-15',
	devtools: { enabled: true },

	runtimeConfig: {
		public: {
			siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
		},
	},

	modules: [
		'@nuxtjs/color-mode',
		'@nuxtjs/seo',
		'@nuxt/content',

		// Everything else, alphabetical
		'@nuxt/eslint',
		'@nuxt/fonts',
		'@nuxt/hints',
		'@nuxt/icon',
		'@nuxt/image',
		'@nuxt/ui',
		'@pinia/nuxt',
		'@vueuse/nuxt',
		'shadcn-nuxt',
	],

	alias: {
		'@lib': fileURLToPath(new URL('./app/lib', import.meta.url)),
	},
	css: ['~/assets/css/main.css', 'animate.css', 'tippy.js/dist/tippy.css'],

	colorMode: {
		preference: 'dark',
		fallback: 'dark',
		classSuffix: '',
	},

	app: {
		baseURL: process.env.NUXT_APP_BASE_URL || '/',
		head: {
			script: [
				{
					// Apply persisted accent theme before first paint to avoid a
					// flash of the default accent, and migrate the legacy
					// lye-store.darkMode flag into nuxt-color-mode storage.
					innerHTML: `(function () {
						try {
							const s = JSON.parse(localStorage.getItem('lye-store') || '{}');
							const h = document.documentElement;
							if (s.darkMode !== undefined && !localStorage.getItem('nuxt-color-mode')) {
								localStorage.setItem('nuxt-color-mode', s.darkMode ? 'dark' : 'light');
							}
							const isD = s.darkMode !== false;
							const themes = {
								1: { p: '#3f3f46', pf: '#ffffff', g: '#d8d4cb' },
								2: { p: '#6d28d9', pf: '#ffffff', g: '#c4b5fd' },
								3: { p: '#be185d', pf: '#ffffff', g: '#f9a8d4' },
								4: { p: '#1d4ed8', pf: '#ffffff', g: '#93c5fd' },
								5: { p: '#15803d', pf: '#ffffff', g: '#86efac' },
								6: { p: '#a16207', pf: '#ffffff', g: '#fde047' }
							};
							const dark = {
								1: { p: '#a1a1aa', pf: '#171815' },
								2: { p: '#a78bfa', pf: '#171815' },
								3: { p: '#f472b6', pf: '#171815' },
								4: { p: '#60a5fa', pf: '#171815' },
								5: { p: '#4ade80', pf: '#171815' },
								6: { p: '#facc15', pf: '#171815' }
							};
							const t = themes[s.themeColor || 1] || themes[1];
							const d = dark[s.themeColor || 1] || dark[1];
							const accent = isD ? d.p : t.p;
							const fg = isD ? d.pf : t.pf;
							h.style.setProperty('--primary', accent);
							h.style.setProperty('--primary-foreground', fg);
							h.style.setProperty('--ring', accent);
							h.style.setProperty('--sidebar-primary', accent);
							h.style.setProperty('--sidebar-primary-foreground', fg);
							h.style.setProperty('--sidebar-ring', accent);
							h.style.setProperty('--chart-1', accent);
							h.style.setProperty('--glow', t.g);
						} catch (e) { }
					})();`,
				},
			],
		},
	},

	/* ------------------------------------------------------------------ */
	/* Components                                                         */
	/* ------------------------------------------------------------------ */
	components: {
		dirs: [
			// Only auto-scan non-ui component directories.
			// shadcn-nuxt handles app/components/ui via its own registration.
			{ path: '~/components/layout', prefix: '' },
			'~/components',
		],
	},

	shadcn: {
		// Prefix for all imported components (default: "Ui")
		prefix: '',
		// Directory the components live in (respects Nuxt aliases)
		// https://nuxt.com/docs/api/nuxt-config#alias
		componentDir: '@/components/ui',
	},

	/* ------------------------------------------------------------------ */
	/* UI and fonts                                                      */
	/* ------------------------------------------------------------------ */
	icon: {
		serverBundle: false,
	},

	// Fonts come from npm packages, so the module doesn't reach out to the internet
	fonts: {
		defaults: {
			weights: [400],
			styles: ['normal', 'italic'],
			subsets: [
				'cyrillic-ext',
				'cyrillic',
				'greek-ext',
				'greek',
				'vietnamese',
				'latin-ext',
				'latin',
			],
		},
		processCSSVariables: true,
		families: [
			{
				name: 'DM Sans',
				provider: 'google',
				global: true,
				weights: [400, 500, 700],
			},
			{
				name: 'Space Grotesk',
				provider: 'google',
				global: true,
				weights: [500, 600, 700],
			},
			{
				name: 'JetBrains Mono',
				provider: 'google',
				global: true,
				weights: [400, 500, 700],
			},
		],
	},

	/* ------------------------------------------------------------------ */
	/* SEO                                                                */
	/* ------------------------------------------------------------------ */
	site: {
		url: process.env.NUXT_PUBLIC_SITE_URL || 'https://softeng-islam.github.io/Lye.web/',
		name: 'Lye.web',
		description:
			'Lye.web is a modern, responsive lye calculator for soap makers. Plan recipes, calculate lye amounts, and analyze soap properties with precision and ease.',
		defaultLocale: 'en',
		trailingSlash: false,
	},

	ogImage: {
		zeroRuntime: true, // Disables dynamic server-side image generation
	},

	/* ------------------------------------------------------------------ */
	/* Routing and rendering                                              */
	/* ------------------------------------------------------------------ */
	routeRules: {
		'/': { prerender: true },
		'/api/**': { cors: true },
	},

	/* ------------------------------------------------------------------ */
	/* Build and tooling                                                  */
	/* ------------------------------------------------------------------ */
	vite: {
		plugins: [tailwindcss()],
		optimizeDeps: {
			include: ['@unhead/schema-org/vue'],
		},
	},

	eslint: {
		config: {
			stylistic: false,
		},
	},

	hooks: {
		// @nuxt/vite-builder still emits the deprecated `css.devSourcemap`.
		// Translate it to `dev.sourcemap.css` before Vite resolves the config.
		'vite:extendConfig': (config) => {
			const css = config.css as { devSourcemap?: boolean } | undefined
			if (!css || css.devSourcemap === undefined) return
			const devSourcemap = css.devSourcemap
			delete css.devSourcemap
			const mutable = config as {
				dev?: { sourcemap?: boolean | { js?: boolean; css?: boolean } }
			}
			const dev = (mutable.dev ??= {})
			dev.sourcemap =
				dev.sourcemap === true
					? { js: true, css: devSourcemap }
					: typeof dev.sourcemap === 'object' && dev.sourcemap !== null
						? { ...dev.sourcemap, css: devSourcemap }
						: { css: devSourcemap }
		},
	},

	/* ------------------------------------------------------------------ */
	appConfig: {
		theme: z.object({
			primaryColor: z.string().default('#ababab'),
			mode: z.enum(['light', 'dark']).default('light'),
		}),
	},
})
