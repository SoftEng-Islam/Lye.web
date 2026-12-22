<script setup lang="ts">
import { ref, watch, nextTick, onBeforeUnmount } from 'vue'
import MobileMenuContent from './MobileMenuContent.vue'

const isOpen = ref(false)
const triggerRef = ref<HTMLButtonElement | null>(null)
const menuRef = ref<HTMLElement | null>(null)

const onKeydown = (e: KeyboardEvent) => {
	if (e.key === 'Escape') {
		isOpen.value = false
		return
	}
	if (e.key === 'Tab' && menuRef.value) {
		const focusables = menuRef.value.querySelectorAll<HTMLElement>(
			'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])',
		)
		if (!focusables.length) return
		const first = focusables[0]!
		const last = focusables[focusables.length - 1]!
		if (e.shiftKey && document.activeElement === first) {
			e.preventDefault()
			last.focus()
		} else if (!e.shiftKey && document.activeElement === last) {
			e.preventDefault()
			first.focus()
		}
	}
}

// Prevent body scroll when menu is open + manage focus
watch(isOpen, async (val) => {
	if (!import.meta.client) return
	if (val) {
		document.body.style.overflow = 'hidden'
		window.addEventListener('keydown', onKeydown)
		await nextTick()
		menuRef.value?.querySelector<HTMLElement>('a[href], button')?.focus()
	} else {
		document.body.style.overflow = ''
		window.removeEventListener('keydown', onKeydown)
		triggerRef.value?.focus()
	}
})

onBeforeUnmount(() => {
	if (import.meta.client) {
		window.removeEventListener('keydown', onKeydown)
		document.body.style.overflow = ''
	}
})
</script>

<template>
	<div class="flex">
		<!-- Trigger Button -->
		<button
			ref="triggerRef"
			@click="isOpen = true"
			:aria-expanded="isOpen"
			aria-controls="mobile-nav-menu"
			:aria-label="isOpen ? 'Close navigation menu' : 'Open navigation menu'"
			class="lg:hidden w-10 h-10 rounded-xl bg-black/5 dark:bg-white/5 flex flex-col items-center justify-center gap-1.5 transition-all hover:bg-black/10 dark:hover:bg-white/10 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
		>
			<div
				class="w-5 h-0.5 bg-zinc-600 dark:bg-zinc-300 rounded-full transition-all"
				:class="{ 'rotate-45 translate-y-2': isOpen }"
			/>
			<div class="w-3 h-0.5 bg-zinc-600 dark:bg-zinc-300 rounded-full transition-all" :class="{ 'opacity-0': isOpen }" />
			<div
				class="w-5 h-0.5 bg-zinc-600 dark:bg-zinc-300 rounded-full transition-all"
				:class="{ '-rotate-45 -translate-y-2': isOpen }"
			/>
		</button>

		<!-- Content -->
		<Teleport to="body">
			<Transition
				enter-active-class="animate__animated animate__fadeIn"
				leave-active-class="animate__animated animate__fadeOut"
			>
				<div v-if="isOpen" class="fixed inset-0 z-50 overflow-hidden">
					<!-- Backdrop -->
					<div class="absolute inset-0 bg-white/20 dark:bg-black/40 backdrop-blur-3xl" @click="isOpen = false" />

					<!-- Drawer -->
					<Transition
						enter-active-class="animate__animated animate__slideInRight animate__faster"
						leave-active-class="animate__animated animate__slideOutRight animate__faster"
					>
						<div
							v-if="isOpen"
							id="mobile-nav-menu"
							ref="menuRef"
							role="dialog"
							aria-modal="true"
							aria-label="Navigation menu"
							class="absolute right-0 top-0 bottom-0 w-full sm:w-[400px] h-full bg-white dark:bg-zinc-950 shadow-2xl p-8 border-l border-white/5"
						>
							<MobileMenuContent @close="isOpen = false" />
						</div>
					</Transition>
				</div>
			</Transition>
		</Teleport>
	</div>
</template>
