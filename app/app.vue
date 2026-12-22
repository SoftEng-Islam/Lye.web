<script setup lang="ts">
const appConfig = useAppConfig()
console.log('App config:', appConfig.theme.primaryColor)
</script>

<template>
	<UApp>
		<NuxtLayout>
			<NuxtPage />
		</NuxtLayout>
	</UApp>
</template>
