# TODO — before launch

Internal checklist only. Nothing on this list should ever appear as text on
the public site — see README.md for the fuller narrative behind each item.

## Urgent, outside this codebase
- [ ] Resolve the `bocskaicukraszda.hu` domain situation (currently hosting
      unrelated casino affiliate content). Reclaim it, or launch on a new
      domain and update `app/layout.tsx` metadata once decided.

## Data gaps to close with the owner
- [ ] Confirm Nagymező utca phone number
- [ ] Confirm Garam utca exact address (sources conflict: 1044 vs 1047) and
      phone number, and its opening hours
- [ ] Get a real business email address (do not use `@bocskaicukraszda.hu`
      until the domain above is secured)
- [ ] Get a current ice cream flavor list (only a 2015 blog mention was
      found — too old to use)
- [ ] Get real founding/history details if the owner wants a fuller story on
      the About page (currently intentionally general)
- [ ] Get real pricing/process for custom & wedding cakes if the owner wants
      to publish one (currently phone-only by design)
- [ ] Get real legal entity details (company registration number, tax number)
      for the Privacy/Terms pages before they're treated as binding legal text
- [ ] Confirm whether all 4 locations are still actively trading (the
      Nagymező Facebook page showed "Closed now" with zero reviews as of the
      last check — worth a quick call to confirm)

## Before deploying
- [ ] Run `npm install && npm run build` for real (not possible in the
      sandbox this was built in — only static analysis was done)
- [ ] Replace `.ph-*` placeholder color blocks with real photography or the
      AI-generated images from `PHOTO-PROMPTS.md`
- [ ] Wire `components/ContactForm.tsx` to a real backend/email endpoint —
      it currently only shows a success state locally
- [ ] Wire `components/Configurator.tsx`'s inquiry to something real (email,
      CRM, etc.) — same situation
- [ ] Add `favicon.ico` and an OG share image to `/public`
- [ ] Decide on full English translation of page-body copy (currently only
      the UI chrome — nav, buttons, footer — is bilingual via `lib/i18n.ts`)

## Update — video & font integration
- [x] Real hero video added (`public/video/hero.mp4`, compressed from 38MB to
      ~8MB with ffmpeg, audio stripped since the tag is muted anyway)
- [x] Bebas Neue (Regular) self-hosted via `next/font/local`, set as the
      sitewide display/headline font (`--font-bebas`), replacing Fraunces
- [ ] **No true Bold cut of Bebas Neue was supplied** — only Regular. Bold
      weight sitewide is currently browser-synthesized (`font-bold` on a
      single-weight font triggers faux-bold). It reads fine, but if a real
      Bold/Black .ttf becomes available, drop it at
      `app/fonts/BebasNeue-Bold.ttf` and add a second `src` entry with
      `weight: "700"` in `app/layout.tsx` for a sharper result.
- [ ] Hero video is 1920px wide, ~8MB — fine for most connections, but
      consider an additional lower-res/mobile source or a `srcset`-style
      approach if analytics show a lot of slow mobile traffic.

## Update — QA pass (Gallery removal, image bug fix, header/hero contrast)
- [x] Hero video overlay significantly lightened — removed a double-stacked
      dark gradient that was making the counter/pastries barely visible;
      now only a light bottom-anchored scrim for text legibility
- [x] Gallery removed completely: route (`app/gallery/`), component
      (`components/GalleryGrid.tsx`), nav link, footer link, sitemap entry,
      i18n dictionary keys — verified zero remaining references
- [x] "Amit a legtöbben visznek haza" homepage section deleted entirely
      (markup, the `FeatureCard` helper function, and its now-dead
      `products`/`Image` imports)
- [x] Two products removed completely from `data/cakes.ts`: Kókusz tekercs,
      Mártott diós édes tea sütemény — confirmed no other file referenced
      them (data-only removal was sufficient)
- [x] **Root cause of the broken/placeholder product images found and
      fixed**: `app/cakes/[slug]/page.tsx` (related products) and
      `app/corporate/page.tsx` both had their own hand-rolled card markup
      that rendered the CSS placeholder unconditionally, ignoring the real
      `product.image` field entirely. Replaced both with the shared
      `ProductCard` component, which already had the correct fallback
      logic — also removes duplicated UI code.
- [x] Header logo enlarged (22px → 26px → 32px across breakpoints) and made
      bold/tracked; sized responsively so it doesn't overflow on small
      phones
- [x] Header text is now scroll-aware: white with a text-shadow while
      floating (transparent/gradient) over the hero or any page's dark
      top section, switches to dark chocolate once scrolled onto the solid
      warm-white bar — fixes a real contrast bug, not just a cosmetic one
- [x] Verified every remaining product (17/17) has a working, case-correct
      image path on disk

## Update — hero headline invisible (real bug, not just contrast)
- [x] **Root cause found**: `TextReveal` used `whileInView` (scroll-triggered
      IntersectionObserver reveal) for content that's above-the-fold and
      always visible on load — the hero headline (`Hero.tsx`) and every
      interior page's H1 (`PageHero.tsx`, used on 11 pages). Nested inside a
      parent with an actively scroll-linked `style` transform (the parallax
      `y`/`opacity`), the observer's first measurement can miss its window,
      leaving the words permanently stuck at their hidden `y: 110%` offset —
      genuinely invisible, not just low-contrast.
  - Added an `immediate` prop to `TextReveal`: switches from `whileInView`
    to `animate`, which fires unconditionally on mount. Correct behavior
    for hero/above-the-fold content regardless of the exact trigger
    mechanics — scroll-based reveals should never gate content the user
    hasn't scrolled to reach yet.
  - Applied `immediate` in both `Hero.tsx` and `PageHero.tsx`.
- [x] Also hardened the hero overlay: removed a `via-black/0` dead zone in
      the gradient that had *zero* darkening exactly in the vertical band
      where the headline sits — contrast now depends less on which video
      frame happens to be showing.
- [x] Strengthened the headline's text-shadow to a two-layer shadow (a tight
      near-opaque layer plus the existing soft blur) as defense-in-depth
      against bright video content, independent of the overlay fix.

## Update — bulletproof headline reveal + video on every page header
- [x] **TextReveal `immediate` mode rewritten to pure CSS** (`@keyframes
      word-reveal-in` + `.animate-word-reveal` in `globals.css`), replacing
      the Framer Motion `animate` approach from the previous fix. Reasoning:
      screenshots showed the title still missing on Üzleteink, Sütemények,
      and Péksütemény és kávé even after that fix, meaning the JS-timing
      risk wasn't fully eliminated. A CSS `@keyframes` animation runs the
      moment the element paints — no JS observer, no React/Framer mount
      race is possible. This is now the only mechanism for above-the-fold
      headline reveals.
- [x] **Looping hero video now plays behind every interior page's header**,
      not just the homepage — `PageHero` accepts a `hasVideo` prop; the 8
      dark-variant pages (Történetünk, Sütemények, Péksütemény és kávé,
      Üzleteink, Egyedi torta, Céges rendelés, Születésnapi/Esküvői torták)
      now pass `hasVideo={hasHeroVideo()}` and render the same
      `/video/hero.mp4`, muted/looped/autoplaying, with a matching overlay
      and text-shadow for legibility. The 4 light-background pages (GYIK,
      Adatvédelem, ÁSZF, Süti beállítások) intentionally keep the plain
      cream background — video behind dark text on a light page would
      break, not help, readability.

## Update — hero headline size, custom cursor removed
- [x] Hero headline (`text-hero` in `tailwind.config.ts`) reduced 20%
      (clamp 3.2rem→2.56rem / 9vw→7.2vw / 9.5rem→7.6rem), homepage only —
      PageHero's `text-display-1` on interior pages is untouched
- [x] Custom cursor removed entirely per feedback (`components/CustomCursor.tsx`
      deleted, import/usage removed from `app/layout.tsx`, the
      `cursor: none` rule removed from `globals.css` so the native browser
      cursor shows everywhere again) — also cleaned up all 17 now-dead
      `data-cursor-hover` attributes across 8 files that existed only to
      feed the removed cursor's hover-detection

## Update — real bilingual coverage (not just chrome anymore)
- [x] **Architecture**: added `components/T.tsx` — a tiny client component
      (`<T hu="…" en="…" />`) that lets Server Components (pages exporting
      `metadata`, which must stay server-rendered for SEO) show
      locale-reactive text without being converted into client components.
- [x] `PageHero` now takes `{ hu, en }` objects for `eyebrow`, `title`,
      `description`, and every `crumbs[].label` — resolved via
      `useLocale()` internally. Updated at all 12 call sites.
- [x] `data/locations.ts`: `tag` and `hours` are now bilingual (addresses
      are NOT translated — real street names/postal addresses stay as-is,
      matching normal practice). Fixed every consumer (homepage, Locations
      page).
- [x] `data/faqs.ts`: fully bilingual. Along the way, caught and fixed a
      real bug this would have introduced: `FaqAccordion` deduplicated
      question-groups using `new Set()` on the `group` field — that only
      works for strings. Once `group` became an object, every FAQ would
      have rendered as its own group. Fixed by keying on `group.hu` as a
      stable identity.
- [x] Fully translated: Hero (homepage video section, via `useLocale`
      directly since it's a client component already), homepage body,
      About, Cakes listing + product detail + related products, Menu,
      Locations, Contact + the contact form's labels/placeholders, FAQ,
      Corporate, Birthday Cakes, Wedding Cakes, Configurator (page +
      component), Privacy, Terms, Cookies, 404, `HeroScrollIndicator`,
      `ProductCard` ("Popular" badge + aria-label), `ProductDetail`
      (category labels, all UI copy), `CookieBanner`.
- [x] Verified with a text-node grep across every page/component — no bare
      Hungarian JSX text remains outside `<T>`/`useLocale()` on any of the
      touched files.

## What's still Hungarian-only (by design, not oversight)
- Product **names** (e.g. "Málnás túrótorta") — kept in Hungarian
  deliberately, matching how real bilingual bakery sites usually handle
  authentic dish names (not translated, same as keeping "Croissant" in an
  English menu).
- JSON-LD structured data (FAQ schema, LocalBusiness schema) — intentionally
  reflects the site's canonical `hu` language only, matching `<html
  lang="hu">`. This is normal SEO practice, not a gap.
- Real street addresses — not translated, they're proper nouns.
