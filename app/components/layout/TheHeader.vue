<script setup lang="ts">
import LyeLogo from './LyeLogo.vue'
import DesktopNavigation from './DesktopNavigation.vue'
import MobileMenuTrigger from './MobileMenuTrigger.vue'
import DarkModeToggle from './DarkModeToggle.vue'
import ThemeColorPicker from './ThemeColorPicker.vue'
import GetStartedButton from './GetStartedButton.vue'
</script>

<template>
	<header
		class="fixed z-50 w-full top-0 left-0 h-(--header-height) backdrop-blur-2xl bg-white/70 dark:bg-zinc-950/70 border-b border-black/5 dark:border-white/5 px-4 md:px-8 grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-500 shadow-[0_1px_30px_rgba(0,0,0,0.03)] dark:shadow-none"
	>
		<!-- Glass Highlight Top -->
		<div class="absolute top-0 left-0 w-full h-px bg-white/40 dark:bg-white/5 z-0" />

		<!-- Column 1: Logo -->
		<div class="flex items-center h-full justify-self-start">
			<LyeLogo />
		</div>

		<!-- Column 2: Nav (Desktop only) — auto column keeps it truly centered -->
		<DesktopNavigation />

		<!-- Column 3: Controls -->
		<div class="flex items-center justify-end gap-3 justify-self-end">
			<!-- Theme Section -->
			<div
				class="hidden lg:flex items-center gap-4 py-1.5 px-3 rounded-full bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 min-w-[310px] justify-center"
			>
				<ThemeColorPicker />
				<div class="w-px h-4 bg-black/10 dark:bg-white/10" />
				<DarkModeToggle />
			</div>

			<!-- Responsive Dark Mode -->
			<DarkModeToggle class="lg:hidden" />

			<!-- Call to Action (Fixed Width Container) -->
			<GetStartedButton class="hidden sm:flex items-center min-w-[140px] justify-end" />

			<!-- Mobile Menu -->
			<MobileMenuTrigger />
		</div>
	</header>
</template>
