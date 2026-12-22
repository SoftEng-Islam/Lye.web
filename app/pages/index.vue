<script setup lang="ts">
useSeoMeta({
	title: 'Lye.web - Soap Making Calculator',
	ogTitle: 'Lye.web - Free Online Soap Making Calculator',
	description:
		'Lye.web is a free, lightweight, client-side web application that helps soap makers calculate the amount of lye and water needed for their soap recipes. Make soap safely and accurately.',
	ogDescription:
		'Calculate lye and water amounts for your soap recipes with precision. Free online soap making calculator with superfat control and multiple water calculation methods.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})

const onMountedCallback = () => {
	const revealElements = document.querySelectorAll('.reveal')

	if (revealElements.length === 0) return

	const revealOnScroll = new IntersectionObserver(entries => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.add('reveal-active')
				revealOnScroll.unobserve(entry.target)
			}
		})
	})

	revealElements.forEach(el => {
		revealOnScroll.observe(el)
	})
}

onMounted(onMountedCallback)
</script>

<template>
	<main class="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 overflow-x-hidden">
		<!-- Hero Section -->
		<HomeHeroSection />

		<!-- Features Section -->
		<HomeFeaturesSection />

		<!-- How to Use Section -->
		<HomeHowtoUseSection />

		<!-- FAQ Section -->
		<HomeFAQSection />

		<!-- Email Signup Section -->
		<HomeEmailSignupSection />

		<!-- Get Started Section -->
		<HomeGetStartedSection />
	</main>
</template>
