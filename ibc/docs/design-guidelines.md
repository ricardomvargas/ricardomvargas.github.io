# Design guidelines — new IBC Eindhoven website

> Status: **base implementation approved** (2026-12-04). All nine pages are built (see 7.1) and this document describes them. Open topics, such as the final hero, are listed in [Open questions](#10-open-questions).

The new site borrows its **structure and feel** from [desiringgod.org](https://www.desiringgod.org/), and its **content and identity** from the current [ibc-eindhoven.com](https://ibc-eindhoven.com/).

| Taken from Desiring God | Taken from the current IBC site |
|---|---|
| Minimalist style, white background, one accent color | The idea of a full-screen hero banner (designed from scratch) |
| Top bar with centered links | Google Maps mini map |
| Expandable menus: dropdown panel + side drawer | Photos of IBC people |
| Margins, paddings, type scale | All text content (it may be edited) |

What we do **not** copy from Desiring God: its logo, its brand red, its commercial fonts (Balto), its content types (books, podcasts, authors) or any of its assets.

---

## 1. Reference: what Desiring God does

### Header
- Fixed to the top, white, **63px** tall, with a light shadow at the bottom.
- **Logo** on the left (about 20px from the edge).
- **Nav links centered** across the full width. 15px text, `0 15px` padding, line height 63px, so each item fills the whole bar height.
- **Right side:** search icon and hamburger icon (IBC will have no search).
- **Active/open item:** a 2px accent-colored underline at the bottom of the bar.

### Expandable menus (two kinds)
1. **Dropdown panel** (the "Features ⌄" item). Clicking it opens a **full-width white panel** under the header. Items sit in a **2-column grid**. Each item has a small square icon/image, a title (16px), and a one-line description (13px, grey). The page behind is dimmed with `rgba(0,0,0,.4)`. The chevron flips up while the panel is open.
2. **Side drawer** (the hamburger). A **dark panel (`#252525`) slides in from the right**, about 280px wide, with a close "×" at the top right. Inside: big main links (about 17px, white), a small uppercase label row, featured items with a title, subtitle and thumbnail, and a short mission paragraph at the bottom. Thin dividers separate the groups. The page behind is dimmed.

### Layout and spacing
| Token | Value |
|---|---|
| Content container | `max-width: 1014px`, side padding `48px`, giving about 918px of content |
| Column gutter | 12px each side (24px total), growing to 15px on wide screens |
| Section top padding | 60px |
| Section title | 18px regular, `30px 12px 24px` padding, 20px bottom margin |
| Card title | 18px bold, line height 1.41 |
| Feature/hero title | 70px bold, line height 1 |
| Body | 16px / 24px |
| Small / meta | 13px / 19.5px, letter-spacing 0.195px |
| Footer | 60px top padding, 13px text |
| Tinted band | background `#f5f5f5`, 60px top padding |

### Colors
White page, text `#333` / `#3a3c3f`, light grey surfaces `#f1f1f1` / `#f5f5f5`, a dark drawer `#252525`, and **one accent color** (red `#c6000e`) used only for small things: the active underline, a section marker, and links on hover.

### Type
A sans serif (Balto) for the UI and headings, and a serif (Merriweather) for long text.

---

## 2. Design principles for IBC

1. **Quiet and readable.** Lots of white space, charcoal-on-white text, and photos carry the color.
2. **One accent color** (IBC orange), used sparingly. The rest of the brand palette stays out of the UI chrome.
3. **People first.** Real photos of the congregation, leaders and ministries, never stock photos.
4. **Visitor first.** "When and where is the service?" must be answerable within 5 seconds on any page.
5. **Light.** Static pages, at most 2 font families (free ones only), no sliders or page builders, lazy-loaded images and map.
6. **Mobile first.** Every page and component is designed and built for the smallest screen first, then enhanced for larger ones (see 5.1).

---

## 3. IBC brand (from the media team)

Source: *IBC Media Team Visual Identity 2026*, "Letters and colors".

### Brand palette

| Swatch | Hex | Name used here | Contrast on white | Web role |
|---|---|---|---|---|
| ⬤ | `#000000` | Black | 21:1 | Headings |
| ⬤ | `#4a4944` | Charcoal | 9.0:1 | Body text, dark surfaces (drawer, hero overlay). It is also the PDF's header-bar color. |
| ⬤ | `#0b2e72` | Navy | 12.7:1 | Extended palette |
| ⬤ | `#678b8b` | Teal grey | 3.7:1 | Extended palette |
| ⬤ | `#94a2bc` | Blue grey | — | Extended palette |
| ⬤ | `#cdcdcd` | Light grey | — | Borders, dividers |
| ⬤ | `#ffffff` | White | — | Page background |
| ⬤ | `#cfdf63` | Lime | 6.2:1 on charcoal | Accent **on dark backgrounds only** (the PDF puts lime titles on charcoal) |
| ⬤ | `#566419` | Olive | 6.5:1 | Extended palette |
| ⬤ | `#ddae22` | Mustard | 2.1:1 | Extended palette (never as text on white) |
| ⬤ | `#c46c2d` | Orange | 3.8:1 | **Main accent.** The PDF uses it for the "International Baptist Church" label. |
| ⬤ | `#732518` | Rust | 10.5:1 | Extended palette |
| ⬤ | `#660d51` | Plum | 12.1:1 | Extended palette |

How it maps to the Desiring God approach (white page, dark text, one accent):
- **Neutrals carry the UI:** white, black, charcoal and light grey.
- **Orange `#c46c2d` replaces DG's red** for small marks: the active-nav underline, the section-title bar, the hover arrow and focus rings. At 3.8:1 it fails WCAG AA for small text, so **orange text** (labels, links) uses the darker shade `#a3531c` (5.5:1).
- **Lime `#cfdf63`** is the accent on dark surfaces (drawer, hero, footer band), mirroring the PDF header.
- **The extended palette** (navy, teal grey, blue grey, olive, mustard, rust, plum) is not used for UI chrome. It may be used for ministry tags or illustrations, and it appears naturally in media-team graphics shown as images.

### Brand fonts

**Rule: the website uses free fonts only** (open license, e.g. OFL on Google Fonts), and they are self-hosted as WOFF2.

| Brand font | Style | On the website |
|---|---|---|
| **Monument Extended Ultrabold** | Wide, heavy grotesk | **Not used** (commercial license). It is replaced by **Archivo Expanded**: Archivo at `font-stretch: 125%`, weight 800, which is free (OFL) and has the same wide, heavy look. Used for page titles (h1, uppercase as in the PDF), later the hero text, and a few large numbers (the building fund amount, the Translations step numbers). |
| **Montserrat** | Geometric sans | **Used as is** (free, OFL) for everything else: nav, body, headings h2–h6, buttons, labels. One variable file covers weights 400–700; the site uses 400, 500, 600 and 700. |
| **Morganite** | Ultra-condensed display | Not used as web text. It is for media graphics only (posters, social posts). |
| **Halimun** | Handwritten script | Not used as web text. Media graphics only. |

This keeps the site at **2 web font families**: Archivo (display) and Montserrat (everything else). Both are self-hosted in `fonts/` (latin + latin-ext WOFF2) and declared in `styles/fonts.css`. Long text uses a line height of 1.7.

---

## 4. Design tokens

They are CSS custom properties in `styles/tokens.css`. Shared base styles (reset, skip link, `.visually-hidden`, scroll lock) live in `styles/base.css`.

```css
:root {
  /* brand palette (media team) */
  --ibc-black: #000000;
  --ibc-charcoal: #4a4944;
  --ibc-navy: #0b2e72;
  --ibc-teal-grey: #678b8b;
  --ibc-blue-grey: #94a2bc;
  --ibc-light-grey: #cdcdcd;
  --ibc-white: #ffffff;
  --ibc-lime: #cfdf63;
  --ibc-olive: #566419;
  --ibc-mustard: #ddae22;
  --ibc-orange: #c46c2d;
  --ibc-rust: #732518;
  --ibc-plum: #660d51;

  /* semantic color: components use these, never the brand vars directly */
  --color-bg: var(--ibc-white);
  --color-surface: #f5f4f2;              /* tinted bands */
  --color-border: var(--ibc-light-grey);
  --color-text: var(--ibc-charcoal);
  --color-heading: var(--ibc-black);
  --color-muted: #6b6a65;                /* meta, descriptions */
  --color-dark: var(--ibc-charcoal);     /* drawer, footer band, hero overlay base */
  --color-on-dark: var(--ibc-white);
  --color-accent: var(--ibc-orange);     /* underlines, bars, focus: non-text marks */
  --color-accent-text: #a3531c;          /* orange as text on light backgrounds (AA) */
  --color-accent-on-dark: var(--ibc-lime);
  --color-action: #a3531c;               /* accent buttons; white text 5.5:1 */
  --color-action-hover: #87441a;
  --color-overlay: rgba(0, 0, 0, 0.4);

  /* type */
  --font-display: "Archivo", system-ui, sans-serif;  /* with font-stretch: 125%; weight 800; h1, hero, big numbers */
  --font-sans: "Montserrat", system-ui, sans-serif;
  --text-xs: 0.8125rem;   /* 13px meta, labels */
  --text-sm: 0.9375rem;   /* 15px nav */
  --text-base: 1rem;      /* 16px body */
  --text-lg: 1.125rem;    /* 18px card + section titles */
  --text-xl: clamp(1.375rem, 1.5vw + 1rem, 1.75rem); /* 22px → 28px section headings */
  --text-2xl: clamp(1.75rem, 3vw + 1rem, 2.75rem); /* 28px → 44px page titles */
  --text-hero: clamp(2rem, 5vw + 1rem, 3.5rem); /* 32px → 56px; reserved for hero text (later version) */
  --tracking-meta: 0.012em;   /* ≈ 0.195px at 16px; not used yet */
  --tracking-label: 0.1em;    /* small uppercase labels */

  /* spacing (multiples of 6/12, like DG) */
  --space-1: 6px;
  --space-2: 12px;
  --space-3: 24px;
  --space-4: 36px;
  --space-5: 48px;
  --space-6: 60px;
  --space-7: 96px;

  /* layout */
  --container-max: 1014px;
  --container-pad: 16px;   /* mobile base; 24px from 480px, 48px from 768px (see 5.1) */
  --gutter: 12px;          /* 15px from xl */
  --header-height: 76px;   /* 84px from lg; logo name sits under the icon */
  --section-space: var(--space-6);  /* 60px; 96px (--space-7) from lg */

  /* motion */
  --ease-out: cubic-bezier(0.19, 1, 0.22, 1);   /* DG's ease */
  --duration: 400ms;       /* 0ms under prefers-reduced-motion */
}
```

Tokens that change with the screen size (`--container-pad`, `--header-height`, `--section-space`, `--gutter`, `--duration`) are overridden in `min-width` media queries at the end of `tokens.css`, so components just use the variable.

Rules:
- All spacing comes from the scale. Sections use `--section-space` for their top and bottom padding (60px, then 96px from `lg`).
- Anything positioned against the fixed header (page offset, anchor jumps, hero height, dropdown, sticky sidebars) uses `--header-height`, never a hard-coded value.
- Uppercase is used only for small labels (13px, `--tracking-label`, e.g. "SUNDAY SERVICE", "MINISTRY") and for display text in `--font-display`. It is never used for h2–h6, body text or nav links.
- Because Archivo Expanded is very wide, display titles need a smaller size than DG's 70px to fit the same space: the hero goes up to about 56px, and h1 on inner pages up to 44px. At 320px wide, titles must not overflow or break mid-word; check the longest words (e.g. "CHRISTIANITY").
- Photos are shown in color.

---

## 5. Layout

### 5.1 Responsive, mobile first

The site is fully responsive and is **built mobile first**: from the smallest screen up to the largest.

- **Base styles are for phones (320px and up).** Larger screens are added only with `@media (min-width: …)`. Do not use `max-width` media queries.
- **Breakpoints** (CSS variables can't be used in media queries, so use these exact values):

  | Name | Min width | What changes |
  |---|---|---|
  | base | 0 | 1 column, 16px side padding, header 76px, menu only in the drawer |
  | `sm` | 480px | 24px side padding, 2-column footer, newsletter field and button on one row, drawer 320px wide |
  | `md` | 768px | 48px side padding, 2-column grids (cards, visit block, statements, forms) |
  | `lg` | 980px | centered top nav and dropdown appear, header 84px, 3-column card grids, 4-column footer, 96px section spacing, sticky sidebars |
  | `xl` | 1270px | 15px gutters, nav centered across the full bar; content stays at most 1014px wide, while bands and hero stay full width |

- **Test widths:** 320, 375, 414, 768, 1024, 1280 and 1440+ px. There must be no horizontal scrolling at 320px.
- **Fluid type:** headings scale with `clamp()` (see the tokens), so they don't jump between breakpoints. Body text stays 16px.
- **Touch:** tap targets are at least 44×44px. Hover effects go inside `@media (hover: hover)`, so nothing depends on hover.
- **Images:** `srcset` + `sizes` written for the mobile case first, so phones download the small files. **(open)** Not done yet: the base implementation uses single image files until the original photos are available.
- **Order:** the mobile reading order is the HTML order. Wider layouts may rearrange columns visually, but must not change the meaning.

Pattern (BEM, mobile first):

```css
.container { max-width: var(--container-max); margin-inline: auto; padding-inline: 16px; }
@media (min-width: 480px) { .container { padding-inline: 24px; } }
@media (min-width: 768px) { .container { padding-inline: 48px; } }

.card-grid { display: grid; gap: var(--space-3); grid-template-columns: 1fr; }
@media (min-width: 768px) { .card-grid { grid-template-columns: repeat(2, 1fr); } }
@media (min-width: 980px) { .card-grid { grid-template-columns: repeat(3, 1fr); } }
```

### 5.2 Grid and sections

- **Container:** centered, `max-width: var(--container-max)`, padding `0 var(--container-pad)` (grows with the breakpoints above).
- **Grid:** 1 column on phones. Wider layouts use simple CSS grids per block, not a 12-column system. The common splits are 1fr/1fr (text + image, statements, visit), 3fr/2fr (text + aside) and 2, 3, 4 or 5 equal columns for cards.
- **Line length:** body text and intros run the full container width (no `65ch` limit). Only the centered call-to-action text (`.cta__text`) is capped at 65ch.
- **Section pattern** (`components/section/`):
  ```
  [section label 13px uppercase, muted]   (optional)
  [section title]                          [More →]   (optional, right-aligned link)
  [section intro]                                     (optional)
  [content]
  ```
  Every `.section__header` has a 3px orange bar on the left, at the viewport edge on small screens and just left of the content once the container stops growing, as DG does with "Recent".
- **Backgrounds alternate** between white and grey (`.section--surface`), starting with white after the hero. The page header on inner pages is white, so the first section after it is grey. Inner blocks that sit on a section (boxes, cards with a background) take the opposite color: grey on white sections, white on grey ones.

---

## 6. Components

Every component lives in `components/<name>/` and uses BEM (see `CLAUDE.md`).

### 6.1 Site header — `components/site-header/`
- Fixed, white, `--header-height`, bottom shadow `0 1px 3px rgba(0,0,0,.08)`.
- **Left:** the logo: the cross icon (`images/logo-black.png`, 30px tall, 36px from `lg`) with "IBC Eindhoven" underneath (15px, weight 600).
- **Center:** primary nav, centered, 15px, weight 500, padding `0 15px`, labels never wrap. More shows a small chevron that flips while open.
- **Right:** the hamburger, at every screen size (the drawer also holds the service info). **No search**: the site has no search feature.
- Current page, its More group, hover or open dropdown: a 2px `--color-accent` underline at the bottom edge of the item. The current link also has `aria-current="page"`.
- **Base (phones):** logo and hamburger only. The header is 76px tall.
- **From `lg` (980px):** the centered nav appears and the header is 84px tall. Up to `xl` the nav is centered in the space between logo and hamburger, so they never overlap.
- **From `xl` (1270px):** the nav is centered across the full bar width.

### 6.2 Dropdown panel — `components/nav-dropdown/`
- Opens on **click**, not on hover. It also opens with the keyboard (Enter/Space), closes with Esc and on an outside click, and sets `aria-expanded` on the trigger.
- Desktop only (from `lg`). On smaller screens the same links live in the side drawer.
- A full-width white panel below the header, with content inside the container, in a 2-column grid (`.nav-dropdown__list--three` for 3 columns if there are many items).
- Each item: a 40px square thumbnail + title (16px) + one-line description (13px muted). Until there are photos, the thumbnail is a placeholder: a charcoal square with two lime initials (CE, Tr, Mi, Pr).
- The only dropdown is **More**, with four items: Christianity Explored, Translations, Missions, Privacy Policy.
- The page behind is dimmed with `--color-overlay`. Animation: fade and slide down 8px, `--duration` with `--ease-out`.

### 6.3 Side drawer — `components/nav-drawer/`
- The hamburger opens a dark (`--color-dark`) panel from the right. It is full width at the base size and 320px wide from `sm`.
- Contents, top to bottom: close "×", the same links as the top nav (18px) with More as an accordion (`<details>`), a divider, a service info block (lime label "Sunday service", time, address, "Get directions"), and social links as text (Facebook, Instagram, YouTube, Spotify).
- Focus is trapped while open, Esc and the backdrop close it, and the page behind does not scroll.
- Below `lg` this drawer **is** the main menu. On pages inside More, the More group starts open and the current link is marked with `aria-current`.

### 6.4 Hero — `components/hero/`
**Designed from scratch for the new site.** Only the idea of a full-screen banner is kept from the current site.

**Version 1 displays one image only**: no text, buttons, overlay, slider or animation.

**What is built now (temporary):** one image, `images/ibc-website-cover.jpg` (1920×1080). It has text baked in, so the sides must never be cropped: the hero keeps the image's 16:9 shape, full width, capped at `100svh` minus the header. It is not full-screen on phones. **From `xl` (1270px) the hero is capped at `75svh`**, so it doesn't fill large screens (e.g. 2560×1440); this trims only the top and bottom of the image (`object-position: 50% 15%`), and the baked text, which sits in the vertical middle, stays visible.

**Target, once the photos exist (open):**
- Height `100svh` minus the header, full width, up to `lg`; from `xl` it is capped at `75svh` so it doesn't fill large screens. Use `svh` so mobile browser bars don't cut it off.
- The image has **one version per breakpoint from 5.1**, five files in total, loaded with `<picture>` so each viewport downloads only its own file:

  | Breakpoint | Viewport | File | Suggested size (px) | Shape |
  |---|---|---|---|---|
  | base | 0–479 | `hero-base` | 960 × 1700 | portrait |
  | `sm` | 480–767 | `hero-sm` | 1536 × 2048 | portrait |
  | `md` | 768–979 | `hero-md` | 1960 × 2000 | near square |
  | `lg` | 980–1269 | `hero-lg` | 2540 × 1600 | landscape |
  | `xl` | 1270+ | `hero-xl` | 2880 × 1620 | landscape |

  Sizes are 2× the top of each range, for sharp screens. Each version is cropped by hand so the people stay in frame, and `object-fit: cover` handles small differences in shape. Export each as AVIF with a WebP fallback.
- Markup, mobile first (BEM):
  ```html
  <section class="hero">
    <picture class="hero__picture">
      <source media="(min-width: 1270px)" srcset="hero-xl.avif" type="image/avif">
      <source media="(min-width: 980px)"  srcset="hero-lg.avif" type="image/avif">
      <source media="(min-width: 768px)"  srcset="hero-md.avif" type="image/avif">
      <source media="(min-width: 480px)"  srcset="hero-sm.avif" type="image/avif">
      <!-- same sources again as WebP -->
      <img class="hero__image" src="hero-base.webp" alt="…" fetchpriority="high">
    </picture>
  </section>
  ```
- The hero image is not lazy-loaded (`fetchpriority="high"`), because it is the first thing visitors see.

**Later versions (not in v1):** text over the image (church name, "Your Christian family away from home", mission line, "Plan your visit" button), using `--font-display` and a charcoal gradient overlay.

### 6.5 Page header — `components/page-header/`
Inner pages have no hero. They start with a white title block: section label, h1 in `--font-display` (uppercase, `--text-2xl`), an intro paragraph (`--text-lg`), and optionally a button (Christianity Explored) or an anchor nav (Ministries, Missions). A photo header is possible later.

### 6.6 Cards — `components/card/`
- Card grids: 1 column at the base size, 2 from `md`, 3 from `lg`. `--four` gives 4 columns from `lg` (missions on home). `--people` gives 2, 3 then 5 columns with smaller titles (leadership).
- **Ministry card** — a 4:3 photo, 18px bold title, 2-line description and a "Learn more →" link.
- **Person card** (`.card--person` 4:5, or `.card--square` 1:1): portrait, role or place as a small uppercase label, name (18px bold), and for missionaries a 2–3 line description and an optional website link.

### 6.7 Visit block + map — `components/visit/`
Appears on the home page only. It replaces the current "Join us for worship!" band.
- On a white band, near the end of the page (after Missions). **Base:** stacked, text first, then the map. **From `md`:** two columns:
  - **Left:** "Join us on Sunday", then a list: When (10:00), Where (address + "Get directions"), Language (the five translations + a link to /translations/), Kids, Contact (info@).
  - **Right:** **Google Maps mini map**, 4:3, rounded 0 (square corners, matching the minimal style).
- Map embed (from the current site):
  `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2485.363248739847!2d5.477144977144202!3d51.46984637180484!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c6d97dc1cefc2f%3A0x5c71e9e2153e6256!2sInternational%20Baptist%20Church%20Eindhoven!5e0!3m2!1sen!2snl!4v1737663869500!5m2!1sen!2snl`
- **Decided:** load the iframe directly, as the current site does, with `loading="lazy"`.
- The map is shown in color.

### 6.8 Forms — `components/form-field/`
The site has **only two forms**:
1. **Christianity Explored registration**, on its own page (`/christianity-explored/`): name, email, "How did you hear about the course?" (select), comments (optional), a privacy note and the submit button. 1 column, 2 from `md`. **For now submitting does nothing** (`christianity-explored/js/register-form.js` cancels it after browser validation) until open question 5 is answered.
2. **Newsletter sign-up**, in the footer (6.10). Its `action` is `#` until the provider is chosen (open question 4).

There are no contact forms, logins or comment forms; contact goes through the email links.

Field style: a label above the field (never placeholder-only), 16px text (stops iOS from zooming in), at least 44px tall, full width at the base size, square corners, 1px `--color-border` border that turns `--color-dark` on focus, error text below the field in `--color-accent-text`. Modifiers: `--select` (custom chevron) and `--textarea` (140px, resizes vertically). Once the forms are connected, they need a clear success message after submitting.

### 6.9 Buttons and links — `components/button/`
- Primary: solid `--color-dark` with white text. Square corners, at least 44px tall, 12px 24px padding, 15px weight 600.
- Secondary: 1px dark outline, filled on hover. Used for the closing calls to action.
- Accent: solid `--color-action` (`#a3531c`, the darker IBC orange) with white text, darker on hover (`--color-action-hover`). Used sparingly for the main call to action in a block: "Subscribe", "Give with Tikkie", "Register your interest", "Send registration".
- On dark (`--on-dark`): solid lime (`--color-accent-on-dark`) with charcoal text, white on hover. Used for the main call to action on dark bands ("Watch live on YouTube"). An optional `.button__icon` (inline SVG) sits before the label.
- Text link: "More →" in 13px with an arrow, as DG does. On hover the arrow shifts 4px and turns `--color-accent-text`.
- Focus ring: 2px `--color-accent` outline with a 2px offset (lime on dark surfaces).

### 6.10 Footer — `components/site-footer/`
- White, 60px top padding and 13px text.
- **Newsletter sign-up** at the top of the footer, on a `--color-surface` band with a border on top and bottom: a short line ("Get the weekly church email"), an email field and a "Subscribe" button. Stacked at the base size; field and button on one row from `sm`.
- Columns (1 at the base size, 2 from `sm`, 4 from `lg`): logo + mission line; **Explore**: links in the same order as the header (About, Statement of Faith, Ministries, Watch, Give, then the More items: Christianity Explored, Translations, Missions, Privacy Policy); **Contact** (address, info@); **Follow** (Facebook, Instagram, YouTube, Spotify).
- Bottom row: `© {current year} International Baptist Church Eindhoven · ANBI registered`. The year is filled in by `site-footer.js`, not hard-coded.

### 6.11 Content components
Small shared blocks, each in its own `components/<name>/` folder:

| Component | What it is | Used on |
|---|---|---|
| `statement` | Mission / vision pair: a 2px orange rule on top, small label, 18px semibold text. 2 columns from `md`. | Home, About |
| `media-text` | Image (3:2) + text side by side from `md`; `--reverse` swaps sides. | Home (pastor) |
| `feature` | Section with a large image across the content width (3:2, 16:9 from `md`), then text (3fr) + aside (2fr) from `lg`; the aside is sticky. | About (history, pastor), Ministries |
| `schedule` | "Ways to connect" box: orange top rule, label, list of name + when, optional contact email. Grey on white sections, white on grey ones. | Ministries, Christianity Explored |
| `quote` | Quote or Bible verse: 3px orange left rule, 18px italic, small uppercase citation. | About, Ministries, Home |
| `prose` | Running text: line height 1.7, paragraph spacing, list styles. No max width. | About, Statement of Faith, Ministries, Give, Missions, Christianity Explored |
| `toc` | Table of contents: collapsible on phones, sticky sidebar from `lg`, highlights the article in view (`toc.js`). | Statement of Faith |
| `anchor-nav` | Row of outlined jump links that wraps on phones. | Ministries, Missions |
| `pagination` | Previous / Next with "Page x of y" on phones; page numbers (first, last, current ±1, "…" for gaps) from `sm`. 44px square buttons, current page solid charcoal. `pagination.js` builds the markup; the page decides the link URLs. | Videos |
| `cta` | Closing call to action: label, title, text (65ch), button. Left-aligned, centered from `md`. | Home, About, Statement of Faith, Missions |

Page-specific blocks stay in the page's own `css/styles.css`, e.g. `home-live` (Home), `video-card` / `video-grid` (Videos), `give-method` and `give-fund` (Give), `ce-form` (Christianity Explored), `language` and `steps` (Translations), `missionary` (Missions), `policy` (Privacy Policy). If one is needed on a second page, move it to `components/`.

---

## 7. Site map and navigation

Centered top nav, 6 items:

| Nav item | Type | Contents |
|---|---|---|
| **About** | link | Who we are (welcome, mission, vision, history), pastor & leadership, link to the Statement of Faith |
| **Statement of Faith** | link | The 14 articles of faith |
| **Ministries** | link | One page with all ministries, reached by anchors |
| **Watch** | link | `/videos/`: past services from YouTube, paginated |
| **Give** | link | Ways to give, bank/Tikkie, building fund progress, ANBI reports |
| **More** | dropdown | Christianity Explored · Translations · Missions · Privacy Policy |

**"More"** is short, familiar (the current site uses it) and fits any future item **(confirm the name)**. There is no Home link (the logo goes home) and no Visit page or link: visit information lives on the home page and in the drawer. The site has no blog/articles.

Pages and URLs (lowercase-hyphen folders, per `CLAUDE.md`):

```
/home/                    home (served at / once hosted)
/about/                   who we are, history, pastor + leaders
/statement-of-faith/
/ministries/              one page: #men, #women, #fellowship, #kids, #youth, #serving
/give/                    includes #building-fund (replaces /fundraising/) + ANBI
/christianity-explored/   course info + registration form (#register)
/translations/            live translation links
/missions/                one page: #karoen-poot, #paul-ogutu, #annie-chikhwaza, #citykidz
/privacy-policy/
/videos/                  "Watch" in the nav: past services from YouTube, 20 per page (?page=N)
```

Dropped: login/register/account pages, all blog posts and all theme demo content (portfolio, testimonials, demo posts). Old URLs (`/fundraising/`, `/resources/privacy-policy/`, `/ibc-about`) need **301 redirects**.

### 7.1 Page outlines

Every page: header, drawer, `<main>`, footer. Each page has its own copy of the header, drawer and footer markup, so a change to them must be made on every page. Background colors follow 5.2 (W = white, G = grey).

**Home** (`home/`)
1. Hero (6.4)
2. W: Welcome: h1 "Your Christian family away from home", short text, Mission and Vision
3. G: Pastor: media-text with bio and quote, "Meet our pastor and leaders →"
4. W: Statement of Faith call to action
5. G: Ministries: 3 cards (men, women, fellowship) linking to the Ministries anchors, "All ministries →"
6. W: Kids & youth: 3 cards (Creche, Children's Church, Cross Life), "Classes and schedule →"
7. G: Missions: 4 person cards, "More about missions →"
8. W: Visit block + map (6.7)
9. Dark (`--color-dark`): Watch live (`home-live`): lime label "Live every Sunday at 10:00" with a pulsing dot, title, short text, a lime "Watch live on YouTube" button to the channel's `/live` URL (it shows the current or next stream) and a "Visit our channel →" link. Stacked on phones, text 3fr + actions 2fr from `md`. It closes the page, outside the white/grey alternation, right above the footer.

**About**: page header; W: mission and vision; G: history (feature); W: pastor (feature); G: leadership (people cards); W: Statement of Faith call to action (same text as home).

**Statement of Faith**: page header; G: TOC sidebar (240px from `lg`) + the 14 articles, verbatim; W: "Find your place" call to action to Ministries.

**Ministries**: page header with 1 Cor 12:4–7 and anchor nav; G/W alternating feature sections for Men, Women, Fellowship, Children, Cross Life youth, each with a schedule aside; W: Serving teams (6 cards with emails).

**Give**: page header; G: ways to give (during the service, Tikkie with QR, bank transfer) + ANBI with report links; W: building fund (text, then a full-width box with the gauge on the left and the amount and instructions on the right from `md`).

**Christianity Explored**: page header with a "Register your interest" button; G: about the course + course details box; W: registration form (6.8).

**Translations**: page header; G: language cards (flag, English and native name, "Listen live ↗" to the Kefas channel; 1, 2, 3 then 5 columns); W: "How it works", 3 numbered steps.

**Missions**: page header with anchor nav; alternating G/W profile per missionary (portrait capped at 300px because the source photos are small, side switches each time); G: "Pray, give and stay in touch" call to action.

**Videos** (`videos/`): page header with "Watch live on YouTube" (accent button) and "Visit our channel →"; G: "Services and sermons" with a count label ("1–20 of 83 videos"), a video grid (1, 2 from `sm`, 4 from `lg`, so 20 fills every row) and pagination. Each video card: 16:9 thumbnail with a duration badge, date label, sermon title (16px bold) and "speaker · passage", linking to YouTube in a new tab. The page number is in the URL (`?page=2`), so pages can be shared and Back works; changing page scrolls to and focuses the list heading. **(open)** The list is **mocked** (`videos/js/mock-videos.js`, coloured placeholder thumbnails per series) until it is connected to YouTube; the real data must keep the same shape (`id, title, series, speaker, passage, date, duration, url`).

**Privacy Policy**: page header with "Last updated" date; G: the policy, written for the new site (forms, newsletter, embedded map, outside links, GDPR rights).

---

## 8. Imagery

- Local images live in `images/` with lowercase-hyphen names: `ibc-website-cover.jpg`, `logo-black.png`, `logo-black-no-letter.png`, `donation.png` (Tikkie QR), `building-fund-gauge.png`, `karon-family.jpg` and the flags (`flag-netherlands.png`, `flag-brazil.png`, `flag-spain.png`, `flag-ukraine.png`, `flag-ukraine-alt.png`, `flag-iran-1964-1980.png`).
- All other photos are still **hotlinked** from the current site through `i0.wp.com`, sometimes with Photon crop parameters (e.g. `?crop=0,18,100,82&w=1500` removes text baked into the ministry images). They must be downloaded into `images/` before the old site goes away **(open)**. The same applies to the ANBI report PDFs.
- Use real IBC photos only: worship, people talking, kids, ministries, leaders and missionaries. The current site has: `pastor-auke-home.jpg`, `About_Pastor3.jpg`, the leadership portraits (`Alwin.jpg`, `Chris.jpg`, `Justin.jpg`, `Sarah.jpg`, `Joyce_new.jpg`), the ministry images (`mens-group-mini.jpg`, `women-home.jpg`, `creche-home-1.jpg`, `children-home.jpg`, `youth-home-1.jpg`, `other-ministries-home.jpg`) and the missionary photos (`karon-family.jpg`, `Paul-Ogutu-Mugshot.jpg`, `anne-home-1.jpg`, `Group-3.jpg`).
- Do not reuse the `*-with-text.jpg` images, because their text is baked into the image. Put the text in HTML instead.
- Use consistent crops: portraits at 4:5 or 1:1 and cards at 4:3. The hero needs 5 crops, one per breakpoint (6.4).
- Serve AVIF/WebP with `srcset`, use `loading="lazy"` below the fold, and give every image real `alt` text.
- Photos of children: only with parental consent, and preferably shot from behind or not showing faces.

---

## 9. Content fixes to make during migration

Done in the new pages:
- Typos: "bellow" (sentence removed), "Ukranian" → "Ukrainian". The text uses "Worshipping".
- `prayer@ibceindhoven.com` → `prayer@ibc-eindhoven.com` **(confirm the address works)**.
- Children's programme: the old 9:00 and 11:00 times are replaced by the single 10:00 service.
- Broken `/ibc-about` link replaced; the leadership list appears once; "Deacon (Facility)".
- Statement of Faith: the duplicate article number IV is now IX, and some Bible reference typos are fixed.
- Christianity Explored form: duplicate "Facebook" option removed.

Still to do or confirm:
- The cover image text says "WORSHIPING" (one P). Fix it in the next hero image.
- Cross Life age: home says "12+", Ministries says "12–16". **(confirm)**
- Juniors (4–8): is there both an English and a Dutch class at 10:00? **(confirm)**
- Remove the old "New website coming soon" page.

---

## 10. Open questions

### Decided
- **Tech stack:** plain HTML/CSS/JS for now. A minimal custom CMS will come later, so editable parts should be kept easy to isolate (e.g. content in clearly marked sections).
- **Map:** load the Google Maps iframe directly, as today.
- **Colors and fonts:** based on the IBC media team's visual identity (section 3). Fonts must be free: Archivo Expanded replaces Monument Extended, and Montserrat stays.
- **Hero:** designed from scratch. Version 1 shows one image only, in 5 versions (one per breakpoint).
- **Responsive:** fully responsive, built mobile first (5.1).
- **No search, no articles/blog, no announcement bar.** Only two forms: Christianity Explored (own page) and newsletter (footer).
- **Navigation:** About, Statement of Faith, Ministries, Watch, Give, More (Christianity Explored, Translations, Missions, Privacy Policy). No Visit page. Footer links follow the same order.
- **Section backgrounds** alternate white and grey (5.2). No max width on intros and prose.

### Still open
1. **Exact brand colors.** Confirm the hex values with the media team.
2. **Hosting/domain.** Where will it be deployed? `/home/` must be served at `/`, and old URLs (`/fundraising/`, `/resources/privacy-policy/`, `/ibc-about`) need 301 redirects.
3. **Photos.** Original high-resolution photos (the missionary photos are only ~300px wide), a hero photo that can be cropped for all 5 sizes, photos for the More dropdown thumbnails, and moving every hotlinked image and PDF into the project.
4. **Newsletter.** Keep MailerLite? The footer form posts nowhere until this is decided.
5. **Christianity Explored form.** Where should submissions go (email, a form service)? Until then submitting does nothing.
6. **"More" dropdown.** Confirm the name.
7. **Privacy policy.** Have the church review the new text, and name the newsletter provider and form service once chosen.
8. **Translations page.** Confirm that the Kefas broadcast opens in the browser without an app and starts with the service.
9. **Videos page.** How to connect to YouTube (Data API key in the browser, or a list built at deploy time), where the speaker and Bible passage come from (video title/description format).
