<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useOilStore } from '~/stores/calculator'
import { convert } from '~/utils/convert'

definePageMeta({ layout: 'print' })

useSeoMeta({
	title: 'Soap Recipe',
	robots: 'noindex, nofollow',
})

const store = useOilStore()
const { AddedOils, RecipeTotal, headerOptions, soapProperties } = storeToRefs(store)

// Only oils that actually contribute weight to the recipe
const ingredients = computed(() => AddedOils.value.filter(oil => (oil.weight ?? 0) > 0))

const hasRecipe = computed(
	() => ingredients.value.length > 0 && RecipeTotal.value.weightOils > 0,
)

const generatedDate = new Date().toLocaleDateString(undefined, {
	year: 'numeric',
	month: 'long',
	day: 'numeric',
})

const lyeLabel = computed(() => {
	const labels: Record<string, string> = {
		NaOH: 'Sodium Hydroxide (NaOH)',
		KOH: 'Potassium Hydroxide (KOH)',
		KOH70: 'Potassium Hydroxide 70% (KOH 70%)',
	}
	return labels[headerOptions.value.typeOfLye] ?? headerOptions.value.typeOfLye
})

const waterMethod = computed(() => {
	const w = headerOptions.value.water
	if (w.selected === 0) return `Water as % of oils (${w.waterAsOfOils}%)`
	if (w.selected === 1) return `Lye concentration (${w.lyeConcentration}%)`
	return `Water : Lye ratio (${w.WaterToLyeRatio.water} : ${w.WaterToLyeRatio.lye})`
})

// Primary unit is grams (what the calculator stores); secondary shows lb/oz
const qty = (grams: number): string => {
	const c = convert(grams, 'g')
	return `${Math.round(grams)} g (${c.lb.toFixed(2)} lb / ${c.oz.toFixed(1)} oz)`
}

const oilPercent = (weight: number): string =>
	RecipeTotal.value.weightOils > 0
		? `${((weight / RecipeTotal.value.weightOils) * 100).toFixed(1)}%`
		: '—'

const soapRows = computed(() => [
	{ label: 'Hardness', value: soapProperties.value.Hardness },
	{ label: 'Cleansing', value: soapProperties.value.Cleansing },
	{ label: 'Conditioning', value: soapProperties.value.Conditioning },
	{ label: 'Bubbly', value: soapProperties.value.Bubbly },
	{ label: 'Creamy', value: soapProperties.value.Creamy },
	{ label: 'Iodine', value: soapProperties.value.Iodine },
	{ label: 'INS', value: soapProperties.value.INS },
])

const fattyAcidRows = computed(() => [
	{ label: 'Lauric', value: soapProperties.value.Lauric },
	{ label: 'Myristic', value: soapProperties.value.Myristic },
	{ label: 'Palmitic', value: soapProperties.value.Palmitic },
	{ label: 'Stearic', value: soapProperties.value.Stearic },
	{ label: 'Ricinoleic', value: soapProperties.value.Ricinoleic },
	{ label: 'Oleic', value: soapProperties.value.Oleic },
	{ label: 'Linoleic', value: soapProperties.value.Linoleic },
	{ label: 'Linolenic', value: soapProperties.value.Linolenic },
	{ label: 'Saturated', value: soapProperties.value.Saturated },
])

const printRecipe = () => window.print()

const lyeRows = computed(() => {
	const rows = [
		{ label: 'Lye type', value: lyeLabel.value },
		{ label: 'Lye required', value: qty(RecipeTotal.value.weightLye) },
		{ label: 'Lye purity', value: `${headerOptions.value.lyePurity}%` },
		{ label: 'Water required', value: qty(RecipeTotal.value.weightWater) },
		{ label: 'Water method', value: waterMethod.value },
		{ label: 'Superfat', value: `${headerOptions.value.superFat}%` },
	]
	if (RecipeTotal.value.FragranceWeight > 0) {
		rows.push({
			label: 'Fragrance',
			value: `${qty(RecipeTotal.value.FragranceWeight)} (${headerOptions.value.fragrance.value} g/kg)`,
		})
	}
	return rows
})
</script>

<template>
	<div class="recipe-print min-h-screen py-8 px-4">
		<!-- Screen-only actions -->
		<div class="no-print mx-auto mb-6 flex max-w-3xl items-center justify-between gap-4">
			<NuxtLink
				to="/calculator"
				class="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-zinc-700 shadow-sm ring-1 ring-zinc-200 transition hover:bg-zinc-50 hover:text-zinc-900"
			>
				<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
				</svg>
				Back to Calculator
			</NuxtLink>
			<button
				type="button"
				@click="printRecipe"
				class="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-zinc-700"
			>
				<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4H7v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
					/>
				</svg>
				Print Recipe
			</button>
		</div>

		<!-- Printable sheet -->
		<article class="recipe-sheet mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-xl ring-1 ring-zinc-200 sm:p-12">
			<template v-if="hasRecipe">
				<!-- Header -->
				<header class="mb-8 border-b-2 border-zinc-900 pb-6 text-center">
					<p class="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500">Lye.web</p>
					<h1 class="mt-1 text-3xl font-black tracking-tight text-zinc-900">Soap Recipe</h1>
					<p class="mt-2 text-sm font-medium text-zinc-500">Generated on {{ generatedDate }}</p>
					<div class="mt-3 flex flex-wrap items-center justify-center gap-2">
						<span class="rounded-full bg-zinc-900 px-3 py-1 text-xs font-bold text-white">{{ lyeLabel }}</span>
						<span class="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-700 ring-1 ring-zinc-200"
							>{{ headerOptions.superFat }}% superfat</span
						>
					</div>
				</header>

				<!-- Ingredients -->
				<section class="recipe-section mb-8">
					<h2 class="mb-3 text-sm font-black uppercase tracking-widest text-zinc-500">Oils &amp; Ingredients</h2>
					<table class="w-full border-collapse text-sm">
						<thead>
							<tr class="border-b-2 border-zinc-900 text-left">
								<th class="py-2 pr-4 font-black">Oil</th>
								<th class="py-2 pr-4 text-right font-black">Weight</th>
								<th class="py-2 text-right font-black">% of oils</th>
							</tr>
						</thead>
						<tbody>
							<tr
								v-for="oil in ingredients"
								:key="oil.Name"
								class="border-b border-zinc-200"
							>
								<td class="py-2.5 pr-4 font-bold text-zinc-900">{{ oil.Name }}</td>
								<td class="py-2.5 pr-4 text-right font-medium text-zinc-700">
									{{ qty(oil.weight ?? 0) }}
								</td>
								<td class="py-2.5 text-right font-medium text-zinc-500">
									{{ oilPercent(oil.weight ?? 0) }}
								</td>
							</tr>
							<tr class="border-t-2 border-zinc-900 font-black text-zinc-900">
								<td class="py-2.5 pr-4">Total oils</td>
								<td class="py-2.5 pr-4 text-right">{{ qty(RecipeTotal.weightOils) }}</td>
								<td class="py-2.5 text-right">100%</td>
							</tr>
						</tbody>
					</table>
				</section>

				<!-- Lye & water -->
				<section class="recipe-section mb-8">
					<h2 class="mb-3 text-sm font-black uppercase tracking-widest text-zinc-500">Lye &amp; Water</h2>
					<table class="w-full border-collapse text-sm">
						<tbody>
							<tr v-for="row in lyeRows" :key="row.label" class="border-b border-zinc-200">
								<td class="w-2/5 py-2.5 pr-4 font-bold text-zinc-500">{{ row.label }}</td>
								<td class="py-2.5 font-medium text-zinc-900">{{ row.value }}</td>
							</tr>
						</tbody>
					</table>
				</section>

				<!-- Soap properties -->
				<section class="recipe-section mb-8">
					<h2 class="mb-3 text-sm font-black uppercase tracking-widest text-zinc-500">Soap Properties</h2>
					<table class="w-full border-collapse text-sm">
						<thead>
							<tr class="border-b border-zinc-300 text-left">
								<th class="py-1.5 pr-4 font-black">Property</th>
								<th class="py-1.5 text-right font-black">Value</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="row in soapRows" :key="row.label" class="border-b border-zinc-100">
								<td class="py-2 pr-4 font-bold text-zinc-600">{{ row.label }}</td>
								<td class="py-2 text-right font-medium text-zinc-900">{{ row.value }}</td>
							</tr>
						</tbody>
					</table>
				</section>

				<!-- Fatty acids -->
				<section class="recipe-section">
					<h2 class="mb-3 text-sm font-black uppercase tracking-widest text-zinc-500">Fatty Acid Profile</h2>
					<table class="w-full border-collapse text-sm">
						<thead>
							<tr class="border-b border-zinc-300 text-left">
								<th class="py-1.5 pr-4 font-black">Fatty acid</th>
								<th class="py-1.5 text-right font-black">%</th>
							</tr>
						</thead>
						<tbody>
							<tr v-for="row in fattyAcidRows" :key="row.label" class="border-b border-zinc-100">
								<td class="py-2 pr-4 font-bold text-zinc-600">{{ row.label }}</td>
								<td class="py-2 text-right font-medium text-zinc-900">{{ row.value }}</td>
							</tr>
						</tbody>
					</table>
				</section>

				<!-- Footer note -->
				<footer class="mt-10 border-t border-zinc-200 pt-4 text-center text-xs leading-relaxed text-zinc-500">
					<p>
						Always follow safe lye handling practices: wear goggles and gloves, work in a ventilated area, and
						add lye to water slowly — never the reverse. Calculations are estimates; verify before use.
					</p>
					<p class="mt-2 font-bold">Generated with Lye.web</p>
				</footer>
			</template>

			<!-- Empty / invalid state -->
			<div v-else class="py-16 text-center">
				<svg class="mx-auto h-12 w-12 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.675.337a6 6 0 01-3.86.517l-2.387-.477a2 2 0 00-1.022.547l-.513.513a2 2 0 01-2.828 0L2 15.414a2 2 0 010-2.828l.513-.513a2 2 0 00.547-1.022l.477-2.387a6 6 0 00-.517-3.86l-.337-.675a6 6 0 00-.517-3.86l.477-2.387a2 2 0 00-.547-1.022l-.513-.513a2 2 0 010-2.828L5.414 2a2 2 0 012.828 0l.513.513a2 2 0 001.022.547l2.387.477a6 6 0 003.86-.517l.675-.337a6 6 0 003.86-.517l2.387.477a2 2 0 001.022.547l.513.513a2 2 0 012.828 0L22 8.586a2 2 0 010 2.828l-.513.513a2 2 0 00-.547 1.022l-.477 2.387a6 6 0 00.517 3.86l.337.675a6 6 0 00.517 3.86l-.477 2.387a2 2 0 00.547 1.022l.513.513a2 2 0 010 2.828L18.586 22a2 2 0 01-2.828 0l-.513-.513z"
					/>
				</svg>
				<h1 class="mt-4 text-xl font-black text-zinc-900">No recipe to print</h1>
				<p class="mx-auto mt-2 max-w-sm text-sm font-medium text-zinc-500">
					There is no calculated recipe to display. Build a recipe in the calculator first — your oils, lye, and
					water settings will appear here.
				</p>
				<NuxtLink
					to="/calculator"
					class="no-print mt-6 inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-zinc-700"
				>
					Back to Calculator
				</NuxtLink>
			</div>
		</article>
	</div>
</template>

<style scoped>
.recipe-print {
	font-family: inherit;
}

/* Keep each logical block intact when paginating */
.recipe-section {
	page-break-inside: avoid;
}

tr {
	page-break-inside: avoid;
}

@media print {
	@page {
		size: A4;
		margin: 15mm;
	}

	.recipe-print {
		background: #fff !important;
		padding: 0 !important;
		min-height: auto;
	}

	.no-print {
		display: none !important;
	}

	.recipe-sheet {
		max-width: 100% !important;
		margin: 0 !important;
		padding: 0 !important;
		border-radius: 0 !important;
		box-shadow: none !important;
		ring: none !important;
	}

	.recipe-section {
		break-inside: avoid-page;
		margin-bottom: 1.5rem;
	}

	thead {
		display: table-header-group;
	}

	tfoot {
		display: table-footer-group;
	}

	h2 {
		break-after: avoid;
	}
}
</style>
