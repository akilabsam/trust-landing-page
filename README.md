# Trust landing page

Plain HTML, CSS and a little JavaScript. No build step: open `index.html` to view it.

## Before you publish it

Check that `apk` in `config.js` links to the latest Android release. The buttons download that file directly. After each new release, update the link.

## Put it online

`vercel.json` tells Vercel to serve this folder as is, with no framework and no build command. In the Vercel project, leave **Root Directory** empty. Every push to `main` deploys. Give this page your main address and the app its own, e.g. `example.com` and `app.example.com`.

If the app's address changes, update it in Supabase and Google too (steps 6 and 7 in `docs/DEV_GUIDE.md`).

## While the app isn't in a store

| Stage | What to set in `config.js` | What the buttons do |
|---|---|---|
| Now | `apk` | Download the Android app file |
| Web app is live | add `webApp` | iPhone and iPad open the web app's sign-up page, everyone else gets the download |
| On Google Play | add `playStore` | Android opens Google Play |
| On the App Store | add `appStore` | iPhone and iPad open the App Store too |

The "How do I install it?" answer disappears once a store link is set.

## Ads and posts

Add `?for=dinner`, `?for=trip` or `?for=rent` to the link so the headline matches what the person clicked. Edit the headlines in `config.js`.

## Quick split demo

The two phones in the opening section are drawn in `index.html` and styled in `demo.css`. `demo.js` plays them: what happens and when is the list of cues near the top. If the app's Quick split, Home or Approvals screen changes, update the copy here too.

It plays only while on screen and has a pause button. People who ask their device for less motion get a still of each step instead.

## Reviews and ratings

Add real ones to `rating` and `reviews` in `config.js`. Both stay hidden while empty.
