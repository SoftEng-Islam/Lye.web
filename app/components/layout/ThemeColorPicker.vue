<script setup lang="ts">
import { ref, computed } from 'vue'

const { state } = useAppearance()

type ColorIndex = 1 | 2 | 3 | 4 | 5 | 6

// Theme maps with color names
const themeColors: Array<{ index: ColorIndex; name: string; label: string }> = [
	{ index: 1, name: 'gra', label: 'Gray' },
	{ index: 2, name: 'pur', label: 'Purple' },
	{ index: 3, name: 'pin', label: 'Pink' },
	{ index: 4, name: 'blu', label: 'Blue' },
	{ index: 5, name: 'gre', label: 'Green' },
	{ index: 6, name: 'yel', label: 'Yellow' },
]

// Single source of truth for active color
const activeColor = computed({
	get: () => state.value.themeColor as ColorIndex,
	set: (color: ColorIndex) => {
		state.value.themeColor = color
	},
})

// Hover state for tooltip
const hoveredIndex = ref<ColorIndex | null>(null)

// Get button classes
const getButtonClasses = (colorIndex: ColorIndex) => {
	const isActive = activeColor.value === colorIndex
	const isHovered = hoveredIndex.value === colorIndex
	return {
		'scale-105': isHovered || isActive,
		'scale-100': !isHovered && !isActive,
	}
}

// Preview colors for each accent theme (matches accentThemes in useAppearance)
const swatchColors: Record<string, string> = {
	gra: '#3f3f46',
	pur: '#6d28d9',
	pin: '#be185d',
	blu: '#1d4ed8',
	gre: '#15803d',
	yel: '#a16207',
}

// Get background style for color button
const getColorBackground = (colorName: string) => {
	const c = swatchColors[colorName] ?? swatchColors.gra
	return `linear-gradient(135deg, ${c} 0%, ${c} 40%, rgba(0,0,0,0.3) 100%)`
}

// Get glow style for active state
const getGlowStyle = () => {
	return `0 0 8px 1px var(--primary), inset 0 0 12px rgba(255,255,255,0.1)`
}

// Get transform style for indicator
const getIndicatorTransform = () => {
	const translateX = (activeColor.value - 1) * 28
	return `translateX(${translateX}px)`
}
</script>

<template>
	<div class="theme-picker-container relative flex items-center justify-center px-1.5 py-1">
		<div class="flex items-center justify-center gap-1 relative">
			<!-- Active indicator background (animated) -->
			<div
				class="absolute theme-indicator left-0 bottom-0 h-6 w-6 rounded-lg transition-all duration-500 ease-out pointer-events-none"
				:style="{ transform: getIndicatorTransform() }"
			>
				<div class="absolute inset-0 rounded-lg bg-primary/20 blur-sm" />
				<div class="absolute inset-0 rounded-lg border border-primary/60" />
			</div>

			<!-- Color buttons -->
			<div v-for="color in themeColors" :key="color.index" class="relative flex items-center justify-center group">
				<button
					type="button"
					:aria-label="'Select ' + color.label + ' theme'"
					@click="activeColor = color.index"
					@mouseenter="hoveredIndex = color.index"
					@mouseleave="hoveredIndex = null"
					class="color-button relative z-10 w-6 h-6 rounded-lg transition-all duration-300 ease-out cursor-pointer overflow-hidden"
					:class="getButtonClasses(color.index)"
				>
					<!-- Color gradient background -->
					<div
						class="absolute inset-0 rounded-lg transition-opacity duration-300"
						:class="
							activeColor === color.index ? 'opacity-100 shadow-md' : 'opacity-70 group-hover:opacity-90'
						"
						:style="{ background: getColorBackground(color.name) }"
					/>

					<!-- Shine effect -->
					<div
						class="absolute inset-0 rounded-lg bg-linear-to-br from-white/30 via-transparent to-transparent pointer-events-none transition-opacity duration-300"
						:class="activeColor === color.index || hoveredIndex === color.index ? 'opacity-100' : 'opacity-0'"
					/>

					<!-- Active state glow -->
					<div
						v-if="activeColor === color.index"
						class="absolute inset-0 rounded-lg pointer-events-none"
						:style="{ boxShadow: getGlowStyle() }"
					/>

					<!-- Checkmark for active state -->
					<div v-if="activeColor === color.index" class="absolute inset-0 flex items-center justify-center pointer-events-none">
						<svg class="w-3 h-3 text-white drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="3">
							<path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
						</svg>
					</div>
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
.theme-picker-container {
	display: flex;
	align-items: center;
}

.color-button:active {
	transform: scale(0.95) !important;
}

.theme-indicator {
	z-index: 0;
}

/* Smooth color transitions */
.color-button div[style*='background'] {
	transition:
		opacity 0.3s ease-out,
		box-shadow 0.3s ease-out;
}

/* Tooltip animation */
@keyframes fade-in {
	from {
		opacity: 0;
		transform: translateX(-50%) translateY(4px);
	}
	to {
		opacity: 1;
		transform: translateX(-50%) translateY(0);
	}
}

.animate-fade-in {
	animation: fade-in 0.2s ease-out;
}
</style>
