<script setup lang="ts">
</script>

<template>
	<div>
		<a href="#main-content" class="skip-link">Skip to content</a>
		<TheProgress />
		<ThePreloader />
		<TheHeader />
		<div id="main-content" class="content pt-(--router-view-top) min-h-[calc(100vh-var(--footer-height))]">
			<slot />
		</div>
		<TheFooter />
	</div>
</template>
