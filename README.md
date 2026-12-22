# RISE Community Foundation website

A responsive, multi-page organizational website for RISE Community Foundation (RISE-CF), based on the supplied organization profile. The design uses the supplied RISE-CF logo and a locally stored community hero image, with brand-inspired navy, red and sunshine-yellow accents.

## Run locally

This is a static website with no build step or package installation required. From the repository root, start a static file server, for example:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Pages

- `index.html` — homepage with the organization overview and links into the dedicated pages.
- `about.html` — organization overview, profile context, vision, mission, motto, core values, strategic objectives and functional organization structure.
- `programs.html` — the seven program areas and the profile’s strategic objectives for service delivery, health, livelihoods, peacebuilding and humanitarian response.
- `approach.html` — guiding principles, implementation strategies, accountability and learning, and intended outcomes.
- `where.html` — the five-state initial geographic focus, target populations and partnership types.
- `contact.html` — Juba contact location, all listed email addresses and telephone numbers, and an email-client contact form.

## Assets and functionality

- `assets/rise-cf-logo.png` — logo supplied with the request.
- `assets/community-hero.jpg` — locally stored hero photograph.
- `styles.css` — shared modern design system (glass sticky header, arched hero imagery, card hover states, marquee ticker, gradient CTAs) and responsive page layouts.
- `app.js` — full-screen animated mobile navigation, smooth page-transition fades between pages, scroll-reveal animations with stagger, scroll progress bar, animated homepage counters, selectable state list on the Where page, dynamic footer year and email-client contact form. All motion respects `prefers-reduced-motion`.

The contact form prepares an email to `info@rise-cfssd.org` in the visitor's email app; it does not send or store form data on a server. Website copy distinguishes the profile's initial geographic focus and intended outcomes from confirmed current operations or achieved results.
