<script setup lang="ts">
import PerfectScrollbar from 'perfect-scrollbar'

const el = ref<HTMLElement | null>(null)
let ps: PerfectScrollbar | null = null

onMounted(() => {
	if (el.value) {
		ps = new PerfectScrollbar(el.value)
	}
})

onBeforeUnmount(() => {
	ps?.destroy()
	ps = null
})
</script>

<template>
	<div ref="el" class="ps">
		<slot />
	</div>
</template>
