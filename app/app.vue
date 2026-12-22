<script setup lang="ts">
const appConfig = useAppConfig()

const route = useRoute()

// Page transitions ported from the legacy Vue Router meta (enterClass/leaveClass)
const transitionProps = computed(() => {
	if (route.name === 'calculator') {
		return {
			enterActiveClass: 'animate__animated animate__fadeInRight',
			leaveActiveClass: 'animate__animated animate__fadeOutLeft',
			mode: 'out-in' as const,
		}
	}
	if (route.name === 'home') {
		return {
			enterActiveClass: 'animate__animated animate__fadeInLeft animate__faster',
			leaveActiveClass: 'animate__animated animate__fadeOutRight animate__faster',
			mode: 'out-in' as const,
		}
	}
	return { mode: 'out-in' as const }
})
</script>

<template>
	<UApp>
		<NuxtLayout>
			<NuxtPage v-slot="{ Component }">
				<Transition v-bind="transitionProps">
					<component :is="Component" :key="route.fullPath" />
				</Transition>
			</NuxtPage>
		</NuxtLayout>
	</UApp>
</template>
