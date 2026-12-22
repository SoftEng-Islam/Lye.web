<script setup lang="ts">
import PerfectScrollbar from 'perfect-scrollbar'

const props = withDefaults(
	defineProps<{
		// When false, mouse-wheel events are not propagated to the parent
		// once this scroller reaches its boundary.
		wheelPropagation?: boolean
	}>(),
	{ wheelPropagation: true },
)

const el = ref<HTMLElement | null>(null)
let ps: PerfectScrollbar | null = null

onMounted(() => {
	if (el.value) {
		ps = new PerfectScrollbar(el.value, { wheelPropagation: props.wheelPropagation })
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
