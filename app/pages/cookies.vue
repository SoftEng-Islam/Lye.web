<script setup lang="ts">
useSeoMeta({
	title: 'Cookie Policy - Lye.web',
	ogTitle: 'Cookie Policy - Lye.web',
	description:
		'Lye.web cookie policy. Learn how we use cookies to save preferences and understand site usage.',
	ogDescription: 'Lye.web cookie policy.',
	ogImage: 'https://softeng-islam.github.io/Lye.web/og-image.png',
	twitterCard: 'summary_large_image',
})
</script>

<template>
	<div class="container mx-auto px-4 py-8 prose dark:prose-invert">
		<h1>Cookie Policy</h1>
		<p>Last updated: {{ new Date().toLocaleDateString() }}</p>

		<section>
			<h2>1. What Are Cookies?</h2>
			<p>
				Cookies are small text files that are placed on your computer or mobile device when you visit a website.
				They are widely used to make websites work more efficiently and to provide information to the owners of the
				site.
			</p>
		</section>

		<section>
			<h2>2. How We Use Cookies</h2>
			<p>We use cookies to:</p>
			<ul>
				<li>Understand and save user's preferences for future visits.</li>
				<li>
					Compile aggregate data about site traffic and site interactions in order to offer better site
					experiences and tools in the future. We may also use trusted third-party services that track this
					information on our behalf.
				</li>
			</ul>
		</section>

		<section>
			<h2>3. Types of Cookies We Use</h2>
			<ul>
				<li>
					<strong>Strictly Necessary Cookies:</strong> These are cookies that are required for the operation of
					our website.
				</li>
				<li>
					<strong>Analytical/Performance Cookies:</strong> They allow us to recognize and count the number of
					visitors and to see how visitors move around our website when they are using it.
				</li>
				<li>
					<strong>Functionality Cookies:</strong> These are used to recognize you when you return to our website.
				</li>
			</ul>
		</section>

		<section>
			<h2>4. Managing Cookies</h2>
			<p>
				Most web browsers allow some control of most cookies through the browser settings. To find out more about
				cookies, including how to see what cookies have been set, visit www.aboutcookies.org or
				www.allaboutcookies.org.
			</p>
		</section>
	</div>
</template>
