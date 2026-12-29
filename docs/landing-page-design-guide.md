# Landing page design guide (coflow.social)

> **New home page (Batel approved it on 2026-12-21).** The home page and `/how-it-works` are now
> built from `app/home3.css` (`co3-` classes, colour tokens on `.co3`), `components/home3/` and
> `lib/home3-copy.ts`. Its order is in §2 (changed 2026-12-29: one free sign-up button, a video tour, no 2027
> plan and no closing section). Buttons go to Studio's `/join` with the plan. `app/home.css`, `lib/home-copy.ts` and
> `components/home/` belong to the previous home page (the home page still takes its title and
> description from `lib/home-copy.ts`).
> Never add a code field or a waitlist back without Batel asking.

Read this before changing any page on coflow.social. It exists because a change once added a
block of different-looking content to the end of the home page, after the price, in another
font and another style. This file is how that does not happen again.

Code truth beats this file. Tokens: `app/globals.css` (all pages) and `app/home.css` (home only).
Product claims: `PRODUCT.md`. How to talk to Batel: `WORKING-WITH-BATEL.md`.

---

## 1. The page map. Put each thing on its own page

| Page | Job | File |
|---|---|---|
| `/` (home) | One story: see it, sign up for free, or pick a plan. Nothing else. | `app/page.tsx`, `app/home3.css`, `components/home3/`, `lib/home3-copy.ts` |
| `/how-it-works` | What is in the studio, in four parts | `app/how-it-works/page.tsx`, same files as home |
| `/pricing` | The four plans side by side | `app/pricing/page.tsx`, `components/home3/plans-table.tsx`, `lib/plans-table.ts` |
| `/guides` | What you can build + the guides. All explanatory and SEO content goes here. | `app/[locale]/guides/page.tsx` |
| `/guides/[slug]`, `/solutions/[slug]` | One article or one solution each | `components/discovery-page.tsx`, `lib/guide-content.ts`, `lib/discovery-content.ts` |
| `/academy` | Help centre | `app/academy/page.tsx` |

`app/[locale]/…/page.tsx` files re-export the page in `app/…`. The URL decides the language
(`/he/…`, `/en/…`). Edit the real page, not the re-export.

## 2. Home page contract (do not break)

Order is fixed: **top bar → hero (orb, headline, typed "Built for …" line, three picture cards, one free sign-up button) →
video tour → three steps → leads and clients → examples → plans → footer.**

- **After the plans comes only the footer** (2026-12-29). No links to Studio's `/build` or `/2027`
  on the home page or `/how-it-works`.
- The videos and their chapter times are in `lib/tour.ts`. The files are not in the repo.
- Do not add blocks, link lists, SEO text, FAQs or "what you can build" to the home page.
  They go on `/guides` (or a new page), and the home page links there from the footer only.
- Do not add a section by copying a class from another page. The home page is built only from
  `co3-` classes in `app/home3.css`. New home content, if Batel ever asks for it, is a new `co3-`
  section built like the existing ones, with its words in `lib/home3-copy.ts`.
- Home is one picture, not a document. Sections have a short heading, one lead line, and a
  drawn product screen. No headings of 28px with grey paragraph text underneath.

## 3. Every other page: how it is built

Every inner page is in the home page's design (Batel, 2026-12-23). Build it with
`components/home3/inner-page.tsx`, never with a menu or footer of its own:

```
<InnerPage closing>            top bar, glow, footer; `closing` adds the three start cards
  <InnerHero h1 sub />         index pages: orb, centred h1 (<b> marks the heavier words), one sentence
  <section co3-wrap co3-ipsec> h2 + co3-ipcards > co3-ipcard
  <article co3-wrap co3-doc>   reading pages: h1, co3-lede, then a co3-prose body
</InnerPage>
```

Reference implementations: `app/academy/page.tsx` (index), `components/discovery-page.tsx` (article),
`components/legal-page.tsx` (terms, privacy, accessibility). Styles: end of `app/home3.css`.

- `/how-it-works` ends with the plans; `/about` ends with `Closing`. Both use the same `TopBar` and `Footer`.
- `/for/[source]` (campaign landing pages) still uses the previous home design (`app/home.css`).
- `closing` is for pages that sell (guides, solutions). Not on legal pages, the help centre or the 404.
- Article pages are built by `DiscoveryPage`. Do not hand-build an article page.
- Exactly one `<h1>` per page.

## 4. Colour

- Light mode only. No dark variants.
- Paper `#fffdf9`, surface `#ffffff`, oat/band `#f7f2eb`, line `#ece4d8`, text cocoa `#3a2e28`,
  secondary text `#6e6058`.
- Two brand colours: butter yellow `#FBEEB9` (buttons, price tile, highlights) and blue `#4054F7`
  (the Coflow logo and "Coflow noticed" moments only). The gradient bridge goes on at most one
  element per page.
- The main button is cream with cocoa text (`.btn btn-lime`, round). **Never a black button,
  never a blue button.** One exception (Yuval, 2026-11-25): the button on the yellow Business plan
  card is blue with white text, because a cream button disappears on that card.
- Pink `#F29CC3` is the focus ring and "now" accent on home. Sage, apricot and brick are small
  status badges only.
- Use variables (`var(--color-…)`, `var(--hm-…)`). No new hex values in components.
- The variables named `lavender` and `lime` are old names. The values are yellow and blue. Read
  the value.

## 5. Type

- Hebrew: Heebo. Home headings weight 900, other headings 700-800, tight tracking.
- English: Red Hat Display on the home page, Geist elsewhere. Technical labels: JetBrains Mono
  (`.font-mono-label`).
- English words inside Hebrew text: `<span class="en">`.
- One font family per page. If a block looks like it has a different font, it is wrong.

## 6. Spacing and shape

- Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 56, 72, 96. Page width `.container-page`
  (1200px, 24px side padding, 32px from `md`).
- Home page section rhythm (160px / 180px, 104px / 112px on phones) is set in `home.css`.
  Leave it.
- Radii: cards 24px, buttons pill or 14px, price tile 40px.

## 7. Language

- Every string exists in Hebrew and English. Hebrew is written in Hebrew, not translated from
  English. Hebrew copy addresses a woman (לשון נקבה).
- RTL is the default. Use logical properties (`ms-`, `me-`, `ps-`, `pe-`, `text-start`,
  `insetInlineStart`), not left/right.
- Copy for a page lives in a content file (`lib/*-content.ts`, `lib/home-copy.ts`), never inline
  in a component.

## 8. Copy rules (settled)

- The category line is hers: **מערכת לניהול מותג עם AI**.
- Courses are live on every plan. Never write that they are in development.
- No AI-sounding copy: no em-dashes for effect, no slogans, no "not theory, real examples".
- No number goes into copy until someone has opened the source it came from.
- Product facts come from `PRODUCT.md` and the product code, not from what we wish were true.

## 9. Before you say "done"

1. `npm run build` passes.
2. Open the page in a browser, on a phone width and a laptop width, in Hebrew and in English.
   Look at the bottom of the page and at the seam between each pair of sections.
3. On the home page, only the footer comes after the plans.
4. One `<h1>`. All text in both languages. No new hex values. No new fonts.
5. `node --experimental-strip-types tests/discovery-smoke.mjs` passes (after a build).
6. Say what you changed in three lines. Do not merge on your own: Batel or Yuval approves the merge, because a merge
   to `main` is a production deploy.

---

## Paste this into ChatGPT (custom instructions or the first message)

```
You are working on the Coflow marketing site (coflow.social, repo coflow-marketing, Next.js,
Hebrew first, RTL). Before any change, read docs/landing-page-design-guide.md in the repo and
follow it exactly.

Hard rules:
1. On the home page, only the footer comes after the plans. Never add another block
   after the plans. Explanatory, SEO and "what you can build" content goes on /guides.
2. Build new pages from the existing skeleton (cream band + white cards, see
   app/[locale]/guides/page.tsx). Never invent a new style, font, colour or layout.
3. Home page sections use only co3- classes from app/home3.css.
4. Colours only from the tokens. Buttons are cream with cocoa text. No black or blue buttons.
5. Every string in Hebrew and English, written natively, in a content file, not inside the
   component. RTL logical properties only.
6. One h1 per page. Run the build and look at the page in a browser on phone and laptop widths
   before you say it is done.
7. If you are unsure where something belongs, ask. Do not put it at the bottom of the home page.
```
