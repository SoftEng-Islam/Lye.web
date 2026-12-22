<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useOilStore } from '~/stores/calculator'
import { oilSlug } from '~/utils/slug'

const route = useRoute()
const store = useOilStore()
const { Oils } = storeToRefs(store)

const oil = computed(() => {
	const slug = String(route.params.slug)
	return Oils.value.find((o) => oilSlug(o.Name) === slug)
})

if (!oil.value) {
	throw createError({ statusCode: 404, statusMessage: 'Oil not found', fatal: true })
}

const current = computed(() => oil.value!)

useSeoMeta({
	title: `${current.value.Name} - Oil Properties & SAP Values`,
	ogTitle: `${current.value.Name} - Lye.web Oils Database`,
	description: `${current.value.Name}: NaOH SAP ${current.value.NaOH}, KOH SAP ${current.value.KOH}, hardness ${current.value.Hardness}, cleansing ${current.value.Cleansing}, conditioning ${current.value.Condition}, bubbly ${current.value.Bubbly}, creamy ${current.value.Creamy}, iodine ${current.value.Iodine}, INS ${current.value.INS}. Full fatty acid profile.`,
	ogDescription: `Soap making properties and SAP values for ${current.value.Name}.`,
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})

const SAP_ROWS = computed(() => [
	{ label: 'NaOH SAP value', value: current.value.NaOH, unit: 'g lye / g oil', note: 'Sodium hydroxide (bar soap)' },
	{ label: 'KOH SAP value', value: current.value.KOH, unit: 'g lye / g oil', note: 'Potassium hydroxide (liquid soap)' },
	{ label: 'NaOH per 100 g oil', value: +(current.value.NaOH * 100).toFixed(2), unit: 'g', note: '' },
	{ label: 'KOH per 100 g oil', value: +(current.value.KOH * 100).toFixed(2), unit: 'g', note: '' },
])

const PROPERTY_ROWS = computed(() => [
	{
		key: 'Hardness',
		label: 'Hardness',
		value: current.value.Hardness,
		desc: 'How physically solid the bar will be. High values = a long-lasting, firm bar.',
	},
	{
		key: 'Cleansing',
		label: 'Cleansing',
		value: current.value.Cleansing,
		desc: 'How effectively the soap strips oils. Too high feels harsh or drying.',
	},
	{
		key: 'Condition',
		label: 'Conditioning',
		value: current.value.Condition,
		desc: 'How moisturizing or skin-friendly the soap is. Higher is better for sensitive skin.',
	},
	{
		key: 'Bubbly',
		label: 'Bubbly',
		value: current.value.Bubbly,
		desc: 'The ability to produce big, fluffy bubbles (lather).',
	},
	{
		key: 'Creamy',
		label: 'Creamy',
		value: current.value.Creamy,
		desc: 'The stability of the lather — the "shaving cream" feel versus big bubbles.',
	},
	{
		key: 'Iodine',
		label: 'Iodine value',
		value: current.value.Iodine,
		desc: 'Degree of unsaturation. High iodine (>70) means a softer bar prone to going rancid.',
	},
	{
		key: 'INS',
		label: 'INS',
		value: current.value.INS,
		desc: 'Iodine and Saponification Value — an overall quality score. Most recipes aim for ~160.',
	},
])

const FATTY_ACIDS = [
	{ key: 'Lauric', label: 'Lauric acid', formula: '12:0', desc: 'Saturated. Found in coconut and tropical oils; boosts bubbly lather.' },
	{ key: 'Myristic', label: 'Myristic acid', formula: '14:0', desc: 'Saturated. Contributes hardness, cleansing and fluffy lather.' },
	{ key: 'Palmitic', label: 'Palmitic acid', formula: '16:0', desc: 'Saturated. Adds hardness and a stable, creamy lather.' },
	{ key: 'Stearic', label: 'Stearic acid', formula: '18:0', desc: 'Saturated. Adds hardness and a dense, creamy lather.' },
	{ key: 'Ricinoleic', label: 'Ricinoleic acid', formula: '18:1', desc: 'Monounsaturated. Very conditioning; stable, creamy bubbles (castor oil).' },
	{ key: 'Oleic', label: 'Oleic acid', formula: '18:1', desc: 'Monounsaturated. Conditioning and mild cleansing; the most common fatty acid.' },
	{ key: 'Linoleic', label: 'Linoleic acid', formula: '18:2', desc: 'Polyunsaturated. Conditioning but prone to oxidation in high amounts.' },
	{ key: 'Linolenic', label: 'Linolenic acid', formula: '18:3', desc: 'Polyunsaturated. Highly conditioning but very oxidation-prone.' },
] as const

function addToRecipe(): void {
	// Reuse the dataset object so the calculator store stays in sync.
	const match = Oils.value.find((o) => oilSlug(o.Name) === route.params.slug)
	if (match) {
		store.ClickedOil(match)
		navigateTo('/calculator')
	}
}
</script>

<template>
	<div class="container mx-auto px-4 py-8 max-w-5xl">
		<nav aria-label="Breadcrumb" class="mb-6">
			<ol class="flex items-center gap-2 text-xs font-bold text-zinc-500 dark:text-zinc-400">
				<li><NuxtLink to="/oils" class="hover:text-primary transition-colors">Oils Database</NuxtLink></li>
				<li aria-hidden="true">/</li>
				<li class="text-zinc-600 dark:text-zinc-300" aria-current="page">{{ current.Name }}</li>
			</ol>
		</nav>

		<header class="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
			<div>
				<h1 class="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
					{{ current.Name }}
				</h1>
				<p class="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
					Saponification and soap property data used by the calculator.
				</p>
			</div>
			<button
				type="button"
				class="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-primary text-primary-foreground text-sm font-black uppercase tracking-wider hover:opacity-90 transition shadow-lg shadow-primary/20"
				@click="addToRecipe"
			>
				<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
				</svg>
				Add to Recipe
			</button>
		</header>

		<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
			<!-- SAP values -->
			<section
				class="rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 p-5"
				aria-labelledby="sap-heading"
			>
				<h2 id="sap-heading" class="text-lg font-black text-zinc-900 dark:text-white mb-4">
					Saponification (SAP) Values
				</h2>
				<table class="w-full text-sm">
					<tbody>
						<tr
							v-for="row in SAP_ROWS"
							:key="row.label"
							class="border-b border-black/5 dark:border-white/5 last:border-0"
						>
							<td class="py-2.5 pr-4 text-zinc-500 dark:text-zinc-400">
								{{ row.label }}
								<span v-if="row.note" class="block text-[11px] text-zinc-500 dark:text-zinc-400">{{ row.note }}</span>
							</td>
							<td class="py-2.5 text-right font-black text-zinc-900 dark:text-white whitespace-nowrap">
								{{ row.value }} <span class="text-xs font-bold text-zinc-500 dark:text-zinc-400">{{ row.unit }}</span>
							</td>
						</tr>
					</tbody>
				</table>
			</section>

			<!-- Soap properties -->
			<section
				class="rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 p-5"
				aria-labelledby="props-heading"
			>
				<h2 id="props-heading" class="text-lg font-black text-zinc-900 dark:text-white mb-4">
					Soap Properties
				</h2>
				<ul class="space-y-3">
					<li v-for="row in PROPERTY_ROWS" :key="row.key" class="flex items-start gap-3">
						<div class="flex-1 min-w-0">
							<div class="flex items-baseline justify-between gap-2">
								<span class="text-sm font-bold text-zinc-700 dark:text-zinc-200">{{ row.label }}</span>
								<span class="text-sm font-black text-primary">{{ row.value }}</span>
							</div>
							<div class="mt-1 h-1.5 rounded-full bg-black/10 dark:bg-white/10 overflow-hidden">
								<div class="h-full rounded-full bg-primary/70" :style="{ width: `${row.value}%` }" />
							</div>
							<p class="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">{{ row.desc }}</p>
						</div>
					</li>
				</ul>
			</section>
		</div>

		<!-- Fatty acid profile -->
		<section
			class="mt-6 rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 p-5"
			aria-labelledby="fa-heading"
		>
			<h2 id="fa-heading" class="text-lg font-black text-zinc-900 dark:text-white mb-1">
				Fatty Acid Profile
			</h2>
			<p class="text-xs text-zinc-500 dark:text-zinc-400 mb-4">
				Percentage contribution of each fatty acid to the oil's saponifiable content.
			</p>
			<div class="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
				<table class="w-full text-sm">
					<tbody>
						<tr
							v-for="fa in FATTY_ACIDS"
							:key="fa.key"
							class="border-b border-black/5 dark:border-white/5 last:border-0"
						>
							<td class="py-2.5 pr-4">
								<span class="font-bold text-zinc-700 dark:text-zinc-200">{{ fa.label }}</span>
								<span class="ml-2 text-[11px] font-black text-zinc-500 dark:text-zinc-400">{{ fa.formula }}</span>
								<span class="block text-[11px] text-zinc-500 dark:text-zinc-400">{{ fa.desc }}</span>
							</td>
							<td class="py-2.5 text-right font-black text-zinc-900 dark:text-white whitespace-nowrap">
								{{ current[fa.key] }}<span class="text-xs font-bold text-zinc-500 dark:text-zinc-400">%</span>
							</td>
						</tr>
					</tbody>
				</table>
			</div>
		</section>

		<div class="mt-8 flex items-center justify-between">
			<NuxtLink
				to="/oils"
				class="inline-flex items-center gap-2 text-sm font-black text-zinc-500 dark:text-zinc-400 hover:text-primary transition-colors"
			>
				<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
				</svg>
				Back to all oils
			</NuxtLink>
			<NuxtLink
				to="/calculator"
				class="text-sm font-black text-primary hover:underline"
			>
				Open calculator →
			</NuxtLink>
		</div>
	</div>
</template>
