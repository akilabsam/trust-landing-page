// The only file you need to edit. See README.md.
window.TRUST = {
  // Direct link to the Android app file. The buttons download it straight to the phone.
  // Update this when you publish a new release.
  apk: 'https://github.com/akilabsam/trust-landing-page/releases/download/v1.0.0/application-004f7474-4f74-49e5-b2c9-729ed0bc1a04.apk',

  // Address of the live web app, e.g. 'https://app.example.com'. Once filled in, the buttons on
  // iPhone and iPad open it, because they can't install the Android file.
  webApp: '',

  // Leave empty until the app is in the store. Once filled in, the buttons on that kind of phone
  // open the store instead.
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
