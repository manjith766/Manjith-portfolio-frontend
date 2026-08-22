# Manjith Nagineni — Portfolio

A React + TypeScript + Tailwind CSS + Framer Motion portfolio, built from the content in your
[GitHub profile README](https://github.com/manjith766). Type-checked and build-verified.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build      # production build in dist/
npm run preview    # preview the production build
```

## What's implemented

- **Hero** — animated typing effect over your real role/tagline list, floating tech chips, gradient blobs, social links, resume/hire CTAs
- **Stats** — animated counters (3+ years, 20+ APIs, etc., all pulled from your actual README)
- **About** — summary, objective, and "what I bring" panel
- **Skills** — animated progress bars, grouped by architecture layer (backend, frontend, database,
  devops, principles, AI) instead of one undifferentiated badge cloud, with a "learning" tag on
  skills your README marks as in-progress (Kubernetes, AWS, CI/CD, Kafka, Redis)
- **Projects** — real case-study cards for the E-Commerce Backend (completed) and JippyFood & Mart
  (in progress), with actual feature lists, stack tags, and GitHub links
- **Architecture** — an animated SVG diagram of the JippyFood & Mart microservice layout, with a
  pulse that travels along each connection to show request flow
- **Experience timeline** — vertical animated timeline
- **Contact** — a real form (name/email/phone/subject/message) plus direct email/LinkedIn/GitHub/
  WhatsApp links
- **Dark/light theme** — toggle in the navbar, persisted in `localStorage`, respects system
  preference on first load
- **Scroll progress bar, back-to-top button, mobile nav, `prefers-reduced-motion` support**

## Deliberately left as placeholders, not fabricated

Your source README doesn't list testimonials, certifications, or a hosted résumé/photo, so I didn't
invent client names, quotes, or credentials for you — that would misrepresent you to the recruiters
and clients this site is for. Instead:

- **Testimonials** and **Certifications** sections render clean, dashed-border empty slots. Fill
  them in `src/data/profile.ts` (testimonials aren't in there yet — add an array following the
  pattern of `projects`) and the cards populate automatically.
- **Hero photo** — the hero currently shows your initials in a gradient tile. Drop a photo into
  `src/assets` and swap the placeholder `<div>` in `Hero.tsx` for an `<img>`.
- **Résumé** — `profile.resumeUrl` is `'#'`. Point it at a hosted PDF.
- **Contact form** — submits via `mailto:` only (no backend). Wire up Formspree, EmailJS, or your
  own API in `Contact.tsx`'s `handleSubmit` to collect submissions server-side instead.

## Requested but not built in this pass

The brief also asked for a blog, live GitHub contribution graph/API integration, a command palette,
keyboard shortcuts, multi-language support, and a custom 404 page. These are real scope, not quick
additions, so rather than stub them out badly I left them out cleanly:

- **Blog** — add a `src/data/posts.ts` + a `Blog.tsx` list/detail pair, or point this at a headless
  CMS (Contentful, Sanity) if you want to publish without redeploying.
- **Live GitHub activity** — either embed the same `github-readme-stats` images your profile README
  already uses, or call the GitHub REST API client-side (`GET /users/manjith766/repos`) and render
  it yourself.
- **Command palette / keyboard shortcuts** — `cmdk` is the standard library for this; a `⌘K` panel
  that jumps to sections is a clean addition on top of the existing nav.
- **Custom 404 / multi-language** — this is a single-page site with anchor links, so there's no
  router yet. Both become straightforward once you add `react-router` for multi-page needs.

## Project structure

```
src/
  components/    One file per section (Hero, Skills, Projects, Architecture, ...)
  context/       Theme (dark/light) provider
  data/          profile.ts — the single file to edit for all real content
  hooks/         useInView — scroll-reveal / counter trigger
  types/         Shared TypeScript interfaces
```

## Design system

| Token       | Value                              |
|-------------|-------------------------------------|
| Primary     | `#2563EB`                          |
| Secondary   | `#06B6D4`                          |
| Accent      | `#8B5CF6`                          |
| Display font| Sora                                |
| Body font   | Inter                               |
| Mono font   | JetBrains Mono                      |

Glassmorphism (`glass` / `glass-card` utility classes), gradient text, rounded-2xl cards, and hover
glow/lift are defined once in `src/index.css` and reused everywhere — change them there to restyle
the whole site.
