<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useOilStore } from '~/stores/calculator'

const store = useOilStore()
const { AddedOils, RecipeTotal } = storeToRefs(store)

const submitted = ref(false)

const issues = computed(() => {
	const list: string[] = []
	if (!AddedOils.value.length) {
		list.push('Add at least one oil to your recipe')
	} else {
		const missing = AddedOils.value.filter(oil => !(oil.weight && oil.weight > 0)).length
		if (missing) list.push(`${missing} oil${missing > 1 ? 's have' : ' has'} no weight set`)
	}
	if (!(RecipeTotal.value.weightOils > 0)) list.push('Total oil weight is zero')
	if (!(RecipeTotal.value.weightLye > 0)) list.push('Lye quantity is zero — check lye type and oil weights')
	if (!(RecipeTotal.value.weightWater > 0)) list.push('Water quantity is zero — check water settings')
	return list
})

const submit = () => {
	submitted.value = true
	if (issues.value.length) return
	// Refresh totals through the existing store logic before navigating
	store.calcLye()
	navigateTo('/calculator/print')
}
</script>

<template>
	<section class="w-full pb-4">
		<div
			class="mx-auto flex max-w-2xl flex-col items-center gap-4 rounded-3xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-6 py-8 text-center shadow-xl backdrop-blur"
		>
			<div>
				<h2 class="text-lg font-black text-zinc-900 dark:text-white">Ready to print?</h2>
				<p class="mt-1 text-sm font-medium text-zinc-500 dark:text-zinc-400">
					Submit your recipe to review it on a clean, print-friendly page.
				</p>
			</div>

			<div
				v-if="submitted && issues.length"
				role="alert"
				class="w-full rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-left"
			>
				<p class="text-xs font-black uppercase tracking-widest text-red-600 dark:text-red-400">
					Cannot submit yet
				</p>
				<ul class="mt-1 list-inside list-disc text-sm font-medium text-red-700 dark:text-red-300">
					<li v-for="issue in issues" :key="issue">{{ issue }}</li>
				</ul>
			</div>

			<button
				type="button"
				@click="submit"
				class="inline-flex items-center gap-2 rounded-2xl bg-primary px-8 py-3.5 text-sm font-black uppercase tracking-widest text-primary-foreground shadow-lg transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
			>
				<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
					/>
				</svg>
				Submit &amp; Print
			</button>
		</div>
	</section>
</template>
