<script setup lang="ts">
useSeoMeta({
	title: 'Blog - Lye.web',
	ogTitle: 'Soap Making Blog - Lye.web',
	description:
		'Soap making tips, tutorials, and deep dives into the science of soap making from the Lye.web blog.',
	ogDescription: 'Soap making tips, tutorials, and science from the Lye.web blog.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<div class="container mx-auto px-4 py-8 prose dark:prose-invert">
		<h1>Soap Making Blog</h1>
		<p>Welcome to our blog! Here we share tips, tutorials, and deep dives into the science of soap making.</p>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8 not-prose">
			<div class="card bg-base-100 shadow-xl border border-base-200 dark:border-base-700">
				<div class="card-body">
					<h2 class="card-title">Cold Process Safety Guide</h2>
					<p>Learn the essential safety rules for making cold process soap at home.</p>
					<div class="card-actions justify-end">
						<button class="btn btn-primary btn-sm">Read More</button>
					</div>
				</div>
			</div>

			<div class="card bg-base-100 shadow-xl border border-base-200 dark:border-base-700">
				<div class="card-body">
					<h2 class="card-title">Understanding Superfat</h2>
					<p>What is superfat and how does it affect your soap?</p>
					<div class="card-actions justify-end">
						<button class="btn btn-primary btn-sm">Read More</button>
					</div>
				</div>
			</div>

			<div class="card bg-base-100 shadow-xl border border-base-200 dark:border-base-700">
				<div class="card-body">
					<h2 class="card-title">Common Mistakes</h2>
					<p>Avoid these common pitfalls when starting out.</p>
					<div class="card-actions justify-end">
						<button class="btn btn-primary btn-sm">Read More</button>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
