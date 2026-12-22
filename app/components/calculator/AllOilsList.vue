<script setup lang="ts">
import { ref, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useOilStore } from '~/stores/calculator'

const OilStore = useOilStore()
const { Oils } = storeToRefs(OilStore)

const searchForOil = ref('')

const filteredOils = computed(() =>
	Oils.value.filter(oil => oil.Name.toLowerCase().includes(searchForOil.value.toLowerCase())),
)
</script>

<template>
	<!-- Oils list Section -->
	<div class="lyeWidget group/widget">
		<div class="lye-head">
			<span class="lye-label">All Oils</span>
			<button
				v-tippy="{ content: 'Search and add oils to your recipe. Double click to add.' }"
				class="lye-help"
			>
				?
			</button>
		</div>

		<!-- Search -->
		<div class="relative w-full px-2 mb-4">
			<div
				class="flex items-center w-full px-4 h-11 rounded-2xl bg-white/5 border border-white/10 focus-within:border-primary/50 focus-within:bg-white/10 transition-all shadow-inner shadow-black/10"
			>
				<svg
					class="w-5 h-5 text-zinc-500 mr-3"
					xmlns="http://www.w3.org/2000/svg"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
					/>
				</svg>
				<input
					v-model="searchForOil"
					class="w-full bg-transparent outline-none text-sm font-medium text-zinc-800 dark:text-zinc-200 placeholder:text-zinc-500"
					type="text"
					placeholder="Search oils..."
					aria-label="Search oils"
				/>
			</div>
		</div>

		<!-- Oils -->
		<div class="OilsList w-full grow h-72 overflow-hidden rounded-2xl bg-black/5 dark:bg-white/5 border border-white/5">
			<PerfectScrollbar class="h-full w-full" :wheel-propagation="false">
				<TransitionGroup
					enter-active-class="animate__animated animate__fadeInUp animate__faster"
					leave-active-class="animate__animated animate__fadeOutDown animate__faster"
					tag="ul"
					class="p-2 space-y-2"
				>
					<li
						v-for="oil in filteredOils"
						:key="oil.Name"
						class="p-3 rounded-xl flex items-center gap-3 bg-white dark:bg-white/5 border border-black/10 dark:border-white/5 shadow-lg dark:shadow-sm hover:border-primary/40 hover:bg-white dark:hover:bg-white/10 hover:shadow-xl dark:hover:shadow-md cursor-pointer transition-all group/item"
						@click="OilStore.showTheInfo(oil)"
						@dblclick="OilStore.ClickedOil(oil)"
					>
						<button
							type="button"
							:aria-label="`Add ${oil.Name} to recipe`"
							class="w-8 h-8 rounded-lg flex items-center justify-center bg-primary/10 text-primary group-hover/item:bg-primary group-hover/item:text-primary-foreground transition-all shadow-inner"
							@click.stop="OilStore.ClickedOil(oil)"
						>
							<svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2.5"
									d="M12 6v6m0 0v6m0-6h6m-6 0H6"
								/>
							</svg>
						</button>
						<span class="text-sm font-medium text-zinc-800 dark:text-zinc-200 grow">{{ oil.Name }}</span>
						<div class="opacity-0 group-hover/item:opacity-100 transition-opacity">
							<svg class="w-4 h-4 text-zinc-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path
									stroke-linecap="round"
									stroke-linejoin="round"
									stroke-width="2"
									d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
								/>
							</svg>
						</div>
					</li>
				</TransitionGroup>
			</PerfectScrollbar>
		</div>
	</div>
</template>

<style scoped>
.OilsList :deep(.ps .ps__rail-x),
.OilsList :deep(.ps .ps__rail-y),
.OilsList :deep(.ps .ps__rail-x:hover),
.OilsList :deep(.ps .ps__rail-y:hover),
.OilsList :deep(.ps .ps__rail-x:focus),
.OilsList :deep(.ps .ps__rail-y:focus),
.OilsList :deep(.ps .ps__rail-x.ps--clicking),
.OilsList :deep(.ps .ps__rail-y.ps--clicking) {
	background-color: transparent !important;
	opacity: 1;
}

.OilsList :deep(.ps .ps__thumb-y) {
	width: 6px;
	background-color: color-mix(in oklab, var(--primary) 45%, transparent) !important;
	border-radius: 10px;
}
</style>
