<script setup lang="ts">
import DarkModeToggle from './DarkModeToggle.vue'
import ThemeColorPicker from './ThemeColorPicker.vue'

const emit = defineEmits(['close'])
</script>

<template>
	<div class="flex flex-col h-full">
		<!-- Menu Header -->
		<div class="flex items-center justify-between mb-8">
			<div class="flex flex-col">
				<span class="text-xs font-black text-amber-500 uppercase tracking-widest">Menu</span>
				<h2 class="text-2xl font-black text-zinc-800 dark:text-white">Navigation</h2>
			</div>
			<button
				class="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-center justify-center text-zinc-500 hover:text-amber-500 transition-colors"
				@click="emit('close')"
			>
				<svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
				</svg>
			</button>
		</div>

		<!-- Main Nav Links -->
		<nav class="flex flex-col gap-4 mb-12">
			<NuxtLink to="/" class="mobile-nav-link" @click="emit('close')">
				<span class="icon">🏠</span>
				<span class="label">Home</span>
				<svg class="w-5 h-5 ml-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
				</svg>
			</NuxtLink>

			<NuxtLink to="/calculator" class="mobile-nav-link" @click="emit('close')">
				<span class="icon">⚖️</span>
				<span class="label">Calculator</span>
				<svg class="w-5 h-5 ml-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
				</svg>
			</NuxtLink>

			<NuxtLink to="/oils" class="mobile-nav-link" @click="emit('close')">
				<span class="icon">🧴</span>
				<span class="label">Oils Database</span>
				<svg class="w-5 h-5 ml-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
				</svg>
			</NuxtLink>

			<NuxtLink to="/guides" class="mobile-nav-link" @click="emit('close')">
				<span class="icon">📖</span>
				<span class="label">Guides</span>
				<svg class="w-5 h-5 ml-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
				</svg>
			</NuxtLink>

			<NuxtLink to="/about" class="mobile-nav-link" @click="emit('close')">
				<span class="icon">👤</span>
				<span class="label">About Us</span>
				<svg class="w-5 h-5 ml-auto opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
				</svg>
			</NuxtLink>
		</nav>

		<!-- Bottom Settings -->
		<div class="mt-auto space-y-6 pt-6 border-t border-black/5 dark:border-white/5">
			<div class="space-y-3">
				<span class="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Appearance</span>
				<div
					class="flex items-center justify-between p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5"
				>
					<span class="text-sm font-bold text-zinc-600 dark:text-zinc-300">Dark Mode</span>
					<DarkModeToggle />
				</div>
			</div>

			<div class="space-y-3">
				<span class="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Theme Color</span>
				<div
					class="flex items-center justify-center p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5"
				>
					<ThemeColorPicker />
				</div>
			</div>
		</div>
	</div>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.mobile-nav-link {
	@apply flex items-center gap-4 p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 transition-all duration-300;
}

.mobile-nav-link .icon {
	@apply text-xl grayscale group-hover:grayscale-0 transition-all;
}

.mobile-nav-link .label {
	@apply text-lg font-black text-zinc-700 dark:text-zinc-200 uppercase tracking-tight;
}

.mobile-nav-link.router-link-active {
	@apply bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400;
}

.mobile-nav-link.router-link-active .label {
	@apply text-amber-600 dark:text-amber-400;
}

.mobile-nav-link.router-link-active .icon {
	@apply grayscale-0 scale-110;
}

.mobile-nav-link:active {
	@apply scale-95;
}
</style>
