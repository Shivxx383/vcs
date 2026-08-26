# NSI Static Analytics Test Site

Pure static 10-page site for Vercel. No Vite, no build step, no `/src/main.ts` dependency.

## Pages

- `/`
- `/about/`
- `/services/`
- `/pricing/`
- `/features/`
- `/blog/`
- `/case-study/`
- `/contact/`
- `/thank-you/`
- `/privacy/`

## Setup

Edit `config.js`:

```js
window.NSI_ANALYTICS_CONFIG = {
  siteId: 'NSI_YOUR_REAL_CODE',
  trackerUrl: 'https://your-public-tracker-url.com/nsi-analytics.js'
};
```

Deploy to Vercel as a static project. Build command can be empty. Output directory can be empty/root.
