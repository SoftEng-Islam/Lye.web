<script setup lang="ts">
import { computed } from 'vue'

const { owner } = useAppConfig()

useSeoMeta({
	title: 'Contact Us',
	ogTitle: `Contact ${owner.name} - Lye.web Soap Making Calculator`,
	description: `Get in touch with ${owner.name}, the developer behind Lye.web. Questions about soap making, feedback, or help with the calculator?`,
	ogDescription: `Contact ${owner.name}, developer of Lye.web, for questions, feedback, or support.`,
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

const whatsappUrl = computed(() => `https://wa.me/${owner.contact.whatsapp.replace(/\D/g, '')}`)
</script>

<template>
	<div class="min-h-screen pb-16">
		<div class="mx-auto max-w-3xl px-4 py-12">
			<header class="mb-10 text-center">
				<h1 class="text-3xl font-black tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
					Contact Us
				</h1>
				<p class="mt-3 text-base font-medium text-zinc-500 dark:text-zinc-400">
					Questions about the calculator, a suggestion for a new feature, or want to share your latest soap
					creation? Reach out to {{ owner.name }} directly.
				</p>
			</header>

			<!-- Direct contact -->
			<section class="mb-6 rounded-3xl border border-black/5 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
				<h2 class="text-lg font-black text-zinc-900 dark:text-white">Get in Touch</h2>
				<ul class="mt-4 flex flex-col gap-3">
					<li v-if="owner.email">
						<a
							:href="`mailto:${owner.email}`"
							class="group flex items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 transition hover:bg-primary/10 dark:bg-white/5"
						>
							<svg class="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
							</svg>
							<span class="text-sm font-bold text-zinc-700 group-hover:text-primary dark:text-zinc-200">{{ owner.email }}</span>
						</a>
					</li>
					<li v-if="owner.contact.phone">
						<a
							:href="`tel:${owner.contact.phone}`"
							class="group flex items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 transition hover:bg-primary/10 dark:bg-white/5"
						>
							<svg class="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
							</svg>
							<span class="text-sm font-bold text-zinc-700 group-hover:text-primary dark:text-zinc-200">{{ owner.contact.phone }}</span>
						</a>
					</li>
					<li v-if="owner.contact.whatsapp">
						<a
							:href="whatsappUrl"
							target="_blank"
							rel="noopener noreferrer"
							class="group flex items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 transition hover:bg-primary/10 dark:bg-white/5"
						>
							<svg class="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
							</svg>
							<span class="text-sm font-bold text-zinc-700 group-hover:text-primary dark:text-zinc-200">WhatsApp: {{ owner.contact.whatsapp }}</span>
						</a>
					</li>
					<li v-if="owner.contact.telegram" class="flex items-center gap-3 rounded-2xl bg-black/5 px-4 py-3 dark:bg-white/5">
						<svg class="h-5 w-5 shrink-0 text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
						</svg>
						<span class="text-sm font-bold text-zinc-700 dark:text-zinc-200">Telegram: {{ owner.contact.telegram }}</span>
					</li>
				</ul>
			</section>

			<!-- Social -->
			<section v-if="socialLinks.length" class="rounded-3xl border border-black/5 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/5 sm:p-8">
				<h2 class="text-lg font-black text-zinc-900 dark:text-white">Find {{ owner.handle }} Online</h2>
				<p class="mt-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
					Follow along for updates, tips, projects, and featured recipes.
				</p>
				<ul class="mt-4 flex flex-col gap-2">
					<li v-for="link in socialLinks" :key="link.key">
						<a
							:href="link.href"
							target="_blank"
							rel="noopener noreferrer"
							class="group flex items-center justify-between rounded-2xl bg-black/5 px-4 py-3 transition hover:bg-primary/10 dark:bg-white/5"
						>
							<span class="text-sm font-bold text-zinc-700 group-hover:text-primary dark:text-zinc-200">{{ link.label }}</span>
							<svg class="h-4 w-4 text-zinc-400 transition group-hover:text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
							</svg>
						</a>
					</li>
				</ul>
			</section>
		</div>
	</div>
</template>
