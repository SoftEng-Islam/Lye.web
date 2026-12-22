<script setup lang="ts">
useSeoMeta({
	title: 'Safety & Disclaimer - Lye.web',
	ogTitle: 'Safety & Disclaimer - Lye.web',
	description:
		'Essential safety information for working with lye. Learn about required PPE, workspace safety, and first aid procedures for soap making.',
	ogDescription: 'Essential safety information for working with lye in soap making.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<div class="container mx-auto px-4 py-8 prose dark:prose-invert">
		<h1>Safety &amp; Disclaimer</h1>

		<div class="bg-red-100 dark:bg-red-900/30 border-l-4 border-red-500 text-red-700 dark:text-red-300 p-4 mb-8 not-prose">
			<p class="font-bold">CAUTION: WORKING WITH LYE IS DANGEROUS</p>
			<p>
				Sodium Hydroxide (NaOH) and Potassium Hydroxide (KOH) are highly caustic chemicals that can cause severe
				burns, blindness, and other serious injuries if mishandled.
			</p>
		</div>

		<section>
			<h2>Essential Safety Gear (PPE)</h2>
			<ul>
				<li>
					<strong>Eye Protection:</strong> Always wear chemical splash goggles. Regular glasses are NOT
					sufficient.
				</li>
				<li>
					<strong>Gloves:</strong> Wear chemical-resistant gloves (neoprene or nitrile). Latex may not provide
					enough protection for long exposure.
				</li>
				<li>
					<strong>Clothing:</strong> Wear long sleeves, long pants, and closed-toe shoes to protect your skin.
				</li>
			</ul>
		</section>

		<section>
			<h2>Workspace Safety</h2>
			<ul>
				<li>
					<strong>Ventilation:</strong> Work in a well-ventilated area. Lye fumes can be irritating to the
					respiratory system.
				</li>
				<li><strong>No Distractions:</strong> Keep children and pets away from the workspace.</li>
				<li>
					<strong>Materials:</strong> Use heat-resistant containers (stainless steel or heavy-duty plastic like
					HDPE or PP). NEVER use aluminum, as lye reacts with it to produce hydrogen gas.
				</li>
			</ul>
		</section>

		<section>
			<h2>First Aid</h2>
			<ul>
				<li>
					<strong>Skin Contact:</strong> Immediately rinse with plenty of water for at least 15 minutes. Remove
					contaminated clothing. Vinegar can be used to neutralize lye on surfaces, but water is best for skin.
				</li>
				<li>
					<strong>Eye Contact:</strong> Flush with water immediately for at least 15 minutes and seek medical
					attention.
				</li>
				<li>
					<strong>Ingestion:</strong> Do NOT induce vomiting. Drink water or milk and call a poison control
					center immediately.
				</li>
			</ul>
		</section>

		<section>
			<h2>Disclaimer</h2>
			<p>
				This calculator is a tool to assist in soap making. While we strive for accuracy, we cannot guarantee the
				results. Lye purity, oil properties, and measurements can vary.
			</p>
			<p><strong>ALWAYS:</strong></p>
			<ul>
				<li>Run your recipe through multiple calculators to verify lye amounts.</li>
				<li>Start with a small test batch.</li>
				<li>Test the pH of your final soap before use.</li>
			</ul>
		</section>
	</div>
</template>
