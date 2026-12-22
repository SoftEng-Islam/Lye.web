<script setup lang="ts">
</script>

<template>
	<TheProgress />
	<ThePreloader />
	<TheHeader />
	<div class="content pt-(--router-view-top) min-h-[calc(100vh-var(--footer-height))]">
		<slot />
	</div>
	<TheFooter />
</template>
