<script setup lang="ts">
useSeoMeta({
	title: 'Soap Making Calculator',
	ogTitle: 'Lye Calculator - Calculate Lye & Water for Soap Making',
	description:
		'Calculate the precise amount of lye and water needed for your soap recipes. Free online soap making calculator with superfat control, NaOH/KOH support, and detailed soap properties.',
	ogDescription:
		'Free soap making calculator. Calculate lye amounts, water requirements, and superfat percentages for perfect soap every time.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<div class="calculator-view min-h-screen pb-12 overflow-x-hidden">
		<h1 class="sr-only">Advanced Lye Calculator for Soap Making</h1>

		<!-- Safety Disclaimer Banner at the top -->
		<div class="main-padding-x pt-8">
			<CalculatorSafetyDisclaimer />
		</div>

		<Transition appear enter-active-class="animate__animated animate__fadeInDown">
			<CalculatorRecipeOptions class="main-padding-x" />
		</Transition>

		<main class="main-padding-x mt-8">
			<TransitionGroup
				tag="div"
				class="lye-container"
				appear
				enter-active-class="animate__animated animate__zoomIn"
				move-class="transition-all duration-500"
			>
				<CalculatorAllOilsList key="all-oils" />
				<CalculatorOilProperties key="oil-props" />
				<CalculatorOilsList key="added-oils" />
				<CalculatorTotalRecipe key="total-recipe" />
				<CalculatorSoapProperties key="soap-props" />
			</TransitionGroup>
		</main>

		<CalculatorSubmitPrint class="main-padding-x mt-8" />
	</div>
</template>
