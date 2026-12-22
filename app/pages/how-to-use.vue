<script setup lang="ts">
useSeoMeta({
	title: 'How to Use the Calculator - Lye.web',
	ogTitle: 'How to Use the Calculator - Lye.web',
	description:
		'Step-by-step guide on how to use the Lye.web soap making calculator. Learn about units, lye types, oils, concentration, and superfat.',
	ogDescription:
		'Step-by-step guide on how to use the Lye.web soap making calculator.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<div class="container mx-auto px-4 py-8 prose dark:prose-invert">
		<h1>How to Use the Calculator</h1>

		<section>
			<h2>1. Select Your Units</h2>
			<p>Choose your preferred unit of measurement (grams, ounces, etc.) for both oils and lye.</p>
		</section>

		<section>
			<h2>2. Choose Your Lye</h2>
			<p>
				Select whether you are using NaOH (Sodium Hydroxide) for solid bar soap or KOH (Potassium Hydroxide) for
				liquid soap. If you are making a hybrid soap, you can adjust the ratio.
			</p>
		</section>

		<section>
			<h2>3. Add Your Oils</h2>
			<p>
				Browse our extensive database of oils and butters. You can add them by weight or by percentage. The
				calculator will automatically adjust the total weight if you use percentages.
			</p>
		</section>

		<section>
			<h2>4. Set Concentration &amp; Superfat</h2>
			<ul>
				<li><strong>Water Concentration:</strong> Typical range is 2:1 to 3:1 (Water:Lye).</li>
				<li><strong>Superfat:</strong> Excess oil left in the soap for moisturizing properties. Standard is 5%.</li>
			</ul>
		</section>

		<section>
			<h2>5. Review &amp; Calculate</h2>
			<p>
				Review your recipe properties (Hardness, Cleansing, Bubbly, etc.) to ensure it meets your goals. The
				calculator provides immediate feedback on these properties.
			</p>
		</section>
	</div>
</template>
