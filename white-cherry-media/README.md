# White Cherry Media — Agency Website

Production-ready static website built with the exact color palette sampled from the **White Cherry Media** logo (`#A41A1B` Cherry Crimson, `#FBF7F4` Warm Ivory, `#F8ECEC` Soft Blush, `#191213` Espresso Ink).

## Files
- `index.html` — Main semantic landing page
- `styles.css` — Brand design tokens, layout, animations & responsive styles
- `config.js` — **Edit this single file** to update Instagram, LinkedIn, Gmail, stats, services, execution steps, or content niches
- `app.js` — Dynamic rendering, interactive 7-step pipeline, clickable niche tiles, and pre-filled Gmail inquiry flow
- `assets/white-cherry-logo-transparent.png` — Transparent crimson logo (light surfaces)
- `assets/white-cherry-logo-transparent-white.png` — Transparent white logo (dark footer)
- `assets/favicon.png` — Browser tab icon (`WC`)

## Quick Customization
Open `config.js` and replace the placeholder social links:
```js
socials: {
  instagram: {
    label: "Instagram",
    handle: "@your_real_handle",
    url: "https://instagram.com/your_real_handle"
  },
  linkedin: {
    label: "LinkedIn",
    handle: "Your LinkedIn Page",
    url: "https://linkedin.com/company/your-page"
  },
  gmail: {
    label: "Gmail",
    address: "your-real-email@gmail.com"
  }
}
```

Your creator network is intentionally kept private and is not displayed publicly anywhere on the site.

## Preview Locally
Double-click `index.html` to open directly in your browser — no build step or dependencies required.

## Free Hosting Options
Upload the folder directly to **Netlify Drop**, **Vercel**, or **GitHub Pages** to go live in minutes.
