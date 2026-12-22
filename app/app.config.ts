export default defineAppConfig({
	theme: {
		primaryColor: '#ababab',
		mode: 'light',
	},
	store: {
		name: 'MeNow Shoes',
		region: 'egypt' as 'egypt' | 'global',
		currency: 'EGP', // or USD
	},
	// Use a function in a client override to replace the default array
	enabledPayments: [
		'card',
		'cod',
		'vodafone_cash',
		'instapay',
		'fawry',
		'valu',
		'card',
		'apple_pay',
		'google_pay',
		'paypal',
		'klarna',
	],
	features: {
		multiSeller: true,
		guestCheckout: true,
		sizeGuide: true,
	},
})
