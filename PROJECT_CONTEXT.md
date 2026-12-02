# Tablig (`তাবলীগ` — `tablig.pages.dev`) — Full Application Context & Architecture

> **Maintenance Rule:** Whenever any feature, topic, layout, style, font, route, or component is added, modified, or removed in this codebase, **update this file (`PROJECT_CONTEXT.md`) in the same turn** so a fresh chat or contributor can read this single document and understand the exact current state of the application.

---

## 1. Overview & Product Rules

- **App Name:** তাবলীগ (`Tablig`)
- **Subtitle / Brand Domain:** `tablig.pages.dev`
- **Purpose:** A calm, clean, mobile-first bilingual (**Bengali default + English toggle**) public Tabligh reading website.
- **Strict Non-Goals (Do Not Add):**
  - No login, authentication, user accounts, or management/admin dashboard.
  - No backend database (all content is static, curated TypeScript data in `src/data/topics.ts`; only language preference is persisted client-side in `localStorage`).
  - No AI chat/assistant panels or LLM API calls.
  - No decorative pill badges, no thick left border stripes (`border-l-4`), no pulsing status dots, and no developer placeholder text like `"coming soon"` or `"content will be added here"`.
  - **Content Integrity Rule:** Do **not** invent Islamic/Tabligh essays, Hadith quotes, or body copy on empty topic pages (`gasht-etiquette`, `muzakarah-topics`) unless the user explicitly provides or requests the exact text.

---

## 2. Tech Stack & Runtime

- **Framework:** React 19 (`react`, `react-dom`) + TypeScript (`~7.0.2`) + Vite 8 (`vite`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`, imported via `@import "tailwindcss";` in `src/index.css`)
- **Icons:** `lucide-react` (`Menu`, `X`, `ArrowRight`, `ArrowLeft`, `ChevronDown`, `Download`, `Search`, `Phone`, `Copy`, `Check`, `MapPin`)
- **Dev & Build Commands:**
  - `npm run dev` — Vite dev server on port `3000`
  - `npm run build` — Production build (`vite build`)
  - `npm run lint` — TypeScript check (`tsc --noEmit`)
- **Database:** None required. Pure static SPA.

---

## 3. Visual Theme & Typography

### Color Palette

| Token / Usage                           | Hex                                 |
| --------------------------------------- | ----------------------------------- |
| Main Canvas Background                  | `#FAF8F4` (Warm Cream)              |
| Sidebar / Drawer Background             | `#F3EFE6` (Soft Cream)              |
| Card / Button Surface                   | `#FFFFFF` (Crisp White)             |
| Hairline Borders                        | `#E5DFD3`                           |
| Primary Accent (Emerald)                | `#0F5C43`                           |
| Active Sidebar Item Background          | `#E8F3EE` (`#0F5C43` semibold text) |
| Card Header Accent Bar Background       | `#F6FAF8`                           |
| Card Header Bottom Border               | `#D6E6DE`                           |
| Number Badge Background / Border / Text | `#E6F3EC` / `#9CC7B4` / `#0F5C43`   |
| Verified Source Box Background / Border | `#EAF5F0` / `#9CC7B4`               |
| Primary Text                            | `#1C2421`                           |
| Secondary / Muted Text                  | `#5A6560`                           |

### Typography & Fonts

- **Bengali (`lang="bn"`, default):** `"Kalpurush"` is loaded locally from `/public/fonts/Kalpurush-v0.258.woff2` via `@font-face` in `src/index.css` and preloaded in `index.html`, with `"Noto Sans Bengali"` and `"Plus Jakarta Sans"` as fallbacks.
- **English (`lang="en"`):** Controlled by `html[lang="en"]` in `src/index.css` using `--font-latin` (`"Plus Jakarta Sans"`, `"Noto Sans Bengali"`, system sans).
- **Number Localization:** `src/utils/formatters.ts` converts all displayed digits (card badges `০১`, `০২`... and numbered list items `১)`, `২)`...) to Bengali numerals when `lang === 'bn'`, and Latin digits (`01`, `02`, `1.`, `2.`) when `lang === 'en'`.

---

## 4. File Structure & Responsibilities

```text
/
├── index.html                  # HTML entry, <html lang="bn">, title/meta, PWA manifest/icons, font preload + Google Fonts
├── metadata.json               # App metadata (Name: "Tablig")
├── package.json                # Dependencies & scripts (dev/build/lint)
├── vite.config.ts              # Vite + React + Tailwind v4 + build-time SW precache injection
├── PROJECT_CONTEXT.md          # Single source of truth for app architecture & behavior (this file)
├── public/
│   ├── manifest.webmanifest    # PWA manifest (standalone, theme #0F5C43, bg #FAF8F4)
│   ├── sw.js                   # Offline-first Service Worker (precached shell/assets + SPA navigation fallback)
│   ├── icons/                  # PWA icons (icon.svg, icon-32.png, apple-touch-icon.png, 192, 512, maskable-512)
│   └── fonts/
│       └── Kalpurush-v0.258.woff2   # Locally hosted Kalpurush Bengali webfont (111KB)
└── src/
    ├── main.tsx                # React root mount + production Service Worker registration
    ├── index.css               # @font-face Kalpurush, --reading-scale var, @theme font vars, base rules, reduced-motion
    ├── App.tsx                 # Root state, clean path routing, PWA install prompt capture, layout shell
    ├── types/
    │   └── content.ts          # TypeScript types: Language, FontScale, TopicId, PageRoute, TopicData, TopicSection, etc.
    ├── utils/
    │   └── formatters.ts       # toBengaliDigits, formatNumber, formatBadgeNumber
    ├── data/
    │   ├── topics.ts           # TOPICS, VISIBLE_TOPICS (excludes hidden), TOPIC_MAP, and bilingual UI_COPY
    │   └── varsityContacts.ts  # VARSITY_DIRECTORY dataset & CONTACTS_UI_COPY (university coordinators)
    └── components/
        ├── Sidebar.tsx         # Desktop fixed sidebar (w-64) + Mobile drawer + optional Install App button
        ├── PageHeader.tsx      # Inline mobile burger button (40x40px) + page <h1> title
        ├── OverviewPage.tsx    # Initial landing view: 2-column grid of VISIBLE_TOPICS
        ├── TopicPage.tsx       # Topic detail view: intro, sections (static or collapsible), actionLink, prev/next nav
        └── VarsityDirectory.tsx # Searchable university contact cards with copy & tel: call actions
```

---

## 5. Layout, Navigation & Routing Behavior

### Routing & State (`src/App.tsx`)

- **Clean Path Routing (History API, no routing library):**
  - `/` → `'overview'` (default initial landing page)
  - `/<topic-id>` → opens the matching topic page if `<topic-id>` exists in `TOPIC_MAP`; legacy `#/<topic-id>` hashes are also recognized as fallback, and unknown paths fall back to `'overview'`.
  - Listens to `popstate` so browser back/forward buttons work seamlessly (and updates URLs via `window.history.pushState`).
  - Automatically updates `<title>` (`তাবলীগ — tablig.pages.dev` on overview, `<Topic> | তাবলীগ` on topic pages).
- **Language & Text Size Persistence:**
  - Language defaults to `'bn'`, saved in `localStorage` under `'tablig_language'`, syncing `document.documentElement.lang` (`"bn"` / `"en"`).
  - Reading text size (`fontScale`: `'sm' | 'md' | 'lg' | 'xl'`) defaults to `'md'` (`1`), saved in `localStorage` under `'tablig_font_scale'`, syncing `--reading-scale` CSS custom property (`0.9` / `1` / `1.14` / `1.28`) on `document.documentElement`.

### Sidebar & Mobile Drawer (`src/components/Sidebar.tsx`)

- **Desktop (`lg:` and above):** Fixed left sidebar (`w-64`, `bg-[#F3EFE6]`, right border `#E5DFD3`). Main content is offset by `lg:pl-64`.
- **Mobile / Tablet (`<lg`):**
  - **No separate white mobile top navbar.**
  - Instead, `PageHeader.tsx` renders a compact `40x40px` bordered burger menu button (`bg-white`, `border-[#E5DFD3]`, `rounded-lg`) inline directly to the left of the page `<h1>` heading, **fixed at the top** (`fixed top-0 left-0 right-0 z-20 h-16 bg-[#FAF8F4]/95 backdrop-blur-sm`) with `pt-20` on `<main>` so the burger button and page title never move even 1px while scrolling. (Resets to `lg:static` on desktop.)
  - Tapping the burger button opens a slide-over drawer (`w-72 max-w-[84vw]`) with backdrop click, close button, `Escape` key handler, and body scroll lock.
- **Sidebar Contents (Top to Bottom):**
  1. **Compact Brand Header (`px-4 py-3.5`):** Title (`তাবলীগ` / `Tablig`) + clickable subtitle (`tablig.pages.dev`). Clicking returns to the Overview page.
  2. **Text-Only Topic Navigation List:** Lists all `VISIBLE_TOPICS` (currently 5 visible; `varsity-contacts` has `hidden: true` until real phone numbers are added) **without icons**. Active item gets `bg-[#E8F3EE] font-semibold text-[#0F5C43]`. `"Overview"` is intentionally omitted from the sidebar list.
  3. **Footer Controls:** Optional `"অ্যাপ ইনস্টল করুন"` / `"Install App"` button (only rendered when browser `beforeinstallprompt` is active), 4-step reading text size selector (`ছোট` / `স্বাভাবিক` / `বড়` / `অতি বড়` or `Small` / `Normal` / `Large` / `XL`) directly above the 2-button language switcher (`বাংলা` / `English`). *(Note: The sidebar attribution/verification box is currently hidden from `Sidebar.tsx`, while `UI_COPY.verification` remains preserved in `src/data/topics.ts`.)*

---

## 6. Current Topics & Content State (`src/data/topics.ts`)

There are currently **6 topics** (in order):

|  Order   | `TopicId`          | Bengali Title     | English Title      | `collapsibleCards` | Content Status                                                                                                                                                                                                               |
| :------: | ------------------ | ----------------- | ------------------ | :----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1 (`০১`) | `six-sifat`        | ৬ সিফাত           | Six Sifat          |       `true`       | **Populated:** Opening intro card + 6 collapsible cards (`কালেমা`, `নামায`, `ইলম ও যিকির`, `ইকরামুল মুসলিমীন`, `তাসহীহে নিয়ত`, `দাওয়াত ও তাবলীগ`) with exact user-provided Bengali text & English translations.              |
| 2 (`০২`) | `gasht-etiquette`  | গাশতের আদব        | Gasht Etiquette    |      `false`       | **Awaiting Content:** 3 clean empty white cards (`০১`–`০৩`) with emerald number badges and clean whitespace (zero placeholder text).                                                                                         |
| 3 (`০৩`) | `muzakarah-topics` | মুজাকারার বিষয়   | Muzakarah Topics   |      `false`       | **Populated (Titles Index):** All 71 numbered Muzakarah topics (`০১ আমীর মানা` through `৭১ ইসলামিক পরিভাষা`) displayed in a clean 2-column grid of compact numbered cards.                                                   |
| 4 (`০৪`) | `fajr-bayan`       | ফজর বাদ বয়ান      | Post-Fajr Bayan    |      `false`       | **Populated:** Clean unnumbered card (`intro`) stating that presenting the Six Sifat verbatim is sufficient, plus an `actionLink` button (`৬ সিফাত পড়ুন` / `Read Six Sifat`) that navigates directly to `six-sifat`.         |
| 5 (`০৫`) | `maghrib-bayan`    | মাগরিব বাদ বয়ান   | Post-Maghrib Bayan |      `false`       | **Populated:** Clean unnumbered card (`intro`) noting that Maghrib bayan may be longer or detail one/more Sifat while staying strictly within the 6 Sifat, and must always end by returning to Dawah & Tabligh with Tashkil. |
| 6 (`০৬`) | `varsity-contacts` | ভার্সিটি যোগাযোগ | Varsity Contacts   |      `false`       | **Hidden (`hidden: true`) & Ready:** Searchable `VarsityDirectory` of 6 universities (`DU`, `BUET`, `JU`, `RU`, `CU`, `SUST`) with dummy numbers, copy buttons, and `tel:` call links; hidden from navigation until real numbers are supplied. |

_(Note: `talim-etiquette` and `principles-mashwara` were previously removed per user request.)_

---

## 7. Component & Data Rendering Rules

### `OverviewPage.tsx`

- Renders inline `PageHeader` (`তাবলীগ` / `Tablig`) + compact responsive 2-column grid (`max-w-3xl`, `grid-cols-1 sm:grid-cols-2 gap-2.5`) of all `VISIBLE_TOPICS` in `TOPICS`.
- Each compact card (`min-h-[54px] px-4 py-2.5`) displays an emerald numbered badge (`০১`–`০৫`), topic title, and a subtle `ArrowRight` icon.

### `TopicPage.tsx`

- Renders:
  1. `PageHeader` with the topic's `<h1>` title.
  2. **Expand / Collapse Toggle (when `collapsibleCards` is `true` and multiple cards exist):** Right-aligned `"সব খুলুন / সব বন্ধ করুন"` (`"Expand all / Collapse all"`) button. *(Font size controls remain solely in the sidebar footer.)*
  3. Optional `topic.intro` white card (used on `six-sifat`, `fajr-bayan`, and `maghrib-bayan`).
  4. List of `topic.sections` cards (typography scales smoothly via `var(--reading-scale)`):
     - **Heading-only index list (auto-detected when all sections have `heading` and no `groups`/`paragraphs`, e.g., `muzakarah-topics`):** Renders inside a single crisp white card (`rounded-xl border border-[#E5DFD3] bg-white`) as a compact, tightly spaced 1-column (mobile) / 2-column (`sm:`) hairline-divided index (`py-2.5 px-4`) with compact emerald number badges (`০১`–`৭১`).
     - **Collapsible (`collapsibleCards: true`):** Cards start collapsed by default (resetting when switching topics). Clicking a card header toggles its body via `aria-expanded`, rotating the right-side `ChevronDown` arrow (`180deg`). Collapsed headers are white (`hover:bg-[#F6FAF8]`); expanded headers get `bg-[#F6FAF8] border-b border-[#D6E6DE]`.
     - **Non-collapsible (`collapsibleCards` falsy):** Always expanded with the `#F6FAF8` header bar and `#D6E6DE` bottom border.
     - **Body structure:** Supports `groups` (each group separated by hairline `divide-y divide-[#E5DFD3]`, with `parts` containing emerald `label`, optional `body` paragraph, and optional localized numbered `items` list) or simple `paragraphs`. Empty cards render a clean `min-h-[112px]` whitespace block.
  5. Optional `VarsityDirectory` component when `topic.id === 'varsity-contacts'` (renders search bar + university contact cards with copy & `tel:` call actions from `src/data/varsityContacts.ts`).
  6. Optional `topic.actionLink` emerald CTA button below the cards (used on `fajr-bayan` → `six-sifat`).
  7. Bottom prev/next topic navigation bar (or back to `সকল বিষয়` / `All Topics` at the boundaries).

---

## 8. How to Extend or Modify the App

1. **Adding Text to Empty Topics (`gasht-etiquette`, `muzakarah-topics`):**
   - Edit their entries in `src/data/topics.ts` by supplying `heading`, `groups`, or `paragraphs` inside `sections` (and optional `intro` or `collapsibleCards: true`).
2. **Adding or Reordering Topics:**
   - Update `TopicId` in `src/types/content.ts`.
   - Update `TOPICS` in `src/data/topics.ts` (`order` controls displayed badge numbers `০১`–`০৬`).
3. **Updating University Coordinator Numbers:**
   - Edit `VARSITY_DIRECTORY` in `src/data/varsityContacts.ts`.
4. **Syncing Documentation:**
   - Update this `PROJECT_CONTEXT.md` file whenever any structural, topic, styling, or behavioral change is made.
