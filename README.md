# 📘 QOSQO IT — Project Guide

> **Who is this for:** Anyone working on this project.

---

## 🛠️ Tech Stack

| Technology | Version | What it's for |
|---|---|---|
| Next.js | 16.1.1 | Core framework |
| React | 19.2.3 | UI library |
| TypeScript | ^5 | Type safety |
| next-intl | ^4.7.0 | Multilanguage support |
| Tailwind CSS | ^4 | Styling |
| Bootstrap / React Bootstrap | ^5.3.8 / ^2.10.10 | UI components |
| Framer Motion | ^12.30.1 | Animations |
| Nodemailer | ^8.0.1 | Sending emails from the contact form |
| Cloudflare Turnstile | — | CAPTCHA / bot protection on forms |
| Docker | — | Server deployment |

---

## 🗂️ What is this project?

This is the **QOSQO IT website**, built with **Next.js**. It has several pages, works in 3 languages (English, Spanish and German), and can be deployed to a server using Docker.

---

## 🚀 How do I run the project on my computer?

### Requirements
Before you start, make sure you have installed:
- **Node.js** (version 18 or higher) → https://nodejs.org
- **npm** (comes bundled with Node.js)

### Steps to get started

```bash
# 1. Install dependencies (only needed the first time)
npm install

# 2. Start the development server
npm run dev
```

Then open your browser and go to: **http://localhost:3000**

### Useful commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts the project in development mode (edit and see changes in real time) |
| `npm run build` | Builds the project for production (to deploy to a server) |
| `npm run start` | Starts the already-built project (production mode) |
| `npm run lint` | Checks the code for style errors |

---

## 📁 How is the project organised?

```
📦 qosqoit-nextjs/
│
├── 📁 content/               ← Blog posts (MDX files, organised by language)
│   └── blog/
│       ├── en/               ← English posts
│       ├── es/               ← Spanish posts
│       └── de/               ← German posts
│
├── 📁 messages/              ← ALL website UI text lives here (organised by language)
│   ├── en/en.json            ← English texts
│   ├── es/es.json            ← Spanish texts
│   └── de/de.json            ← German texts
│
├── 📁 public/
│   └── images/
│       ├── blog/             ← Hero images for blog posts
│       └── authors/          ← Author profile photos
│
├── 📁 src/
│   ├── 📁 app/               ← Website pages
│   │   ├── [locale]/         ← Magic folder that handles languages
│   │   │   ├── (main)/       ← Main pages of the site
│   │   │   │   ├── page.tsx              ← Home page (/)
│   │   │   │   ├── blog/                 ← Blog listing + individual posts
│   │   │   │   ├── managed-it/           ← IT Management page
│   │   │   │   ├── certified-erasure/    ← Certified Erasure page
│   │   │   │   ├── how-we-help/          ← How We Help page
│   │   │   │   ├── privacy-policy/       ← Privacy policy
│   │   │   │   ├── legal-notice/         ← Legal notice
│   │   │   │   └── disclaimer/           ← Disclaimer
│   │   │   └── (quiz)/       ← IT Health Check quiz section
│   │   │       └── health-check/         ← Quiz page
│   │   └── api/contact/      ← Code that handles the contact form
│   │
│   ├── 📁 components/        ← Reusable pieces of the interface
│   │   ├── layout/           ← Navbar, Footer and WebCare cookie banner
│   │   ├── sections/         ← Large sections for each page
│   │   │   ├── home/         ← Home page sections
│   │   │   ├── managed-it/   ← IT Management sections
│   │   │   ├── certified-erasure/ ← Certified Erasure sections
│   │   │   └── how-we-help/  ← How We Help sections
│   │   └── ui/               ← Small reusable components (buttons, cards, etc.)
│   │
│   ├── 📁 lib/
│   │   └── posts.ts          ← Blog engine — reads and parses MDX files
│   │
│   ├── 📁 assets/            ← Website images (logos, photos, icons)
│   │
│   ├── 📁 i18n/              ← Language system configuration ⚠️ DO NOT TOUCH
│   │   ├── routing.ts        ← Defines which languages are supported
│   │   ├── request.ts        ← Loads texts based on the active language
│   │   └── navigation.ts     ← Links and navigation with language support
│   │
│   └── 📁 constants/
│       └── surveyConfig.ts   ← Health Check quiz configuration
│
├── 📄 next.config.ts         ← Main Next.js configuration ⚠️ DO NOT TOUCH (without supervision)
├── 📄 .env.local             ← Secret variables (passwords, API keys) ⚠️ NEVER upload to Git
├── 📄 Dockerfile             ← For deploying to a server with Docker
└── 📄 tsconfig.json          ← TypeScript configuration ⚠️ DO NOT TOUCH
```

---

## 🌍 How does the language system work? (next-intl)

The site is available in **3 languages**: English (`en`), Spanish (`es`) and German (`de`).

The URL changes depending on the language:
- `https://qosqoit.com/en` → English
- `https://qosqoit.com/es` → Spanish
- `https://qosqoit.com/de` → German

### Where are the texts?

All visible texts on the site are in the `messages/` folder:

```
messages/
├── en/en.json   ← All English texts
├── es/es.json   ← All Spanish texts
└── de/de.json   ← All German texts
```

### How do I change a text?

1. Open the language file you want to edit (e.g. `messages/en/en.json`)
2. Find the text you want to change (use Ctrl+F to search)
3. Change the text **without modifying the quotes or colons**
4. **Important:** if you change a text in one language, change it in the other languages too

**Example** — to change the Hero title on the home page:

```json
"Home": {
  "Hero": {
    "title": "Your Remote IT",   ← Only change this text
    ...
  }
}
```

### How are texts used inside a component?

In `.tsx` files, texts are used like this:

```tsx
// 1. Import the hook
const t = useTranslations('Home.Hero');

// 2. Use the text
<h1>{t('title')}</h1>
```

This will display the correct text based on the active language.

---

## 📨 How does the contact form API work?

The file `src/app/api/contact/route.ts` is the backend endpoint that runs every time someone submits a contact form on the site.

### What it does, step by step

1. **Validates the CAPTCHA** — before doing anything, it sends the Cloudflare Turnstile token to Cloudflare to verify the user is not a bot. If it fails, the request is rejected immediately.
2. **Sanitizes the inputs** — it strips any HTML tags from the submitted fields to prevent malicious content from being sent.
3. **Connects to the mail server** — it uses the SMTP credentials from `.env.local` to connect to the mail server.
4. **Sends the email to Odoo** — it sends a formatted HTML email to `info@qosqo.odoo.com`, which is the Odoo CRM alias. When an email arrives there, Odoo automatically creates a new lead. The `replyTo` is set to the user's email so you can reply directly from Odoo.
5. **Returns a response** — if everything worked, it returns `{ success: true }`. If anything failed, it returns an error.

### Where do the emails go?

All form submissions are sent to **`info@qosqo.odoo.com`** — this is an Odoo email alias that automatically creates a new lead in the CRM pipeline. You do not need to check an inbox manually; leads appear directly in Odoo.

### Why do we send via SMTP instead of directly to Odoo?

Odoo's email alias (`info@qosqo.odoo.com`) only creates a lead automatically when it receives an email from a **trusted mail server**. If we sent the form data directly to the Odoo API, we would need to manage API authentication, tokens and Odoo-specific formatting. By sending a regular email through SMTP instead, Odoo picks it up like any other inbound email and creates the lead automatically — no custom integration needed. The SMTP server acts as the trusted middleman that Odoo already knows and accepts.

### How to test it locally

Make sure your `.env.local` has the correct SMTP credentials, then submit any contact form while running `npm run dev`. Check the terminal for errors — any SMTP or Turnstile issues will be logged there.

> ⚠️ Cloudflare Turnstile only works on domains registered in your Cloudflare account. Locally, the CAPTCHA may fail unless you use the Turnstile test keys provided by Cloudflare for development.

---

## 🔑 Environment variables (.env.local)

This file contains **secret information** that the project needs to function. It lives at the root of the project.

**⚠️ NEVER upload this file to Git or share it publicly.**

| Variable | What it's for |
|---|---|
| `SMTP_HOST` | Mail server for sending emails from the contact form |
| `SMTP_PORT` | Mail server port (usually 465) |
| `SMTP_USER` | Email account username (e.g. odoo@qosqoit.net) |
| `SMTP_PASS` | Email account password |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare CAPTCHA public key |
| `TURNSTILE_SECRET_KEY` | Cloudflare CAPTCHA secret key |

If someone clones the project without this file, the contact form **will not work**. Ask the project owner for the credentials.

---

## 🚫 Files you should NOT touch (without supervision)

These files control how everything works. Modifying them without knowing what you're doing can break the site:

| File / Folder | Why not touch it? |
|---|---|
| `src/i18n/` | Configures the entire language system. If it breaks, the site won't load. |
| `next.config.ts` | Main Next.js config. Contains important redirects from old URLs. |
| `tsconfig.json` | TypeScript configuration. No need to touch it. |
| `src/app/[locale]/` | The `[locale]` folder is "magic" — it's what makes language URLs work. Do not rename it. |
| `src/app/robots.ts` | Configuration for search engines (Google, etc.) |
| `src/app/sitemap.ts` | Site map for SEO. Updates automatically. |
| `.env.local` | Secret credentials. Never push to Git. |
| `Dockerfile` | For server deployment. Only touch if you know Docker. |

---

## 📝 How do I add or edit a page?

Each page on the site has **two parts**:

1. **The page file** at `src/app/[locale]/(main)/page-name/page.tsx` → The general structure
2. **The sections** at `src/components/sections/page-name/` → The visual parts of the page

If you want to **change content** (texts, titles), the safest approach is to edit the files in `messages/`.

If you want to **change the design** of a section, find the corresponding component in `src/components/sections/`.

---

## 📦 How is the site deployed to production?

The project uses **Docker** for server deployment. The `Dockerfile` is already configured.

```bash
# Build the Docker image
docker build -t qosqoit .

# Run the container
docker run -p 3000:3000 qosqoit
```

The project is set up with `output: 'standalone'` in `next.config.ts`, which means it generates an optimised, self-contained package ready to run on a server.

---

## 🌿 Branches & Deployment

The project uses **3 branches** that follow a specific order — always move changes in this direction:

```
develop  →  staging  →  main
```

| Branch | Purpose |
|---|---|
| `develop` | Where active work happens — bug fixes, new features, changes |
| `staging` | For testing before going live — **password protected** |
| `main` | Production — what real users see. Only merge here when fully tested |

**The rule:** never push directly to `staging` or `main`. Always start in `develop`, test in `staging`, then promote to `main`.

### ⚠️ Building new pages

When building a new page, always create a **separate branch** just for that page (e.g. `feature/new-page-name`). This way, if a bug appears in production while the page is still being built, you can fix the bug in `develop` and deploy it — without accidentally shipping the unfinished page.

```
feature/new-page  →  develop  →  staging  →  main
```

### Deployment

The site is deployed automatically via **Coolify**. Once a branch is merged, Coolify picks up the changes and deploys them — no manual steps needed.

---

## 🩺 How does the IT Health Check work?

The Health Check is an interactive quiz that evaluates a user's current IT setup across 10 questions and returns a score out of 100 with personalised feedback.

### Where are the files?

| File | What it does |
|---|---|
| `src/app/[locale]/(quiz)/health-check/page.tsx` | The page that renders the quiz |
| `src/components/healthCheck/HealthCheckManager.tsx` | The main component — controls all logic, views and state |
| `src/components/healthCheck/QuestionStep.tsx` | Renders a single question with its options and progress bar |
| `src/constants/surveyConfig.ts` | Defines the questions, their IDs and the points per answer |

### How is it structured?

The quiz has **4 views** that the user moves through in order:

```
intro  →  questions  →  results  →  contact
```

| View | What the user sees |
|---|---|
| `intro` | Title, description and start button (mobile only) |
| `questions` | One question at a time with 3 answer options |
| `results` | Score out of 100 with personalised feedback |
| `contact` | Contact form pre-loaded with the quiz answers |

On **desktop**, the intro and questions views are shown together on the same screen. On **mobile**, the quiz starts with a dedicated intro screen before showing the first question.

### How is the score calculated?

Each question has 3 options worth **10, 5 or 0 points**. With 10 questions, the maximum score is **100**.

```
Option 1 (best answer)  → 10 points
Option 2 (partial)      →  5 points
Option 3 (worst answer) →  0 points
```

At the end, the total score maps to one of 5 result categories:

| Score | Result key |
|---|---|
| 0 – 20 | `score_20` |
| 21 – 40 | `score_40` |
| 41 – 60 | `score_60` |
| 61 – 80 | `score_80` |
| 81 – 100 | `score_100` |

Each result key has its own title, message and bullet list — all defined in `messages/[lang]/[lang].json` under `HealthCheck.results`.

### How are the questions and texts organised?

The questions are split across **two files**:

**`src/constants/surveyConfig.ts`** — defines the structure (IDs and points, no text):

```typescript
{
  id: "q1",
  options: [
    { id: "1", points: 10 },
    { id: "2", points: 5 },
    { id: "3", points: 0 }
  ]
}
```

**`messages/[lang]/[lang].json`** — defines the actual text for each question and option:

```json
"q1": {
  "title": "Do you have regular backups of your important business data?",
  "options": {
    "1": "Yes, automatically and regularly",
    "2": "Sometimes, but not consistently",
    "3": "No, we do not have regular backups"
  }
}
```

The component links them together using the question `id` (e.g. `q1`) to look up the right translation.

### How do I modify the Health Check?

> 💬 **To change a question or answer text** → edit `messages/[lang]/[lang].json` under `HealthCheck.q1` through `HealthCheck.q10`. Do this for all 3 languages.

> 💬 **To change the result feedback** → edit `messages/[lang]/[lang].json` under `HealthCheck.results.score_20` through `score_100`.

> 💬 **To change the points for an answer** → edit `src/constants/surveyConfig.ts`. Change the `points` value for the relevant option. Remember the max score is the number of questions × 10.

> ➕ **To add a new question:**
> 1. Add a new entry to `surveyConfig.ts` with a new id (e.g. `q11`) and its 3 options with points
> 2. Add the question title and options text to all 3 language files in `messages/`
> 3. The quiz will automatically include it — no other changes needed

> ➖ **To remove a question:**
> 1. Delete the entry from `surveyConfig.ts`
> 2. Remove the corresponding key from all 3 language files
> 3. Note: removing questions changes the maximum possible score, which affects the result thresholds

> ⚠️ The score thresholds (20, 40, 60, 80, 100) are hardcoded in `HealthCheckManager.tsx`. If you add or remove questions and the max score changes, you'll need to update those thresholds manually to match the new scale.

---

## 💰 How does the Package Configurator work? (ChoosePackage)

The Package Configurator lets users build their own IT support package and get an estimated monthly price. At the end they can submit a contact form with their selection pre-loaded.

### Where are the files?

| File | What it does |
|---|---|
| `src/components/sections/managed-it/ChoosePackage.tsx` | Main component — controls all state, logic and steps |
| `src/components/sections/managed-it/ConfigurePackage/PackageCard.tsx` | The Essential / Professional selection cards |
| `src/components/sections/managed-it/ConfigurePackage/ServiceRow.tsx` | Each optional monthly service row (M365, management) |
| `src/components/sections/managed-it/ConfigurePackage/Addons.tsx` | One-time project add-on cards |
| `src/components/sections/managed-it/ConfigurePackage/Slider.tsx` | The employee count slider (1–50) |
| `src/components/sections/managed-it/ConfigurePackage/PriceBox.tsx` | The live price summary box |

### How is it structured?

The configurator has **4 steps** that the user moves through in order:

```
welcome  →  config  →  summary  →  form
```

| Step | What the user sees |
|---|---|
| `welcome` | Title and a "Get Started" button (mobile only) |
| `config` | Full configuration — slider, package selection, services and add-ons |
| `summary` | Price breakdown before submitting |
| `form` | Contact form with the selected package pre-loaded |

On **desktop**, the config and price summary are shown side by side on the same screen. On **mobile**, they are separate steps.

### How is the price calculated?

All prices are defined in a single `PRICES` object at the top of `ChoosePackage.tsx`:

```typescript
const PRICES = {
  PACK_ESSENTIAL: 29,        // € per user / month
  PACK_PROFESSIONAL: 39,     // € per user / month
  M365_BASIC: 6,             // € per license / month
  M365_STANDARD: 12,         // € per license / month
  M365_PREMIUM: 22,          // € per license / month
  M365_MANAGEMENT: 8,        // € per user / month
  ADDONS: {
    branding: 1499,          // € one-time
    asset: 999,              // € one-time
    website: 1999,           // € one-time
  },
};
```

The total is recalculated automatically every time the user changes anything. It adds up:

1. **Base pack** — number of employees × package price (Essential or Professional)
2. **M365 Licenses** — number of licenses × license tier price (Basic / Standard / Premium)
3. **M365 Management** — number of employees × €8 (only available on Essential; included free in Professional)
4. **Add-ons** — fixed one-time prices added on top

### ⚠️ How do I change a price?

This is the most important thing to understand — **prices live in two different places** depending on what type of price it is.

> 🔢 **Prices that are calculated (monthly)** → change them in `ChoosePackage.tsx` inside the `PRICES` object:
>
> ```typescript
> const PRICES = {
>   PACK_ESSENTIAL: 29,     // ← change here
>   PACK_PROFESSIONAL: 39,  // ← change here
>   M365_BASIC: 6,          // ← change here
>   ...
> };
> ```

> 🏷️ **Prices that are displayed as text on the cards** → change them in `messages/[lang]/[lang].json` under `PackageConfig`:
>
> ```json
> "PackageConfig": {
>   "essential": {
>     "price": "€29 / user / month"   ← change here (display only)
>   },
>   "professional": {
>     "price": "€39 / user / month"   ← change here (display only)
>   }
> }
> ```

> ⚠️ **If you change a monthly price, you must update it in BOTH places** — the `PRICES` object (used for the actual calculation) and the `messages/` files (used for what is shown on the card). If you only change one, the number displayed and the number calculated will not match.

> 🏷️ **Add-on prices** are hardcoded directly in `ChoosePackage.tsx` as strings passed to the `Addons` component AND in the `PRICES` object. Both must match:
>
> ```typescript
> // The string shown on the card:
> <Addons price="€1499" ... />
>
> // The number used for the calculation:
> ADDONS: { branding: 1499 }
> ```

### Summary of where each price lives

| Price | Where to calculate | Where to display |
|---|---|---|
| Essential pack (€29/user) | `PRICES.PACK_ESSENTIAL` in `ChoosePackage.tsx` | `PackageConfig.essential.price` in `messages/` |
| Professional pack (€39/user) | `PRICES.PACK_PROFESSIONAL` in `ChoosePackage.tsx` | `PackageConfig.professional.price` in `messages/` |
| M365 licenses | `PRICES.M365_BASIC/STANDARD/PREMIUM` in `ChoosePackage.tsx` | Not displayed as static text — calculated only |
| M365 Management | `PRICES.M365_MANAGEMENT` in `ChoosePackage.tsx` | Not displayed as static text — calculated only |
| Branding Pack (€1499) | `PRICES.ADDONS.branding` in `ChoosePackage.tsx` | `price="€1499"` prop in `ChoosePackage.tsx` |
| Asset Pack (€999) | `PRICES.ADDONS.asset` in `ChoosePackage.tsx` | `price="€999"` prop in `ChoosePackage.tsx` |
| Website Pack (€1999) | `PRICES.ADDONS.website` in `ChoosePackage.tsx` | `price="€1999"` prop in `ChoosePackage.tsx` |

### Other things you can change

> 💬 **Package names, descriptions and feature text** → edit `messages/[lang]/[lang].json` under `PackageConfig.essential` and `PackageConfig.professional`. Do this for all 3 languages.

> 💬 **Add-on names and descriptions** → edit `messages/[lang]/[lang].json` under `PackageConfig.addons`. Do this for all 3 languages.

> 💬 **The employee slider range** (currently 1–50) → edit the `min` and `max` values in `Slider.tsx`. If you increase the max, also update the auto-switch logic in `ChoosePackage.tsx`:
>
> ```typescript
> const newPackage = val >= 4 ? "professional" : "essential";
> ```

---

## 📝 How does the Blog work?

The blog is **file-based** — there is no CMS or database. Each post is a `.mdx` file stored directly in the repository. Adding a post means adding a file.

### Where are the files?

| File / Folder | What it does |
|---|---|
| `content/blog/en/` | MDX post files in English |
| `content/blog/es/` | MDX post files in Spanish |
| `content/blog/de/` | MDX post files in German |
| `src/lib/posts.ts` | Reads and parses all MDX files — the core of the blog engine |
| `src/app/[locale]/(main)/blog/page.tsx` | The blog listing page with filters and pagination |
| `src/app/[locale]/(main)/blog/[slug]/page.tsx` | The individual post page |
| `public/images/blog/` | Hero images for posts |
| `public/images/authors/` | Author profile photos (Juan and Alex are already loaded) |

### How does a post file look?

Every `.mdx` file starts with a **frontmatter** block (between the `---` lines) that defines the post metadata, followed by the content written in Markdown:

```mdx
---
title: "Your Post Title"
date: "2026-08-01"
excerpt: "A short description shown on the listing page."
heroImage: "/images/blog/your-image.webp"
author: "Juan Pimentel"
authorRole: "Solutions Architect"
authorImage: "/images/authors/juanblog.webp"
categories: ["Web Development"]
---

## Your first heading

Write your content here in normal Markdown.
```

All frontmatter fields and what they do:

| Field | Required | What it's for |
|---|---|---|
| `title` | ✅ | The post title |
| `date` | ✅ | Publication date in `YYYY-MM-DD` format |
| `excerpt` | ✅ | Short description shown on the listing and post page |
| `heroImage` | ✅ | Path to the hero image (place it in `public/images/blog/`) |
| `author` | ✅ | Author display name |
| `authorRole` | ✅ | Author role shown under their name |
| `authorImage` | ✅ | Path to author photo (place it in `public/images/authors/`) |
| `categories` | ✅ | Array of categories — must match the defined categories (see below) |

### How does the language fallback work?

If a post exists in English but not in Spanish or German, the site will automatically show the English version instead of a 404. This means **you only need to translate posts when ready** — English always works as the fallback.

```
Request: /es/blog/my-post
→ checks content/blog/es/my-post.mdx   ← if found, use it
→ falls back to content/blog/en/my-post.mdx  ← if not found
→ returns 404 only if neither exists
```

### How do I add a new post?

1. Create a new `.mdx` file in `content/blog/en/` with a URL-friendly filename (e.g. `my-new-post.mdx`)
2. Add the frontmatter at the top (copy from an existing post as a template)
3. Write the content below the second `---` in Markdown
4. Add the hero image to `public/images/blog/`
5. If the author is new, add their photo to `public/images/authors/`
6. Optionally translate the post by creating the same filename in `content/blog/es/` and `content/blog/de/`

The post will appear automatically on the blog — no code changes needed.

### How does the read time work?

The read time is **calculated automatically** from the post content. It assumes 200 words per minute and rounds up to the nearest minute. You do not set it manually — it is never in the frontmatter.

### Categories

Categories are **hardcoded** in `src/app/[locale]/(main)/blog/page.tsx`:

```typescript
export const CATEGORIES = [
  "All",
  "Security",
  "Device Lifecycle",
  "IT Management",
  "Web Development",
  "Partnerships",
  "GDPR & Compliance",
]
```

The category labels shown to users (translated) are in `messages/[lang]/[lang].json` under `Blog.categories`.

> ⚠️ If you add a new category, you must do two things: add it to the `CATEGORIES` array in `page.tsx`, AND add its translation key to all 3 language files in `messages/`. If you only do one, the filter pill will either not appear or show a translation error.

### How does pagination work?

The listing page shows **5 posts per page**. This is controlled by a single constant at the top of `blog/page.tsx`:

```typescript
const POSTS_PER_PAGE = 5;
```

Change that number to show more or fewer posts per page.

### ⚠️ Important: the `content/` folder and Docker

The blog files live in `content/` at the root of the project. Because the project uses `output: 'standalone'` in `next.config.ts`, this folder must be explicitly included in the Docker build — otherwise posts will not appear in production. This is already configured in `next.config.ts` via `outputFileTracingIncludes`. **Do not remove it.**

---

## ❓ Frequently Asked Questions

**Where are the dependency versions?**
In the `package.json` file at the root of the project. Main dependencies are listed under `dependencies` and development-only ones under `devDependencies`.

**How do I update a dependency?**
For packages with `^` (like `next-intl` or `tailwindcss`), run `npm update <package-name>`. For packages without `^` (like `next`, `react` and `react-dom`), change the version manually in `package.json` and then run `npm install`. If you update `next`, also update `eslint-config-next` to the same version — they must always match.

**Why is there a folder called `[locale]`?**
The square brackets `[]` are a Next.js convention meaning "this part of the URL can change". In this case, it changes based on the active language.

**What happens if I delete something from `messages/`?**
The site may break or show errors instead of text. Always make a backup before editing.

**Where are the website images?**
Main images are in `src/assets/`. Public images (favicon, og-image, etc.) are in `public/`. Blog images are in `public/images/blog/`.

**The contact form isn't working — what do I do?**
Check that the `.env.local` file has the correct SMTP and Turnstile credentials.

**A blog post isn't showing up — what do I do?**
Check that the `.mdx` file is in `content/blog/en/`, the frontmatter is correctly formatted, and the `categories` values match exactly what's in the `CATEGORIES` array in `blog/page.tsx`.

---

*Last updated: April 2026*
