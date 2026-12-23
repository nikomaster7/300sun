# Website: decisions and checklist

Built following the master prompt (from another hostel project), adapted to 300sun. Design reference: pasaje94.com.

## Stack (prompt section 1)
- Hand-written HTML, CSS and JS, no framework and no site builder (option **c** of the prompt). No generator meta tags, and class names are specific to this project (`.route`, `.band`, `.figures`, `.ask`).
- Hosted on **Vercel** at https://300sun.com (project `300sun`), connected to GitHub: every push to `main` publishes automatically. `vercel.json` points it at `site/`.
- Fonts are self-hosted (Inter + Instrument Serif), so there are no calls to Google. That's why the footer can honestly say **"No cookies, no tracking"**, and why no cookie banner is needed.
- Two real languages: English at `/`, Spanish at `/es/`, with `hreflang`. English is the default because the main buyers are US cruise passengers.
- JSON-LD `TravelAgency` with the real phone number. No street address because there's no office; add one if that changes.
- Booking: the enquiry form **opens WhatsApp with the message already written** (service, date, people, ship, name). It works today, with no backend.

## Design (section 4), taken from pasaje94
- Off-white paper `#f5f5f3`, ink `#1a1a1a`, lots of air, thin rules, numbered index lists (like their exhibition list).
- One accent colour: **sun** `#e9a23b`, used only as a dot or fill (the logo is a small sun).
- Each section uses a different layout, so the page doesn't repeat one mould:
  hero (text + index, **no hero photo**) → walks (price card + timetable) → cruise (big serif promise + timeline) → paella (**dark band**, photo mosaic, ingredients list with the forbidden ones crossed out) → groups (big numbers) → courses (table rows) → why direct (split black/white) → about → FAQ → form.
- Personality details:
  - The hero shows **today's sunrise and sunset in Valencia**, calculated live (it's the "300 sun" idea).
  - **Presentation mode:** press **P** (or the footer button, or add `?present` to the URL) and every section becomes a full-screen slide; arrow keys move, Esc exits. This is how the site doubles as your presentation.

## Copy (section 2)
- Written from Nicolás, first person, with short lines and some colloquial ones.
- Local specifics throughout: Torres de Serranos, Water Tribunal on Thursdays at noon, 207 steps up the Micalet, Lonja UNESCO 1996, Mercado Central, horchata with fartons, the 1957 flood and the Turia park, Malvarrosa by tram 4/6 or bus 19, paella at lunch not dinner, ferraura and garrofó.
- The walks are described as **"private walks with a local"**, not "official guided tours", until the guide licence arrives (see market-research.md §4). Change that wording once you're licensed.

## Photos (section 3)
Real photos only. Nothing generated, nothing from stock. Until a photo is uploaded, its frame shows a small caption instead of a broken image.

Prepare each photo with:

```
tools/prepare-photos.sh <original.jpg> <folder> <name>
```

| Where | folder | name |
|---|---|---|
| Paella, big | paella | 300sun-valencia-paella-valenciana-1 |
| Paella, workshop | paella | 300sun-valencia-paella-valenciana-2 |
| Paella, served | paella | 300sun-valencia-paella-valenciana-3 |
| Hostel room | hostels | 300sun-valencia-hostel-habitacion-grupo |
| Hostel common area | hostels | 300sun-valencia-hostel-zona-comun |
| Hostel terrace | hostels | 300sun-valencia-hostel-terraza |
| San Nicolás church (Nicolás's own photo) | valencia | 300sun-valencia-iglesia-san-nicolas |
| Seafood paella lunch after a walk (Nicolás's own photo) | valencia | 300sun-valencia-paella-marisco-almuerzo |

**Photo rights (2026-10-05):** the paella workshop photos (`images/paella/`) belong to the company Nicolás works for; permission to use them is **still to be asked**. Nicolás's own photos come first on the walk pages (home EN/ES, /cruise/, /advisors/, the one-pager). If permission is refused, remove the `images/paella/` photos.
**Hostels (2026-10-05):** only the garden terrace photo is real and on the site (one wide photo in Groups, EN/ES). The storefront photo with the "u." sign and travellers with suitcases was **not used**: it looks AI-generated (rule: real photos only). Added the same day: shared bunk room, private room (for teachers), and an old-villa hostel facade cropped so the hostel's sign and name don't show. No hostel is named on the site. Copy: 200+ beds in shared rooms plus a few private rooms for teachers and group leaders. **Permission from the hostels to use these photos: Nicolás to confirm.**
**Faces:** never publish a photo of identifiable guests without their written OK (GDPR). The couple at the seafood paella is on hold until they agree.
**One look for all photos:** `python3 tools/prepare-photos.py <photo> <folder> <name>` resizes, applies the same edit (warmer, a bit more contrast and colour, lifted shadows, light sharpening) and strips location data. All current photos went through it on 2026-10-05.

## Nicolás to confirm (these are my assumptions in the copy)
- [x] Prices (confirmed 2026-10-08): **€50 an hour per group of up to 4**, so 3 h €150 / 4 h €200 / 6 h €300; each extra person **+€10 an hour**, up to 8 (3 h: +€30). Paella from €70 (raised from €65 on 2026-10-29). Keep €150 until there are 10–15 Google reviews, then consider €180. What fills the 4 h and 6 h walks is still to define with Nicolás
- [x] Payment (decided 2026-10-04, deposit lowered from €45 to €30 on 2026-10-08: a small amount is easier to trust): €30 deposit by PayPal link after booking; rest at the end of the walk in cash, Bizum or PayPal. Deposit refunded in full if cancelled 48 h+ before, or if the ship doesn't dock. PayPal Business account. No PayPal script on the site, so no CSP change.
- [ ] "I usually answer the same day"
- [x] "Hi, I’m Nico" section removed again on 2026-10-08 from home (EN/ES), /cruise and /advisors, to revisit later (Nicolás prefers not to present himself yet). **Changed 2026-10-05:** Nicolás now appears as "Hi, I'm Nico" with his photo at the City of Arts and Sciences (home EN/ES in place of the "20–30% vs 100%" block, /cruise/, /advisors/)
- [ ] Hostel photos show a room, a common area and a terrace. Change the list if a hostel has no terrace.
- [ ] Legal notice (aviso legal: name + NIF), required by the LSSI once the site is selling

## Decisions 2026-10-05: hooks for US clients
- **Euros only** (decided 2026-10-08, until Nicolás decides otherwise): the "≈ $" equivalences were confusing and are removed from the site, the advisors page and the one-pager. One line where prices show: "Prices are in euros. Your card or PayPal converts at the day’s rate." In person, Nicolás says the dollar figure of that day. (Before: dollar prices next to euros at ~1.15 $/€, 2026-10-05.)
- **Back-on-board promise** (cruise page band + FAQ, home cruise note EN/ES): "If we're ever running tight, I put you in a taxi to the cruise terminal and I pay the fare." Nicolás to confirm the wording.
- **/advisors/** page for US travel advisors (English only, like /cruise/; linked from both home footers): 10% commission on what the client pays (walk, extra people, paella; not tips, tickets, food), paid by PayPal or bank transfer within 7 days of the walk. Advisors identify themselves under "How did you hear about us?" in Cal.com. Nicolás to confirm the 10% and the 7 days.
- **One-pager PDF** for advisors: `site/advisors/300sun-travel-advisors.pdf` (US Letter, QR to /advisors/?utm_source=onepager). Source `tools/onepager/advisors.html`; rebuild with `tools/make-onepager.sh` after any price or wording change.

## Decisions 2026-10-05 (after ChatGPT's design review)
Applied: /cruise/ headline "See Valencia. Get back to your ship on time."; ship → taxi → walk → taxi → back on board strip; one in three jokes cut (kept the rude gargoyles); route times marked as approximate; "Hi, I'm Nico" replaces the commission comparison; /advisors/ leads with 10% + paid within 7 days and a "For your peace of mind" checklist.
Not now: blue buttons (palette option A, #174A55), new logo (concept: a small sun with 3 rays built from the "3"), more photos (list in next-session.md). Fonts stay Instrument Serif + Inter.

## Logo (2026-10-05)
Sun-3 symbol: the "3" from Instrument Serif, a little heavier, with three round rays pointing back to its waist (concept from a ChatGPT sketch, "classic" variant). Replaces the orange dot before "300sun" in every header and footer, the favicon and the one-pager. Files in `brand/` (symbol in sun, ink and paper; round avatar for Instagram/WhatsApp), site copy in `site/assets/img/`. Rebuild with `python3 tools/logo/make-logo.py`.

## Taxi from the port (2026-10-06)
Cruise guests no longer take a taxi from the rank on their own: they message Nicolás on WhatsApp and he books a taxi he trusts to pick them up at the terminal and bring them to Torres de Serranos. The guest pays the driver. Changed on home (EN/ES cruise note), /cruise/ (strip, step 2, FAQ) and /advisors/ (peace-of-mind list). **Nicolás: have one or two trusted drivers' numbers ready.**

## Agencies (2026-10-06)
Commission raised to **15%** (page, one-pager, sheet). /advisors/ now speaks to "travel advisors & agencies", with a commission table and a note that net rates with invoicing are coming. Each agency gets its own link `300sun.com/cruise/?ref=agency-name`: the ref travels to Cal.com as utm tags and in the booking notes ("Referred by travel advisor: …"), and is remembered while the visitor browses. Details and test link: `docs/agencias/como-funciona.md`.

## Removed (2026-10-06)
The Spanish/Italian online classes offer is off the home page (EN/ES): the note above the form and the form option. Bring back from git history if needed.

## Cruise port guide + FAQ structured data (2026-10-06)
- New page **/cruise-port/** (English, like /cruise): taxi I book, ship shuttle, taxi rank, city bus, with rough times and prices from cruiser reports (marked as such on the page), planning backwards from all-aboard, and 6 FAQs. Linked from /cruise (FAQ + footer) and the home cruise notes (EN/ES).
- **FAQ structured data** (schema.org FAQPage) on /cruise and /cruise-port, generated from each page's own FAQ by `python3 tools/faq-schema.py`. **Run it after changing any FAQ** on a page with the FAQ:BEGIN/END markers.

## SEO basics + paella page (2026-10-09)
- New pages **/paella/** and **/es/paella/** (twins, with `hreflang`): one page per service helps search. Text reuses what the home page already says. Booking is by WhatsApp, with no price beyond "from €65", because duration, place, schedule and diet options are not confirmed yet (see next-session.md). FAQ structured data was written by hand in the `faq-schema.py` format, because Python isn't installed on this computer; re-run the tool when it is.
- **`site/sitemap.xml`** and **`site/robots.txt`** added. Add every new page to the sitemap.
- **Titles kept under about 60 characters and descriptions under about 160**, so Google doesn't cut them: home EN/ES, /cruise/, /advisors/, /cruise-port/.
- Home (EN/ES) links to the paella page from the paella section; the /cruise/ footer link now goes to /paella/.

## 2026-10-09: speed and trust (after an outside review)
- **Photos:** every JPG has a WebP twin (quality 0.6, about 40% lighter overall: 7.7 MB → 4.6 MB for the whole set), served with `<picture>` and the JPG as fallback. Width and height are set on each photo so the page doesn't jump while they load.
- **Caching** (`vercel.json`): photos 30 days, fonts one year, styles and scripts one week. Before, the browser re-checked every file on every page view, which is slow on ship wifi.
- **Cruise page:** "shore excursion" added to the title and the opening line (what cruise passengers search for), and a "The terms, in plain words" block before the booking calendar. Every line in it was already promised elsewhere on the site.
- **Hidden fallback text** ("the calendar is almost ready") reworded. Visitors never saw it, but search engines and AI assistants read it and concluded bookings weren't open.
- **No face for now** (Nicolás, 2026-10-09): he may hire other people later and hasn't yet spoken with his employer about the groups side. Trust comes from the terms block, the back-on-board promise and, once they exist, Google reviews. When there is a team, a "who you'll meet" section with each person.
- **Illustrations (2026-10-09):** hand-sketch drawings in black ink with washes of the sun colour, made with ChatGPT from Nicolás's brief, style "Minimal". Originals and cut-outs in `marketing/illustrations/`. The cruise page shows five of them as the day's steps (ship, taxi, Torres de Serranos, paella, ship with clock) in place of the old text line. Also available: horchata and the market. Drawings are fine; photos stay real only. Left out on purpose: the "meeting point" sketch with a man wearing a badge (it suggested an official guide and put a face on the business).
- **Sketch captions (2026-10-11):** the step captions under the drawings were small italic Instrument Serif with "1." in orange; Nicolás found it childish next to the drawings. Now Inter 15px medium in ink (14px on phone), with the step number as a small orange label above ("01"…"05"), like the other labels on the site.
- **Booking box (2026-10-11):** before the Cal.com calendar opens, visitors now choose 3 h (€150), 4 h (€200) or 6 h (€300) on three cards; the card opens the calendar on that length (`duration=` in the Cal.com link). The calendar gets the site colours (paper ground, ink for the chosen day) through Cal.com's embed colour settings. The "Book your walk" button in the header now only scrolls to the cards. Also fixed: on the paella pages the booking script stopped with an error (no calendar there), which also stopped the scripts after it.

## Plan your walk (2026-10-14)
- New pages **/plan/** and **/es/plan/**: a questionnaire guests fill after booking, modelled on City Unscripted's "confirmation questionnaire". Two parts: the basics (name, date, people, kids' ages, who's coming, first time, cruise ship and all-aboard, pace, mobility, things to avoid, food, occasion, already planned) and 1–5 scales (main sights vs hidden corners, food & drink, history, art & architecture, local life, photos, planned vs spontaneous), plus "anything else".
- **The guide side is WhatsApp:** the button opens WhatsApp with a short summary (one line per answer, scales grouped). No server, nothing stored, no new domains in the CSP, no cookies. `noindex`, not in the sitemap: it's for booked guests.
- **The guide is named "300sun", not Nicolás**, on this page and in its WhatsApp message (decided 2026-10-14). The older home-page enquiry form still says "Hi Nicolás".
- **No guide portal for now** (2026-10-14): one guide, and Cal.com + WhatsApp already cover the guide side. A portal means logins, a database and guest data to protect. Revisit when hiring guides; Cal.com Teams gives each guide their own login and calendar first.
- Legal page (EN/ES) now says "the forms on this site" don't store anything.

## One page per service, one button (2026-11-05)
- Feedback from a software-engineer friend, plus Viator / City Unscripted as models: the visitor is lazy, too many words and choices cause decision fatigue, and in-page jumps (click Paella → scroll down, click a button → jump to a form) felt broken.
- **Priority:** 1) private walk, 2) paella, 3) group stays. The home page is now the headline plus two cards: a big walk card and a smaller paella card, each opening its own page. Group stays left the front page: one small link under the cards, plus header and footer.
- **New pages** /walk/, /groups/ (and /es/walk/, /es/groups/); /paella/ rewritten. Same layout on all three: photos, title, three short facts, one box with the price and one green "Book now". Details (stops, ingredients, questions) sit below, collapsed. Full descriptions go in the confirmation email, not on the page.
- **Walk booking:** 3 h is picked by default; Book now hides the page and shows the Cal.com calendar full width with a "Change" link (a checkout step, no scrolling). Paella and groups: Book now opens WhatsApp with date and people already written (paella shows the total, €70 × people, from).
- Phones: a bar with price and Book now stays at the bottom until the real box is on screen; the WhatsApp bubble is hidden on these pages so it doesn't cover the button.
- Removed from the home page: the 1-2-3 list, the cruise drawings, the long walk/paella/groups sections, the FAQ and the enquiry form. The cruise pages keep their own booking box for now.
- No face, as decided on 2026-10-09: the walk page uses San Nicolás and the seafood paella photo.
- **Cruise page (2026-11-05, Nicolás: "yes, same workflow"):** the old three length cards are gone. Same box as /walk/ (3 h picked, Book now), every Book now on the page opens the calendar step directly, sticky bar on phones. /cruise-port/ buttons now say Book now. Fixed: picking a length overwrote the length buttons with the price.
- **Calendar without the text (2026-11-05):** Cal.com's left panel (event description, duration, place, time zone) is hidden in the embed (`hideEventTypeDetails`); the length is already chosen on our page. Only the days and times show.

## English classes page (2026-11-05)
- **/ingles/**: a private page for Espanglishfun clients, so Nicolás can stop paying for espanglishfun.com. Espanglishfun's own colours and wordmark, no 300sun branding and no "partnership" line, so the two businesses don't mix. Not linked anywhere on 300sun, `noindex`, not in the sitemap: only people he sends the link to see it.
- Three plans as on the Espanglishfun flyer (Básico 13,50 €, Intensivo 12,50 €, Pro 11,50 € per 45-min class; Pro picked by default), Online / En persona, one button "Reservar clase gratis" that opens WhatsApp with plan and mode written. Packages can change per client; the page shows the defaults.
- Wordmark is typed in Inter for now; swap in the real Espanglishfun logo file when Nicolás sends it.
- **Book now always on screen (2026-11-05, b):** on phones a bottom bar with the price and Book now shows on every page (home, walk, paella, cruise) and never hides. Home's bar and every header button go to `/walk/?book`, which opens the calendar straight away (one tap from the home page). On phones the walk and paella pages start with title, price and Book now; photos come after. Five UX laws Nicolás sent: Fitts (big button, always in reach), Hick (one choice per page, 3 h preselected), Jakob (Viator/Airbnb-style bottom bar), proximity (price next to its button), Von Restorff (green is used only for Book now).
- **Click test (2026-11-05, c):** every button and link on every page tapped at phone and desktop size. Fixed: the paella bottom button jumped to the form, now it opens WhatsApp in one tap (date can be given in the chat); the header button on each page now books that page's own service (paella, groups) instead of always the walk; /groups/ and /ingles/ got the bottom bar too; /cruise-port/ buttons open the calendar straight away (`/cruise/?book`). Left as they are on purpose: the table of contents on the legal page, and /plan/ (needs a name before it sends; it's for guests who already booked).
- **Deploys were silently blocked 2026-10-11 → 2026-11-05:** commits signed with the Gmail address aren't linked to GitHub user nikomaster7, so Vercel's free plan skipped them all. Commits now use NIKO.ROMAN7@OUTLOOK.COM (CLAUDE.md updated). Nicolás (2026-11-05): always push live.
- **Drawings back on the home page (2026-11-05, Nicolás):** the five cruise-day sketches (ship → taxi → old town → food → back on board) sit between the headline and the cards, as "a little information at the start". Phones: one row you swipe sideways, so the cards stay near the top.

## Button and titles (2026-11-06, Nicolás)
- **Book now is light green** (#3ddc84) with dark green text (#0b2a17, contrast 8.7:1). White text on a light green fails WCAG (1.8:1), so the text is dark. Studies on button colour (Dmix red +34%, VWO red +5%, Monetate blue +9%) disagree on a "best" colour; what holds is contrast with the page and using that colour for nothing else (Von Restorff). Green is used only for Book now; the WhatsApp bubble keeps its darker green.
- **Uber-style button:** rounded 14px, bold, label and price in one button ("Book now · €150"); the price updates with the length (walk) or the number of people (paella total). On phones the bottom bar is one full-width button. The paella card on the home page uses a white outlined version, so the walk stays first.
- **Titles in Inter bold**, no serif or italic, on the home page, the cards and the service pages. The cruise and advisor pages still use the serif.
- Nicolás considered renaming the walk to "Private City Walk in Valencia with a Local", then kept the current title with "With a local" underneath.
- **Button states (2026-11-06, b, from Nicolás's style-guide references):** Book now has visible states: hover lifts and glows, focus shows a green ring, pressed sinks and darkens, disabled is grey, and after a tap a spinner shows for about a second. Borders are thin and tinted, not black: the picked length is mint with a green edge and a tick, form fields get a green ring when in use, cards have a soft edge and shadow, the walk card a green accent edge on the left.
- **Paella lasts 3 h** (Nicolás, 2026-11-06): shown on the paella page and the home card.
- **Home headline back in the serif with italic** ("Valencia gets about 300 days of sun a year. *Let's use a few.*"), Nicolás 2026-11-06. All other titles stay Inter bold.
- **Deep green Book now (2026-11-06, c):** the light green was too light. ChatGPT's audit (Nicolás pasted it) recommended #176B45 with white text (6.5:1; 6.0:1 against the page), hover #125638, pressed #0E4930. Same states and borders as before, in the deep green. The WhatsApp bubble is now white with a green icon, so Book now is the only filled green on the page. Paella note under the button says what happens: "Opens WhatsApp with your booking written. I confirm the day with the cook."
- **"We", not "I" (2026-11-06, Nicolás):** all pages now speak as the company: "A taxi we book for you", "we refund the deposit", "Our promise", "Hi, we’re 300sun" (was "Hi, I’m Nico"). WhatsApp messages now start "Hi 300sun" instead of "Hi Nicolás". Unchanged: the legal page (Nicolás Maldonado stays as the person responsible) and the advisors PDF one-pager.

## Valencia this week (2026-11-18, Nicolás)
- **Home headline:** "Valencia gets about 300 days of sun a year. *Let’s use a few on a city walk.*" (ES: "*Aprovechemos unos cuantos en un paseo por la ciudad.*"), so visitors know from the first line that we do city walks.
- **New page `/valencia-this-week/`, English only** (like /cruise and /cruise-port): ships in port, the 10 things worth your time, weather, port day tips, the walk at the end. Rebuilt every Monday by `tools/weekly-digest/digest.py` from `template.html` (edit the template, never the generated page). Linked from the home footer (EN and ES), /cruise and /cruise-port.
- **Same digest on a Telegram channel**, every Monday. Not daily: events don't change every day. Email newsletter later (needs consent and a privacy update).
- **Port Day Score, 0–100** (our version of Hacker News points): sources covering it 30, on a day a ship is in port 25, near the old town 20, free or cheap 15, people talking about it 10. Strikes and closures always make the list (60 minimum).
- **Sources:** VisitValencia, valencia.es, Valencia Secreta, au-agenda, Las Provincias, Levante-EMV, Valencia Plaza, Valenciaport, cruise schedule sites, the main venues and clubs. Claude searches only those sites. We summarise in our own words and link to the original; no copied text or photos. Que tal Valencia (Instagram) is not automatic: Instagram blocks it and its posts aren't ours to copy. Use it by eye.
- **The sell stays small:** one block at the end of the page and one line at the end of the Telegram post, with `?ref=this-week` / `?ref=telegram` to count bookings without tracking. Copy says "private walk with a local", never "guided tour".
- **Cost:** a few cents to about a dollar a week of Claude API (web searches plus text). Weather from Open-Meteo, free.
- **Sun line back on the home page (2026-11-18, Nicolás):** under the headline, EN and ES: today's sunrise, sunset and hours of daylight in Valencia (calculated in the browser), plus the average high / low for the month (approximate AEMET normals, in `300sun.js`).
- **Weather above the booking calendar (2026-11-18, Nicolás):** when someone opens the walk calendar, a strip shows the next 14 days in Valencia (high, low, sky, rain chance from 30%) and the usual temperatures for later dates. Cal.com runs in an iframe, so we can't read the day they pick; showing the next two weeks lets them choose with the weather in view. Data from Open-Meteo, only requested once the calendar opens, no cookies; added to the CSP (`connect-src`) and to the providers list on /legal (EN/ES).
- **Visible link to Valencia this week on the home page (2026-11-18, Nicolás):** under the sun line, EN and ES ("Qué pasa en Valencia esta semana… (en inglés) →"). The footer link alone was too hard to find.

## 2026-12-23: three fixes before looking for clients
- **Calendar always in Valencia time.** Cal.com converted times to the visitor's zone, so an American saw walks at 3:00–8:00am. The embed now sends `cal.tz=Europe/Madrid` and the line "All times are Valencia time." shows above it (EN/ES).
- **€30 deposit line back** under Book now on /walk/, /es/walk/ and /cruise/ (hidden on 2026-11-06 for a test).
- **"Valencia this week" hidden** until the weekly run works: links removed from both home pages, /cruise/ and /cruise-port/, out of the sitemap, temporary redirect to /cruise-port/. The page and the digest tool are kept.
