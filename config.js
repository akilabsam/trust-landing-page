// The only file you need to edit. See README.md.
window.TRUST = {
  // Address of the live web app, e.g. 'https://app.example.com'. Needed before you publish this page.
  webApp: '',

  // Leave empty until the app is in the store. Once filled in, the buttons on that kind of phone
  // open the store instead of the web app.
  playStore: '',
  appStore: '',

  // Message match: add ?for=trip to the link in an ad or post to show the headline it promised.
  headlines: {
    dinner: 'Split dinner with friends, without the awkward asking',
    trip: 'Split trip costs with friends, without the awkward asking',
    rent: 'Split rent and house bills, without the awkward asking',
  },

  // Real ones only. Both stay hidden while empty.
  rating: null, // { stars: 4.7, count: 120, source: 'Google Play' }
  reviews: [], // { quote: 'What they said', name: 'Who said it' }
};
