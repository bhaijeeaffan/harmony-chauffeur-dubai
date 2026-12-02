# HARMONY CHAUFFEUR — Luxury Chauffeur Service Dubai

An editorial, multi-page luxury mobility web application crafted for **HARMONY CHAUFFEUR** in Dubai, built with React, TypeScript, Tailwind CSS v4, and Motion.

## Key Features
- **Editorial Product-Launch Aesthetic**: Soft light-grey canvas (`#F1F1F2`), large rounded tiles (`32px–48px`), pastel accents (dusty blue `#8FA3BD`, sage mint `#7FBFAE`, silver `#C9CED6`), liquid pill-to-circle buttons, rotating circular play badge, and custom `"View ↗"` hover cursor.
- **Complete Multi-Page Experience**:
  - **Home**: Parallax floating hero car over giant lowercase geometric typography (`arrive.` / `elevate.` / `journey.`) with glassy color-swatch switcher, 3-card flagship fleet showcase, monospace `"Feel the comfort"` spec strip, asymmetric Bento grid with interactive `+` hotspots, 6 service cards, 3-step guide, testimonials slider, hotel partners, and final CTA.
  - **Fleet & Vehicle Detail**: Filterable & sortable 12-vehicle Dubai fleet (`All`, `Sedan`, `SUV`, `Van`, `Luxury`, `Electric`) with individual vehicle detail pages, color swatches, rate tables, and sticky booking panels.
  - **Services & Transparent Pricing**: Alternating editorial service cards and an 8-route UAE fixed-rate table (DXB, DWC, AUH, Downtown, Palm, Abu Dhabi, Al Ain, RAK).
  - **4-Step Booking Configurator**: Dubai Places autocomplete, live vehicle & extras pricing, validation, Card / Apple Pay / Pay-to-Driver options, and confirmation receipt with booking reference.
  - **Features, About, Journal (Blog), Contact & FAQ, Account (My Bookings), and Custom 404**.
- **Global Controls**: AED / USD live currency switcher, English / Arabic (`EN` / `AR`) toggle with full RTL layout support, Light / Dark charcoal mode, and lightweight member bookings dashboard persisted in `localStorage`.
- **SEO & Accessibility**: Local Dubai keywords, Open Graph & Twitter metadata, `LocalBusiness` / `TaxiService` Schema.org JSON-LD, semantic landmarks, focus rings, and `prefers-reduced-motion` support.

## Folder Structure
```text
src/
├── assets/images/        # Studio automotive & Dubai editorial photography
├── components/           # Navbar, Footer, FloatingActions, LiquidButton, CustomCursor, Modals
├── context/              # AppContext (routing, theme, EN/AR RTL, AED/USD, bookings)
├── data/                 # fleet.json (12 cars), services.json (6), routes.json (8), content.ts
├── pages/                # Home, Fleet, VehicleDetail, Services, Booking, Features, About, Blog, Contact, Account, 404
├── types/                # TypeScript domain definitions
├── App.tsx
└── index.css
```

## Run Locally
```bash
npm install
npm run dev
```

## Production Build & Lint
```bash
npm run lint
npm run build
```

## Deploy to GitHub Pages

Push to the `main` branch to build and deploy the site with the GitHub Actions workflow. The site is published at:

https://bhaijeeaffan.github.io/harmony-chauffeur-dubai/

The workflow configures Vite's base path for the repository URL; local development and builds continue to use `/`.
