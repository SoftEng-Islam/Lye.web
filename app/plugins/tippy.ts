import type { Directive } from 'vue'

interface TippyInstance {
	setContent: (content: unknown) => void
	destroy: () => void
}

interface TippyBindingValue {
	content?: string
	[key: string]: unknown
}

const vTippy: Directive<HTMLElement, TippyBindingValue | string | undefined> = {
	mounted(el, binding) {
		const value = binding.value
		const content = typeof value === 'string' ? value : value?.content
		const options = typeof value === 'object' && value !== null ? { ...value } : {}
		delete options.content

		// tippy.js requires a DOM; load it lazily so SSR stays safe.
		import('tippy.js').then(({ default: tippy }) => {
			const instance = tippy(el, {
				content,
				allowHTML: true,
				placement: 'auto-end',
				...options,
			})
			;(el as any)._tippy = instance as TippyInstance
		})
	},
	updated(el, binding) {
		const instance = (el as any)._tippy as TippyInstance | undefined
		if (!instance) return
		const value = binding.value
		const content = typeof value === 'string' ? value : value?.content
		instance.setContent(content ?? '')
	},
	unmounted(el) {
		;(el as any)._tippy?.destroy()
		;(el as any)._tippy = undefined
	},
}

export default defineNuxtPlugin((nuxtApp) => {
	nuxtApp.vueApp.directive('tippy', vTippy)
})
