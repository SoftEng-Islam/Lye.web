export default defineNuxtPlugin(() => {
	const { initGA, trackPageView } = useAnalytics()
	initGA()

	const router = useRouter()
	router.afterEach((to) => {
		trackPageView(to.path)
	})
})
