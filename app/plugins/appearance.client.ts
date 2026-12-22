export default defineNuxtPlugin(() => {
	const { state, isDark, apply } = useAppearance()

	// The inline head script already applied the accent before first paint;
	// keep it in sync whenever the persisted theme or color mode changes.
	apply()
	watch([() => state.value.themeColor, isDark], apply)
})
