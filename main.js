(() => {
  const config = window.TRUST;
  const all = (selector) => document.querySelectorAll(selector);
  const byId = (id) => document.getElementById(id);

  // Where the buttons go: this phone's store if the app is there, otherwise the web app.
  const ua = navigator.userAgent;
  const isAndroid = /Android/i.test(ua);
  const isIos = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const webApp = config.webApp.replace(/\/+$/, '');

  let target = webApp && { href: `${webApp}/register` };
  if (isAndroid && config.playStore) {
    target = { href: config.playStore, label: 'Get Trust on Google Play', note: '' };
  } else if (isIos && config.appStore) {
    target = { href: config.appStore, label: 'Get Trust on the App Store', note: '' };
  }

  if (target) {
    all('[data-cta]').forEach((link) => {
      link.href = target.href;
      if (target.label) link.textContent = target.label;
    });
    if (target.note !== undefined) all('[data-cta-note]').forEach((el) => (el.textContent = target.note));
  } else {
    console.warn('Set webApp in config.js: the buttons have nowhere to go yet.');
  }

  if (config.playStore || config.appStore) all('[data-prelaunch]').forEach((el) => (el.hidden = true));

  if (webApp) {
    byId('privacy').href = `${webApp}/privacy`;
    byId('privacy').hidden = false;
  }

  const topic = new URLSearchParams(location.search).get('for');
  if (topic && Object.hasOwn(config.headlines, topic)) byId('headline').textContent = config.headlines[topic];

  if (config.rating) {
    const { stars, count, source } = config.rating;
    byId('rating').textContent = `Rated ${stars} out of 5 by ${count} people on ${source}`;
    byId('rating').hidden = false;
  }

  if (config.reviews.length > 0) {
    config.reviews.forEach(({ quote, name }) => {
      const figure = document.createElement('figure');
      const text = document.createElement('blockquote');
      const caption = document.createElement('figcaption');
      text.textContent = quote;
      caption.textContent = name;
      figure.append(text, caption);
      byId('review-list').append(figure);
    });
    byId('reviews').hidden = false;
  }
})();
