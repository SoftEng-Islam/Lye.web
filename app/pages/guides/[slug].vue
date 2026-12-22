<script setup lang="ts">
const route = useRoute()
const slug = computed(() => String(route.params.slug))

const { data: guide } = await useAsyncData(`guide-${slug.value}`, async () => {
	const items = await queryCollection('content').all()
	return items.find((item) => item.path === `/guides/${slug.value}`)
})

if (!guide.value) {
	throw createError({ statusCode: 404, statusMessage: 'Guide not found', fatal: true })
}

const current = computed(() => guide.value!)

useSeoMeta({
	title: current.value?.title ?? 'Guide',
	ogTitle: `${current.value?.title ?? 'Guide'} - Lye.web`,
	description: current.value?.description ?? 'Soap making guide from Lye.web.',
	ogDescription: current.value?.description,
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<article class="container mx-auto px-4 py-8 max-w-3xl">
		<nav aria-label="Breadcrumb" class="mb-6">
			<ol class="flex items-center gap-2 text-xs font-bold text-zinc-500 dark:text-zinc-400">
				<li><NuxtLink to="/guides" class="hover:text-primary transition-colors">Guides</NuxtLink></li>
				<li aria-hidden="true">/</li>
				<li class="text-zinc-600 dark:text-zinc-300" aria-current="page">{{ current?.title }}</li>
			</ol>
		</nav>

		<header class="mb-8">
			<h1 class="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
				{{ current?.title }}
			</h1>
			<p v-if="current?.description" class="mt-3 text-base text-zinc-500 dark:text-zinc-400 leading-relaxed">
				{{ current.description }}
			</p>
		</header>

		<div class="prose dark:prose-invert max-w-none">
			<ContentRenderer :value="current" />
		</div>

		<footer class="mt-12 pt-6 border-t border-black/5 dark:border-white/10">
			<NuxtLink
				to="/guides"
				class="inline-flex items-center gap-2 text-sm font-black text-zinc-500 dark:text-zinc-400 hover:text-primary transition-colors"
			>
				<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
				</svg>
				All guides
			</NuxtLink>
		</footer>
	</article>
</template>
