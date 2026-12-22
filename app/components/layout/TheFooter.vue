<script lang="ts" setup>
import { computed } from 'vue'
import { Facebook, Github, Globe, Linkedin, Twitter, Youtube } from 'lucide-vue-next'
import LyeLogo from './LyeLogo.vue'
import DonationButton from './DonationButton.vue'

const { owner } = useAppConfig()

const iconMap = {
	github: Github,
	website: Globe,
	linkedin: Linkedin,
	x: Twitter,
	facebook: Facebook,
	youtube: Youtube,
} as const

const socialLinks = computed(() =>
	(
		[
			{ key: 'github', label: 'GitHub', href: owner.links.github },
			{ key: 'website', label: 'Portfolio', href: owner.links.website },
			{ key: 'linkedin', label: 'LinkedIn', href: owner.links.linkedin },
			{ key: 'x', label: 'X', href: owner.links.x },
			{ key: 'facebook', label: 'Facebook', href: owner.links.facebook },
			{ key: 'youtube', label: 'YouTube', href: owner.links.youtube },
		] as const
	).filter(link => link.href),
)
</script>

<template>
	<footer
		class="relative w-full py-16 px-4 md:px-8 bg-zinc-50 dark:bg-zinc-950 border-t border-black/5 dark:border-white/5 overflow-hidden"
	>
		<!-- Background Glows -->
		<div class="absolute inset-0 overflow-hidden pointer-events-none">
			<div class="absolute top-0 left-1/4 w-64 h-64 bg-primary/5 blur-3xl rounded-full" />
			<div class="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 blur-3xl rounded-full" />
		</div>

		<div class="max-w-7xl mx-auto relative z-10">
			<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 sm:gap-16">
				<!-- Brand Section -->
				<div class="flex flex-col gap-6">
					<LyeLogo />
					<p class="text-sm leading-relaxed text-zinc-500 dark:text-zinc-400 max-w-xs">
						Precisely calculate lye and water for your soap recipes. Professional tools for artisan soap
						makers, free and open-source.
					</p>
					<div class="flex flex-col gap-4">
						<div class="flex items-center gap-4">
							<a
								v-for="link in socialLinks"
								:key="link.key"
								:href="link.href"
								target="_blank"
								rel="noopener noreferrer"
								class="social-link"
								:aria-label="link.label"
							>
								<component :is="iconMap[link.key]" class="w-5 h-5" aria-hidden="true" />
							</a>
						</div>
						<DonationButton />
					</div>
				</div>

				<!-- Links Columns -->
				<div class="flex flex-col gap-6">
					<h2 class="footer-heading">Application</h2>
					<ul class="flex flex-col gap-3">
						<li><NuxtLink to="/" class="footer-link">Home</NuxtLink></li>
						<li><NuxtLink to="/calculator" class="footer-link">Calculator</NuxtLink></li>
						<li><NuxtLink to="/oils" class="footer-link">Oils Database</NuxtLink></li>
					</ul>
				</div>

				<div class="flex flex-col gap-6">
					<h2 class="footer-heading">Resources</h2>
					<ul class="flex flex-col gap-3">
						<li><NuxtLink to="/how-to-use" class="footer-link">How to Use</NuxtLink></li>
						<li><NuxtLink to="/affiliate-resources" class="footer-link">Affiliate Resources</NuxtLink></li>
						<li><NuxtLink to="/guides" class="footer-link">Guides</NuxtLink></li>
						<li><NuxtLink to="/#faq-section" class="footer-link">FAQ</NuxtLink></li>
					</ul>
				</div>

				<div class="flex flex-col gap-6">
					<h2 class="footer-heading">Legal</h2>
					<ul class="flex flex-col gap-3">
						<li><NuxtLink to="/privacy" class="footer-link">Privacy Policy</NuxtLink></li>
						<li><NuxtLink to="/terms" class="footer-link">Terms & Conditions</NuxtLink></li>
						<li><NuxtLink to="/cookies" class="footer-link">Cookie Policy</NuxtLink></li>
						<li><NuxtLink to="/contact" class="footer-link">Contact</NuxtLink></li>
						<li><NuxtLink to="/support" class="footer-link">Support Us</NuxtLink></li>
					</ul>
				</div>
			</div>

			<!-- Affiliate Disclosure -->
			<div class="max-w-7xl mx-auto mt-12 pt-8 border-t border-black/5 dark:border-white/5">
				<p class="text-xs text-zinc-500 dark:text-zinc-400 text-center leading-relaxed">
					<strong>Affiliate Disclosure:</strong> This site contains affiliate links. We may earn a commission at
					no extra cost to you when you make a purchase through our links. This helps us maintain and improve
					Lye.web. Thank you for your support!
				</p>
			</div>

			<!-- Bottom Bar -->
			<div
				class="max-w-7xl mx-auto mt-8 pt-8 border-t border-black/5 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
			>
				<p class="text-xs font-medium text-zinc-500">
					&copy; {{ new Date().getFullYear() }} Lye.web. Built with love by
					<a
						v-if="owner.links.x"
						:href="owner.links.x"
						target="_blank"
						rel="noopener noreferrer"
						class="text-primary font-bold hover:underline"
						>{{ owner.name }}</a
					>
					<span v-else class="text-primary font-bold">{{ owner.name }}</span>
				</p>
				<div class="flex items-center gap-6">
					<span class="flex items-center gap-2 text-xs font-bold text-muted-foreground min-h-4">
						<div class="w-2 h-2 bg-muted-foreground rounded-full animate-pulse shrink-0" />
						Calculator Ready
					</span>
				</div>
			</div>
		</div>
	</footer>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.footer-heading {
	@apply text-xs font-black text-zinc-400 dark:text-zinc-500 uppercase tracking-widest;
}

.footer-link {
	@apply text-sm font-bold text-zinc-600 dark:text-zinc-300 transition-colors duration-200;
}

.footer-link:hover {
	@apply text-primary;
}

.social-link {
	@apply w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-zinc-400 transition-all duration-300;
}

.social-link:hover {
	@apply text-primary bg-black/10 dark:bg-white/10;
}
</style>
