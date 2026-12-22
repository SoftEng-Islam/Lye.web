<script setup lang="ts">
import { computed } from 'vue'

const { owner } = useAppConfig()

useSeoMeta({
	title: 'About Soap Making Calculator',
	ogTitle: `About ${owner.name} & Lye.web`,
	description:
		`Learn about Lye.web, a free and open-source soap making calculator built by ${owner.name} — ${owner.title}. Accurate lye and water calculations for soap makers of all levels.`,
	ogDescription: `Lye.web is a free soap making calculator built by ${owner.name}, ${owner.title}.`,
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})

const socialLinks = computed(() =>
	(
		[
			{ key: 'github', label: 'GitHub', href: owner.links.github },
			{ key: 'website', label: 'Portfolio', href: owner.links.website },
			{ key: 'linkedin', label: 'LinkedIn', href: owner.links.linkedin },
			{ key: 'x', label: 'X (Twitter)', href: owner.links.x },
			{ key: 'facebook', label: 'Facebook', href: owner.links.facebook },
			{ key: 'youtube', label: 'YouTube', href: owner.links.youtube },
		] as const
	).filter(link => link.href),
)

const sameAs = computed(() => socialLinks.value.map(link => link.href))

const pageLinks = [
	{ to: '/calculator', label: 'Lye Calculator', hint: 'Build a recipe' },
	{ to: '/oils', label: 'Oils Database', hint: '149 oils' },
	{ to: '/guides', label: 'Guides', hint: 'Learn soap making' },
	{ to: '/how-to-use', label: 'How to Use', hint: 'Calculator guide' },
	{ to: '/contact', label: 'Contact', hint: `Reach ${owner.handle}` },
	{ to: '/affiliate-resources', label: 'Affiliate Resources', hint: 'Recommended supplies' },
] as const

useHead({
	script: [
		{
			type: 'application/ld+json',
			innerHTML: JSON.stringify({
				'@context': 'https://schema.org',
				'@type': 'Person',
				name: owner.name,
				alternateName: `@${owner.handle}`,
				jobTitle: owner.title,
				description: owner.bio,
				email: owner.email,
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Cairo',
					addressCountry: 'Egypt',
				},
				knowsLanguage: owner.languages,
				sameAs: sameAs.value,
			}),
		},
	],
})
</script>

<template>
	<div class="min-h-screen pb-16">
		<div class="mx-auto max-w-3xl px-4 py-12">
			<!-- Header -->
			<header class="mb-10 text-center">
				<h1 class="text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
					About Lye.web
				</h1>
				<p class="mt-3 text-base font-medium text-zinc-500 dark:text-zinc-400">
					A free, open-source soap making calculator — built with care by
					<span class="font-bold text-zinc-700 dark:text-zinc-200">{{ owner.name }}</span>.
				</p>
			</header>

			<!-- Mission -->
			<section class="mb-8 rounded-3xl border border-black/5 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
				<h2 class="text-lg font-black text-zinc-900 dark:text-white">Our Mission</h2>
				<p class="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
					Lye.web was built with a simple mission: to provide soap makers with a modern, accurate, and safe tool
					to formulate their recipes. We believe that soap making is both an art and a science, and we want to
					remove the guesswork from the science part so you can focus on the art.
				</p>
			</section>

			<!-- Developer card -->
			<section class="mb-8 rounded-3xl border border-black/5 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
				<h2 class="text-lg font-black text-zinc-900 dark:text-white">Meet the Developer</h2>

				<div class="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start">
					<div
						class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-xl font-black text-primary"
						aria-hidden="true"
					>
						{{ owner.name.charAt(0) }}
					</div>
					<div class="min-w-0">
						<h3 class="text-base font-black text-zinc-900 dark:text-white">{{ owner.name }}</h3>
						<p class="text-sm font-bold text-primary">{{ owner.title }}</p>
						<p class="mt-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{{ owner.bio }}</p>

						<dl class="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-xs font-bold text-zinc-500 dark:text-zinc-400">
							<div class="flex gap-1.5">
								<dt class="uppercase tracking-wider">Location</dt>
								<dd>{{ owner.location }}</dd>
							</div>
							<div class="flex gap-1.5">
								<dt class="uppercase tracking-wider">Languages</dt>
								<dd>{{ owner.languages.join(', ') }}</dd>
							</div>
						</dl>
					</div>
				</div>

				<!-- Social links -->
				<ul v-if="socialLinks.length" class="mt-5 flex flex-wrap gap-2 border-t border-black/5 pt-5 dark:border-white/10">
					<li v-for="link in socialLinks" :key="link.key">
						<a
							:href="link.href"
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center rounded-xl bg-black/5 px-3.5 py-2 text-xs font-bold text-zinc-600 transition hover:bg-primary/10 hover:text-primary dark:bg-white/5 dark:text-zinc-300"
						>
							{{ link.label }}
						</a>
					</li>
				</ul>
			</section>

			<!-- Safety note -->
			<section class="mb-8 rounded-3xl border border-amber-500/20 bg-amber-50 p-6 dark:border-amber-500/10 dark:bg-amber-950/20 sm:p-8">
				<h2 class="text-lg font-black text-amber-900 dark:text-amber-100">Why Safety First?</h2>
				<p class="mt-3 leading-relaxed text-amber-800 dark:text-amber-200/90">
					As soap makers ourselves, we know the risks involved in handling lye. That's why we've built safety
					warnings and checks directly into our calculator. We want to ensure that every batch you make is safe to
					use and that you are protected while making it.
				</p>
			</section>

			<!-- Technology -->
			<section class="mb-8 rounded-3xl border border-black/5 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
				<h2 class="text-lg font-black text-zinc-900 dark:text-white">The Technology</h2>
				<p class="mt-3 leading-relaxed text-zinc-600 dark:text-zinc-300">
					This calculator is built using the latest web technologies to ensure speed, accuracy, and offline
					capability. We are constantly updating our oil database and features based on community feedback.
				</p>
			</section>

			<!-- Explore -->
			<section class="rounded-3xl border border-black/5 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
				<h2 class="text-lg font-black text-zinc-900 dark:text-white">Explore Lye.web</h2>
				<p class="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
					Everything you need to formulate safe, accurate soap recipes.
				</p>
				<ul class="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
					<li v-for="link in pageLinks" :key="link.to">
						<NuxtLink
							:to="link.to"
							class="group flex items-center justify-between rounded-2xl bg-black/5 px-4 py-3 transition hover:bg-primary/10 dark:bg-white/5"
						>
							<span class="text-sm font-bold text-zinc-700 group-hover:text-primary dark:text-zinc-200">
								{{ link.label }}
							</span>
							<span class="text-xs font-bold text-zinc-400 dark:text-zinc-500">{{ link.hint }}</span>
						</NuxtLink>
					</li>
				</ul>
			</section>
		</div>
	</div>
</template>
