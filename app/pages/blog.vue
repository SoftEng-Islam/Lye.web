<script setup lang="ts">
// The blog was a placeholder with no published articles. Guides is now the
// canonical educational section, so /blog permanently redirects there.
definePageMeta({
	middleware: () => navigateTo('/guides', { redirectCode: 301 }),
})
</script>

<template>
	<div />
</template>
