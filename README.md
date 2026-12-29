# Choudhary Infocom Solution (CIS) website

Five-page corporate site built with React, Vite, Tailwind CSS, Framer Motion, React Router and Lucide icons.

## Run

```
npm install
npm run dev       # development server
npm run build     # production files in dist/
npm run preview   # serve the production build locally
```

## Structure

```
src/
  data/         company details, catalogue, images: edit content here first
  lib/          enquiry delivery, links, validation, motion presets
  hooks/        useForm, shared by both forms
  components/
    brand/      logo and circuit-trace graphics
    ui/         buttons, fields, photo, reveal, counter
    layout/     navbar, footer, floating buttons, per-page metadata
    sections/   larger blocks used by pages
  pages/        Home, About, ProductsServices, AmcSolutions, Contact
public/         logo.svg, logo-light.svg (text as outlines), favicon.svg
```

Colours, fonts, radii and shadows are tokens at the top of `src/index.css`.

## Needs configuration before launch

| Item | Where |
| --- | --- |
| **Photographs.** Current images are stock, loaded from the Unsplash CDN. They do not show CIS staff, premises or clients. | `src/data/images.js` |
| **Domain.** Add a canonical URL, `og:url`, a share image and a sitemap once the domain is known. | `index.html`, `public/` |
| **Client references.** Confirm that HUDCO and CSEB agree to be named. | `src/pages/AmcSolutions.jsx` |
| **Mission, vision and values.** Draft wording; CIS should approve it. | `src/pages/About.jsx` |
| **Hours and email.** Not supplied, so not shown. | `src/data/company.js` |

## Connecting a CRM or automation

Production builds post enquiries to the n8n workflow "CIS website enquiry" (`VITE_ENQUIRY_ENDPOINT` in `.env.production`). It saves the enquiry, alerts the owner on WhatsApp and answers `{ "ok": true, "id": "ENQ-W-..." }`. Only that answer shows the visitor "Enquiry registered". The dev server has no endpoint and runs the forms in demo mode.

Every form calls `submitEnquiry()` in `src/lib/enquiry.js`, and nothing else sends data. The payload is:

```json
{ "type": "AMC quotation request", "website": "", "source": "/amc-it-solutions", "submittedAt": "ISO date",
  "fields": [{ "key": "phone", "label": "Phone", "value": "..." }] }
```

Variables starting with `VITE_` are visible in the browser. Put CRM keys in a serverless function or backend, not here. That endpoint should also validate input and limit spam.

## Hosting

All routes must serve `index.html` so React Router can handle them.

- **Cloudflare Workers:** `wrangler.jsonc` serves `dist/` and falls back to `index.html` (`not_found_handling: "single-page-application"`). Build command `npm run build`, deploy command `npx wrangler deploy`.
- **Cloudflare Pages:** no rule needed. Pages falls back to `index.html` by itself when the build has no `404.html`.
- **Vercel:** `vercel.json`.
