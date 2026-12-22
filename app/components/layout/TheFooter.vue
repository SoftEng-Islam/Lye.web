<script lang="ts" setup>
import LyeLogo from './LyeLogo.vue'
import DonationButton from './DonationButton.vue'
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
							<a href="https://github.com/SoftEng-Islam/Lye.web" class="social-link" aria-label="GitHub">
								<svg width="20" height="20" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
									<path
										d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
									/>
								</svg>
							</a>
							<a href="https://x.com/SoftEng_Islam" class="social-link" aria-label="Twitter">
								<svg width="20" height="20" class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
									<path
										d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.599 3.419-2.106 1.651-4.767 2.112-7.422 1.803 2.189 1.402 4.788 2.221 7.578 2.221 9.143 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"
									/>
								</svg>
							</a>
						</div>
						<DonationButton />
					</div>
				</div>

				<!-- Links Columns -->
				<div class="flex flex-col gap-6">
					<h4 class="footer-heading">Application</h4>
					<ul class="flex flex-col gap-3">
						<li><NuxtLink to="/" class="footer-link">Home</NuxtLink></li>
						<li><NuxtLink to="/calculator" class="footer-link">Calculator</NuxtLink></li>
						<li><NuxtLink to="/calculator" class="footer-link">Search Oils</NuxtLink></li>
					</ul>
				</div>

				<div class="flex flex-col gap-6">
					<h4 class="footer-heading">Resources</h4>
					<ul class="flex flex-col gap-3">
						<li><NuxtLink to="/how-to-use" class="footer-link">How to Use</NuxtLink></li>
						<li><NuxtLink to="/affiliate-resources" class="footer-link">Affiliate Resources</NuxtLink></li>
						<li><NuxtLink to="/blog" class="footer-link">Blog</NuxtLink></li>
						<li><NuxtLink to="/#faq-section" class="footer-link">FAQ</NuxtLink></li>
					</ul>
				</div>

				<div class="flex flex-col gap-6">
					<h4 class="footer-heading">Legal</h4>
					<ul class="flex flex-col gap-3">
						<li><NuxtLink to="/privacy" class="footer-link">Privacy Policy</NuxtLink></li>
						<li><NuxtLink to="/terms" class="footer-link">Terms & Conditions</NuxtLink></li>
						<li><NuxtLink to="/cookies" class="footer-link">Cookie Policy</NuxtLink></li>
						<li><NuxtLink to="/contact" class="footer-link">Contact</NuxtLink></li>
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
						href="https://x.com/SoftEng_Islam"
						class="text-primary font-bold hover:underline"
						>Islam Ahmed</a
					>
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
