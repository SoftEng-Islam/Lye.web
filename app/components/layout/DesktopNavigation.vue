<script setup lang="ts">
</script>

<template>
	<nav class="hidden md:flex items-center gap-8 h-full justify-center mx-auto">
		<NuxtLink to="/" class="nav-link">Home</NuxtLink>
		<NuxtLink to="/calculator" class="nav-link">Calculator</NuxtLink>
		<NuxtLink to="/oils" class="nav-link">Oils</NuxtLink>
		<NuxtLink to="/guides" class="nav-link">Guides</NuxtLink>
		<NuxtLink to="/about" class="nav-link">About</NuxtLink>
	</nav>
</template>

<style scoped>
@reference '../../assets/css/tailwind.css';

.nav-link {
	@apply relative text-[11px] font-black text-zinc-500 dark:text-zinc-500 transition-all duration-300 uppercase tracking-[0.2em] py-2 px-3 rounded-xl;
}

.nav-link:hover,
.nav-link.router-link-active {
	background-color: color-mix(in oklab, var(--primary) 12%, transparent);
}

.nav-link:hover {
	@apply text-primary;
	text-shadow: 0 0 15px var(--primary);
}

.nav-link.router-link-active {
	@apply text-primary;
	text-shadow: 0 0 15px var(--primary);
}

.nav-link.router-link-active::after {
	@apply scale-x-100 opacity-100;
}

.nav-link::after {
	@apply content-[''] absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full scale-x-0 opacity-0 transition-all duration-500 ease-out origin-center;
	box-shadow: 0 0 10px var(--primary);
}

.nav-link:hover::after {
	@apply scale-x-100 opacity-100;
}
</style>
