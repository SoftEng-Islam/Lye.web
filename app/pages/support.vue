<script setup lang="ts">
import {
	Banknote,
	Bitcoin,
	Check,
	Coffee,
	Copy,
	CreditCard,
	Globe,
	Heart,
	Landmark,
	Smartphone,
	Wallet,
} from "lucide-vue-next";
import type { Component } from "vue";

const { support } = useAppConfig();

useSeoMeta({
	title: "Support Lye.web",
	description:
		"Support the development of Lye.web — the free lye calculator for cold process soap makers. Choose your preferred payout method.",
	ogTitle: "Support Lye.web",
	ogDescription:
		"Help keep Lye.web free — support via PayPal, crypto, bank transfer, and more.",
});

const iconMap: Record<string, Component> = {
	paypal: CreditCard,
	kofi: Coffee,
	buymeacoffee: Coffee,
	patreon: Heart,
	"github-sponsors": Globe,
	wise: Globe,
	revolut: Smartphone,
	cashapp: Banknote,
	venmo: Banknote,
	"bank-transfer": Landmark,
	"vodafone-cash": Smartphone,
	stripe: CreditCard,
};

function iconFor(id: string): Component {
	return iconMap[id] ?? Wallet;
}

const copiedId = ref<string | null>(null);

async function copyAddress(id: string, address: string) {
	try {
		await navigator.clipboard.writeText(address);
		copiedId.value = id;
		setTimeout(() => {
			copiedId.value = null;
		}, 2000);
	} catch {
		// clipboard unavailable
	}
}
</script>

<template>
	<div class="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
		<header class="text-center">
			<h1 class="text-3xl font-bold sm:text-4xl">Support Lye.web</h1>
			<p class="mx-auto mt-4 max-w-2xl text-zinc-600 dark:text-zinc-400">
				Lye.web is free, open source, and maintained in my spare time.
				If it saves you time in the soap room, consider supporting its
				continued development — every contribution helps.
			</p>
		</header>

		<section class="mt-10">
			<h2 class="text-xl font-semibold">Payout Methods</h2>
			<div class="mt-5 grid gap-4 sm:grid-cols-2">
				<div
					v-for="method in support.methods"
					:key="method.id"
					class="flex flex-col rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
				>
					<div class="flex items-center gap-3">
						<span
							class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary"
						>
							<component
								:is="iconFor(method.id)"
								class="h-5 w-5"
							/>
						</span>
						<h3 class="font-semibold">
							{{ method.name }}
						</h3>
					</div>
					<p
						class="mt-3 flex-1 text-sm text-zinc-600 dark:text-zinc-400"
					>
						{{ method.description }}
					</p>
					<div class="mt-4">
						<a
							v-if="method.url"
							:href="method.url"
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
						>
							Support via {{ method.name }}
						</a>
						<p
							v-else-if="method.details"
							class="rounded-xl bg-zinc-100 px-3 py-2 font-mono text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
						>
							{{ method.details }}
						</p>
						<span
							v-else
							class="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
						>
							Details coming soon
						</span>
					</div>
				</div>
			</div>
		</section>

		<section class="mt-12">
			<h2 class="text-xl font-semibold">Cryptocurrency</h2>
			<p class="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
				Send crypto directly to one of these wallets. Always
				double-check the network before sending.
			</p>
			<div class="mt-5 grid gap-4 sm:grid-cols-2">
				<div
					v-for="coin in support.crypto"
					:key="coin.id"
					class="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-zinc-800 dark:bg-zinc-900"
				>
					<div class="flex items-center gap-3">
						<span
							class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400"
						>
							<Bitcoin class="h-5 w-5" />
						</span>
						<div>
							<h3 class="font-semibold">
								{{ coin.name }}
							</h3>
							<p class="text-xs text-zinc-500 dark:text-zinc-400">
								{{ coin.symbol }} · {{ coin.network }}
							</p>
						</div>
					</div>
					<div class="mt-4">
						<template v-if="coin.address">
							<div class="flex items-center gap-2">
								<code
									class="min-w-0 flex-1 truncate rounded-xl bg-zinc-100 px-3 py-2 font-mono text-sm text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200"
								>
									{{ coin.address }}
								</code>
								<button
									type="button"
									class="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-300 text-zinc-600 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-800"
									:aria-label="`Copy ${coin.name} address`"
									@click="copyAddress(coin.id, coin.address)"
								>
									<Check
										v-if="copiedId === coin.id"
										class="h-4 w-4 text-emerald-500"
									/>
									<Copy v-else class="h-4 w-4" />
								</button>
							</div>
						</template>
						<span
							v-else
							class="inline-flex items-center rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
						>
							Wallet address coming soon
						</span>
					</div>
				</div>
			</div>
		</section>

		<footer
			class="mt-12 rounded-2xl border border-zinc-200 bg-zinc-50 p-5 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400"
		>
			<p>
				Thank you for supporting Lye.web. Questions?
				<NuxtLink
					to="/contact"
					class="font-medium text-primary hover:underline"
				>
					Get in touch
				</NuxtLink>
			</p>
		</footer>
	</div>
</template>
