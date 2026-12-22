<script setup lang="ts">
interface GuideItem {
	path?: string
	stem?: string
	title?: string
	description?: string
}

const { data: guides } = await useAsyncData('guides-index', async () => {
	const items = (await queryCollection('content').all()) as GuideItem[]
	return items
		.filter((item) => item.path?.startsWith('/guides/'))
		.sort((a, b) => (a.title ?? '').localeCompare(b.title ?? ''))
})

useSeoMeta({
	title: 'Soap Making Guides',
	ogTitle: 'Soap Making Guides - Lye.web',
	description:
		'Step-by-step soap making guides: cold process safety, superfat, lye types, water ratios and common mistakes.',
	ogDescription: 'Learn soap making with practical guides on safety, lye, superfat and water ratios.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<div class="container mx-auto px-4 py-8 max-w-5xl">
		<header class="mb-8">
			<h1 class="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
				Soap Making Guides
			</h1>
			<p class="mt-2 text-sm md:text-base text-zinc-500 dark:text-zinc-400 max-w-2xl">
				Practical guides on safety, lye chemistry, superfat and water ratios — everything you need to make
				confident cold process and liquid soap.
			</p>
		</header>

		<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
			<NuxtLink
				v-for="guide in guides"
				:key="guide.path"
				:to="guide.path"
				class="group rounded-2xl bg-white/60 dark:bg-white/5 border border-black/5 dark:border-white/10 p-5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
			>
				<h2 class="text-base font-black text-zinc-800 dark:text-zinc-100 group-hover:text-primary transition-colors">
					{{ guide.title }}
				</h2>
				<p class="mt-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 line-clamp-3">
					{{ guide.description }}
				</p>
				<span class="mt-3 inline-flex items-center gap-1 text-xs font-black uppercase tracking-widest text-primary">
					Read guide
					<svg class="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
					</svg>
				</span>
			</NuxtLink>
		</div>
	</div>
</template>
