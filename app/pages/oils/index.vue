<script setup lang="ts">
import { computed, ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useOilStore } from '~/stores/calculator'
import type { Oil } from '~/stores/calculator'
import { oilSlug } from '~/utils/slug'

useSeoMeta({
	title: 'Oils Database',
	ogTitle: 'Oils & Butters Database - Lye.web',
	description:
		'Browse our database of 149 soap making oils and butters. Search, filter and sort by SAP values, soap properties, iodine and fatty acid profiles.',
	ogDescription:
		'Searchable database of oils and butters for soap making with SAP values, soap properties and fatty acid profiles.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})

const store = useOilStore()
const { Oils } = storeToRefs(store)

const search = ref('')
const sortKey = ref<keyof Oil>('Name')
const sortAsc = ref(true)

interface RangeFilter {
	min: number | '' | null
	max: number | '' | null
}

const emptyRange = (): RangeFilter => ({ min: null, max: null })

// v-model.number yields '' for empty inputs; treat it as "no bound".
function bound(value: number | '' | null | undefined): number | null {
	return value === '' || value === null || value === undefined ? null : Number(value)
}

type SoapMetric = 'Hardness' | 'Cleansing' | 'Condition' | 'Bubbly' | 'Creamy' | 'Iodine' | 'INS'

const FILTER_METRICS: { key: SoapMetric; label: string; hint: string }[] = [
	{ key: 'Hardness', label: 'Hardness', hint: 'Bar firmness' },
	{ key: 'Cleansing', label: 'Cleansing', hint: 'Cleansing power' },
	{ key: 'Condition', label: 'Conditioning', hint: 'Skin conditioning' },
	{ key: 'Bubbly', label: 'Bubbly', hint: 'Bubble production' },
	{ key: 'Creamy', label: 'Creamy', hint: 'Creamy lather' },
	{ key: 'Iodine', label: 'Iodine', hint: 'Unsaturation / DOS risk' },
	{ key: 'INS', label: 'INS', hint: 'Iodine & SAP value' },
]

const ranges = ref<Record<SoapMetric, RangeFilter>>({
	Hardness: emptyRange(),
	Cleansing: emptyRange(),
	Condition: emptyRange(),
	Bubbly: emptyRange(),
	Creamy: emptyRange(),
	Iodine: emptyRange(),
	INS: emptyRange(),
})

const SORT_OPTIONS: { key: keyof Oil; label: string }[] = [
	{ key: 'Name', label: 'Name (A-Z)' },
	{ key: 'NaOH', label: 'NaOH SAP value' },
	{ key: 'KOH', label: 'KOH SAP value' },
	{ key: 'Hardness', label: 'Hardness' },
	{ key: 'Cleansing', label: 'Cleansing' },
	{ key: 'Condition', label: 'Conditioning' },
	{ key: 'Bubbly', label: 'Bubbly' },
	{ key: 'Creamy', label: 'Creamy' },
	{ key: 'Iodine', label: 'Iodine value' },
	{ key: 'INS', label: 'INS value' },
]

const hasActiveFilters = computed(() => {
	if (search.value.trim()) return true
	return FILTER_METRICS.some(({ key }) => {
		const r = ranges.value[key]
		return bound(r.min) !== null || bound(r.max) !== null
	})
})

const filteredOils = computed(() => {
	const term = search.value.trim().toLowerCase()

	const list = Oils.value.filter((oil) => {
		if (term && !oil.Name.toLowerCase().includes(term)) return false
		for (const { key } of FILTER_METRICS) {
			const r = ranges.value[key]
			const min = bound(r.min)
			const max = bound(r.max)
			if (min === null && max === null) continue
			const v = oil[key]
			if (min !== null && v < min) return false
			if (max !== null && v > max) return false
		}
		return true
	})

	const key = sortKey.value
	const dir = sortAsc.value ? 1 : -1
	return [...list].sort((a, b) => {
		const av = a[key]
		const bv = b[key]
		if (typeof av === 'string' && typeof bv === 'string') {
			return av.localeCompare(bv) * dir
		}
		return ((av as number) - (bv as number)) * dir
	})
})

function resetFilters(): void {
	search.value = ''
	sortKey.value = 'Name'
	sortAsc.value = true
	for (const { key } of FILTER_METRICS) {
		ranges.value[key] = emptyRange()
	}
}
</script>

<template>
	<div class="container mx-auto px-4 py-8 max-w-7xl">
		<header class="mb-8">
			<h1 class="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
				Oils &amp; Butters Database
			</h1>
			<p class="mt-2 text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl">
				Every oil and butter in the calculator, with SAP values, soap properties, iodine and fatty acid
				profiles. Search, filter and sort to find the perfect ingredient for your recipe.
			</p>
		</header>

		<!-- Toolbar -->
		<div
			class="mb-6 rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 p-4 md:p-5 space-y-4"
		>
			<div class="flex flex-col md:flex-row gap-3">
				<!-- Search -->
				<div class="relative flex-1">
					<svg
						class="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						/>
					</svg>
					<input
						v-model="search"
						type="search"
						placeholder="Search oils by name..."
						aria-label="Search oils by name"
						class="w-full h-11 pl-11 pr-4 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm font-medium text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 focus:outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition"
					/>
				</div>

				<!-- Sort -->
				<div class="flex gap-2">
					<label class="sr-only" for="oil-sort">Sort oils by</label>
					<select
						id="oil-sort"
						v-model="sortKey"
						class="h-11 px-3 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm font-medium text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-primary/60 transition"
					>
						<option v-for="opt in SORT_OPTIONS" :key="String(opt.key)" :value="opt.key">
							{{ opt.label }}
						</option>
					</select>
					<button
						type="button"
						:aria-label="sortAsc ? 'Sort descending' : 'Sort ascending'"
						class="h-11 w-11 rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:border-primary/50 transition"
						@click="sortAsc = !sortAsc"
					>
						<svg
							class="w-4 h-4 transition-transform"
							:class="{ 'rotate-180': !sortAsc }"
							fill="none"
							viewBox="0 0 24 24"
							stroke="currentColor"
							aria-hidden="true"
						>
							<path
								stroke-linecap="round"
								stroke-linejoin="round"
								stroke-width="2"
								d="M5 15l7-7 7 7"
							/>
						</svg>
					</button>
					<button
						v-if="hasActiveFilters"
						type="button"
						class="h-11 px-4 rounded-xl text-sm font-bold text-zinc-500 dark:text-zinc-400 hover:text-primary transition"
						@click="resetFilters"
					>
						Reset
					</button>
				</div>
			</div>

			<!-- Property range filters -->
			<fieldset>
				<legend class="text-[11px] font-black uppercase tracking-widest text-zinc-500 dark:text-zinc-400 mb-2">
					Filter by soap property (min / max)
				</legend>
				<div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
					<div v-for="metric in FILTER_METRICS" :key="String(metric.key)" class="space-y-1">
						<span class="text-[11px] font-bold text-zinc-500 dark:text-zinc-400" :title="metric.hint">
							{{ metric.label }}
						</span>
						<div class="flex gap-1">
							<input
								v-model.number="ranges[metric.key].min"
								type="number"
								:min="0"
								:max="100"
								:placeholder="'min'"
								:aria-label="`${metric.label} minimum`"
								class="w-full h-9 px-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-medium text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 focus:outline-none focus:border-primary/60 transition"
							/>
							<input
								v-model.number="ranges[metric.key].max"
								type="number"
								:min="0"
								:max="100"
								:placeholder="'max'"
								:aria-label="`${metric.label} maximum`"
								class="w-full h-9 px-2 rounded-lg bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs font-medium text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-400 focus:outline-none focus:border-primary/60 transition"
							/>
						</div>
					</div>
				</div>
			</fieldset>
		</div>

		<!-- Results count -->
		<p class="mb-4 text-xs font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400" aria-live="polite">
			{{ filteredOils.length }} of {{ Oils.length }} oils
		</p>

		<!-- Oil cards -->
		<div
			v-if="filteredOils.length"
			class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
		>
			<NuxtLink
				v-for="oil in filteredOils"
				:key="oil.Name"
				:to="`/oils/${oilSlug(oil.Name)}`"
				class="group rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 p-4 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
			>
				<div class="flex items-start justify-between gap-2">
					<h2 class="text-sm font-black text-zinc-800 dark:text-zinc-100 group-hover:text-primary transition-colors line-clamp-2">
						{{ oil.Name }}
					</h2>
					<svg
						class="w-4 h-4 shrink-0 text-zinc-300 dark:text-zinc-600 group-hover:text-primary transition-colors"
						fill="none"
						viewBox="0 0 24 24"
						stroke="currentColor"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M9 5l7 7-7 7"
						/>
					</svg>
				</div>

				<div class="mt-3 flex items-center gap-4 text-[11px] font-bold text-zinc-500 dark:text-zinc-400">
					<span>NaOH <span class="text-zinc-600 dark:text-zinc-300">{{ oil.NaOH }}</span></span>
					<span>KOH <span class="text-zinc-600 dark:text-zinc-300">{{ oil.KOH }}</span></span>
					<span>Iodine <span class="text-zinc-600 dark:text-zinc-300">{{ oil.Iodine }}</span></span>
				</div>

				<!-- Property bars -->
				<div class="mt-3 grid grid-cols-5 gap-1">
					<div v-for="p in ['Hardness', 'Cleansing', 'Condition', 'Bubbly', 'Creamy'] as const" :key="p">
						<div class="h-1 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
							<div
								class="h-full rounded-full bg-primary/60"
								:style="{ width: `${oil[p]}%` }"
							/>
						</div>
						<span class="mt-1 block text-[9px] font-black uppercase tracking-tighter text-zinc-500 dark:text-zinc-400 text-center">
							{{ p === 'Condition' ? 'Cond' : p.slice(0, 4) }}
						</span>
					</div>
				</div>
			</NuxtLink>
		</div>

		<!-- Empty state -->
		<div
			v-else
			class="rounded-2xl border border-dashed border-black/10 dark:border-white/10 p-12 text-center"
		>
			<p class="text-sm font-bold text-zinc-500 dark:text-zinc-400">No oils match your filters.</p>
			<button
				type="button"
				class="mt-3 text-sm font-black text-primary hover:underline"
				@click="resetFilters"
			>
				Clear all filters
			</button>
		</div>
	</div>
</template>
