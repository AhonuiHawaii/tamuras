# Tamura Super Market: design mockup

A design mockup of a website for **Tamura Super Market** (Waianae, HI). It is a prototype for reviewing the look and layout, not the live site. The current site is https://www.tamurasupermarket.com/, and the text and photos here were taken from it.

## 🧱 Stack

- Vue 3 (Composition API, `<script setup>`) + Vite
- Vuetify 4 (Material Design), Pinia installed but not used yet
- JavaScript, npm, ESLint

The mockup is meant to be served from Wix Lite, so it only uses what a static site can do: no server code, no server-side rendering, no database. Everything runs in the browser.

## 🚀 Run it

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build` (static build into `dist/`), `npm run preview`, `npm run lint`, `npm run lint:fix`.

## 🗺️ Pages

There is no router. `src/App.vue` reads the URL hash and shows the matching page. A new page is one `import` plus one line in its `views` list.

| URL | Page | File |
| --- | --- | --- |
| `#/` | Home | `src/views/Home.vue` |
| `#/about` | About Us | `src/views/about/About-Main.vue` |
| `#/about/careers` | Careers (job details open in a popup) | `src/views/about/About-Careers.vue` |
| `#/about/policies` | Store Policies | `src/views/about/About-Policies.vue` |
| `#/savings` | Weekly Savings (current ad) | `src/views/weekly/Weekly-Main.vue` |
| `#/rewards` | Tamura Ohana Rewards (with AppCard coupons popup) | `src/views/weekly/Weekly-Rewards.vue` |
| `#/deli/bento` | Bento Menu | `src/views/catering/Catering-Bento.vue` |
| `#/deli/events` | Event Catering Menu | `src/views/catering/Catering-Events.vue` |
| `#/deli/special-events` | Special Events Menus | `src/views/catering/Catering-SpecielEvents.vue` |
| `#/deli/schedule` | Daily Deli Schedule | `src/views/catering/Catering-DailySchedule.vue` |
| `#/contact` | Contact Us | `src/views/Contact.vue` |

Not built yet: the main Deli/Catering page (`Carering-Main.vue` is empty). `#/deli` shows Home.

## 📁 Project structure

- `src/App.vue`: page switching, header and footer
- `src/views/`: pages (`about/`, `catering/`, `weekly/`, plus `Home.vue` and `Contact.vue`)
- `src/components/`: shared pieces (`Header.vue`, `Footer.vue`)
- `src/plugins/vuetify.js`: the theme (colors), and `src/plugins/index.js`
- `src/assets/`: logo, collage background, menu and ad photos (`bento/`, `deli/`), Yelp logos
- `public/`: static files

## 🎨 Design notes

- Colors: primary teal `#27A8A8`, dark teal for headings, white page background, light grey cards with teal borders and no shadows. All colors are set in `src/plugins/vuetify.js`.
- Pages follow `About-Main.vue` (logo, teal title, intro, cards). Home has its own full-width collage hero.
- Built from Vuetify components, and responsive: the header collapses to a menu button below about 1280px.

## 📝 Things to know

- **Weekly ad:** to update it, replace the three images in `src/assets/` and change the dates at the top of `Weekly-Main.vue`.
- **Yelp rating:** the star count and the "171 reviews" on Home are typed in by hand (`yelp` at the top of `Home.vue`).
- **Contact form:** with no server, Submit opens the visitor's email app with the message filled in.
- **Still pointing at the current site:** the PDF downloads (ad, catering menus, application) are links to tamurasupermarket.com. They will break if the old site goes away, so add the PDFs to this project when you can.
- **Third-party content:** the Google map on Contact and the AppCard coupons popup on Rewards are embedded from their own sites.
