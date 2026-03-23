# Architecture Decision Records (ADRs)
## Huduma Zetu — Kenya Government Services Platform

> ADRs document the key architectural choices made during development, their context, the options considered, and the rationale for each decision.

---

## ADR-001: Vanilla HTML/CSS/JS Over a Framework

**Date:** 2025-03-01  
**Status:** Accepted  
**Deciders:** Core Team

### Context
The platform targets Kenyan Android users, many on low-end devices (2–4GB RAM), 2G/3G networks, and older Chrome versions (Android 8+). A framework like React or Vue adds bundle size overhead and hydration cost.

### Options Considered
| Option | Bundle Size | TTI | Complexity |
|---|---|---|---|
| Vanilla JS | ~30KB | <1s on 3G | Low |
| React + CRA | ~200KB+ | 3–5s on 3G | High |
| Vue 3 | ~120KB+ | 2–4s on 3G | Medium |
| Svelte | ~50KB | <1.5s on 3G | Medium |

### Decision
**Vanilla HTML + CSS + JS** with no build step.

### Rationale
- Zero dependency on npm, node_modules, or build pipelines
- Instant `vercel deploy` with static hosting — no server-side rendering needed
- Works in older Chrome Android and Samsung Internet
- No hydration, no VDOM overhead — critical for 2G users
- Single HTML file can be saved offline (`Save Page As`)

### Consequences
- No component reuse tooling (offset by clean JS modules)
- Manual DOM manipulation (mitigated by clear data-i18n system)
- No TypeScript (offset by JSDoc comments in v2.0 plan)

---

## ADR-002: Navy Blue + Light Red as Brand Colors

**Date:** 2025-03-15  
**Status:** Accepted  
**Deciders:** Design Lead

### Context
Version 1.0 used forest green, which was distinctive but too similar to competing apps (M-Gava). The brand needed stronger visual differentiation while retaining a Kenyan identity.

### Options Considered
| Palette | Rationale | Concern |
|---|---|---|
| Forest Green (v1.0) | Kenyan flag | Too common in gov-tech |
| Navy Blue + Red (v1.1) | Kenyan flag blue + authority | Chosen |
| Black + Gold | Premium | Too corporate |
| Earth tones | Natural | Lacks digital urgency |

### Decision
**Navy Blue (`#0A1628`) as primary, Light Red (`#E84545`) as secondary/accent.**

### Rationale
- Directly references the Kenyan flag (black, red, green, white) — red strongly present
- Navy blue conveys institutional trust, security, and authority
- The red accent creates urgency and drives CTA conversion
- High contrast against the dark navy background meets WCAG AA
- Distinctive from all four competitor designs analysed

### Consequences
- All interactive elements use red for immediate recognition
- Informational UI uses navy-blue tones
- Error and warning states remain visually clear (red already in use — use amber/gold for warnings)

---

## ADR-003: data-i18n Attribute System for Translations

**Date:** 2025-03-15  
**Status:** Accepted  
**Deciders:** Engineering Lead

### Context
Version 1.0 had Swahili hardcoded into HTML. The language toggle only affected the AI chat and services grid. Full SW ↔ EN switching across every element required a systematic approach.

### Options Considered
| Approach | Pros | Cons |
|---|---|---|
| i18next library | Industry standard | 50KB extra, npm dep |
| Server-side rendering per locale | Clean URLs | Requires server |
| data-i18n attribute + JS scan | Zero deps, works offline | Manual attribute maintenance |
| JSON locale files + fetch | Organised | Requires network on first load |

### Decision
**Custom `data-i18n` attribute system** with a single `TRANSLATIONS` object in `js/i18n.js`.

### Rationale
- Zero external dependencies — consistent with ADR-001
- Works 100% offline since all translations are bundled
- `applyTranslations()` scans the DOM in one pass — fast and predictable
- Three attribute types handle all cases:
  - `data-i18n` → `textContent`
  - `data-i18n-html` → `innerHTML` (for bold/links inside text)
  - `data-i18n-ph` → `placeholder` attribute
  - `data-i18n-title` → `title` attribute
- Language preference persisted in `localStorage`

### Consequences
- Every new string must be added to both `sw` and `en` blocks in `TRANSLATIONS`
- No lazy loading of locale files (acceptable: total JS ~25KB)
- Dynamic content (AI responses, modals) uses `t('key')` helper function

---

## ADR-004: Unsplash for Photography (CDN)

**Date:** 2025-03-15  
**Status:** Accepted  
**Deciders:** Design Lead

### Context
Stock photography enriches the visual experience and increases emotional resonance. Hosting images locally would increase ZIP size and slow initial load on mobile.

### Options Considered
| Option | Size Impact | Licence | CDN |
|---|---|---|---|
| Hosted in /assets | +2–5MB | Full control | None |
| Unsplash CDN | 0 extra bytes | Free/commercial OK | Yes (Imgix) |
| Pexels CDN | 0 extra bytes | Free | Slower |
| CSS-only gradients | 0 bytes | N/A | N/A |

### Decision
**Unsplash CDN URLs** with `?w=1600&q=75&auto=format` parameters for responsive optimisation.

### Rationale
- Zero impact on ZIP/bundle size
- Imgix CDN serves WebP automatically to supported browsers
- `loading="lazy"` on `<img>` tags prevents render blocking
- Images used as decorative backgrounds (opacity 0.06–0.18) — graceful degradation if offline
- Unsplash licence permits commercial use with attribution in docs

### Photo Credits
| Section | Photo ID | Photographer |
|---|---|---|
| Hero | `1611348524140-53c9a25263d6` | Nairobi skyline |
| Features | `1556742049-0cfed4f6a45d` | Mobile commerce, Solen Feyissa |
| CTA | `1531206715517-5c0ba140b2b8` | Kenyan people, Alex Hudson |
| Testimonial 1 | `1531123897727-8f129e1688ce` | Portrait, Ayo Ogunseinde |
| Testimonial 2 | `1506794778202-cad84cf45f1d` | Portrait, Leilani Angel |
| Testimonial 3 | `1531746020798-e6953c6e8e04` | Portrait, Christopher Campbell |

### Consequences
- Hero image does not render when offline (overlay still shows)
- In v2.0, consider a service worker to cache hero images

---

## ADR-005: M-Pesa as Primary Authentication Method

**Date:** 2025-03-01  
**Status:** Accepted  
**Deciders:** Product Team

### Context
Kenya has ~35 million M-Pesa users vs ~10 million email users. Using email as primary auth excludes the majority of the target market.

### Decision
**Phone number (M-Pesa) as the primary auth identifier**, with National ID as verification, and optional email.

### Rationale
- 70%+ of adult Kenyans have an M-Pesa account
- Phone number is already used for government services (eCitizen SMS alerts)
- National ID + phone = strong KYC (Know Your Customer) combination
- OTP via SMS is universally understood
- Email remains optional for account recovery

### Consequences
- Auth flow requires SMS OTP infrastructure (v2.0 with Africa's Talking API)
- International users cannot use the app without a Kenyan number (acceptable — Kenya-first strategy)

---

## ADR-006: Single-Page Application (SPA) Architecture

**Date:** 2025-03-01  
**Status:** Accepted  
**Deciders:** Engineering Lead

### Context
Government service flows require state to persist across steps (e.g., filling a passport form across 4 screens without data loss). Multi-page architecture would reset state on each navigation.

### Decision
**Single `index.html` file** with a `showView()` function managing visibility of named sections. No client-side router.

### Rationale
- State (form data, chat history, language) persists across view changes
- No URL routing complexity — simpler for v1.x
- `vercel.json` routes all traffic to `index.html` for future deep-linking
- Onboarding → Landing → Sandbox → Modals flow works without page reloads

### Consequences
- No deep-linkable URLs to specific services (planned for v2.0 with hash routing)
- Browser back button does not navigate between views (planned for v2.0)

---

## ADR-007: Offline-First Strategy

**Date:** 2025-03-01  
**Status:** Partially Implemented  
**Deciders:** Engineering Lead

### Context
22% of Kenyan internet sessions drop mid-session due to poor connectivity. Forms partially filled and then lost are a critical UX failure.

### Decision
**Offline detection + UI banner** in v1.1. **Service Worker caching** deferred to v2.0.

### Current Implementation (v1.1)
- `window` `online`/`offline` event listeners trigger a yellow banner
- Manual offline toggle for testing
- Toast notification on reconnection

### Planned (v2.0)
- Service Worker with Workbox for asset caching
- IndexedDB for form state persistence
- Background sync for form submission when reconnected

### Rationale for Deferral
- Service Workers add complexity and debugging overhead
- v1.1 must ship quickly — UI-only offline mode is better than nothing
- The toggle serves as a demo for investors and partners

---

*Last updated: March 2025 | Huduma Zetu Engineering Team*
