# VYNORA Labs website

Static site, no build step. Upload this whole folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages) with `index.html` as the entry page.

Preview locally: `npx http-server site -p 5190`

## Before going live

1. **Email.** Set to hello@vynoralabs.live.
2. **Contact form.** Without setup, the form opens the visitor's email app with the message filled in. To receive enquiries directly, create a form endpoint (for example a free Formspree form) and paste its URL into `data-endpoint=""` on `<form id="enquiry">`.
3. **Share image and domain.** `og.jpg` is a frame from the hero video. Once you have the domain, change `og:image` to the full URL (`https://yourdomain.com/og.jpg`) and add `<link rel="canonical" href="https://yourdomain.com/">`.
4. **Sample figures.** The UI mock-ups (dashboard, app screens, SEO chart) show sample numbers and sample client names (NOIR, Lotus). Swap them for real ones, or keep them as clearly illustrative.
5. **Social links.** None are on the page yet. Add them to the footer's Contact column when your profiles are ready.

## Files

- `index.html`: the whole page (CSS and JS inline; GSAP, ScrollTrigger and Lenis load from CDNs)
- `media/`: compressed background videos with poster images (about 5 MB total)
- `favicon.svg`, `og.jpg`, `robots.txt`
