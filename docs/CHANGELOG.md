# Changelog
## Huduma Zetu — Kenya Government Services Platform

All notable changes to this project are documented here.  
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).  
Versioning follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [1.1.0] — 2025-03-23

### 🎨 Changed — Design System
- **Primary colour** changed from forest green (`#5FD068`) to **navy blue** (`#0A1628` → `#4472CA`)
- **Secondary/accent colour** changed to **light red** (`#E84545` / `#FF6B6B`)
- All interactive buttons, badges, step numbers, and accent elements now use light red
- Navy gradient hierarchy: `--navy-900` through `--navy-50` for consistent depth
- Adjusted glow effects: `--glow-blue` replaces `--glow-lime`

### 🌍 Added — Full SW ↔ EN Language Toggle
- Created `js/i18n.js` with complete `TRANSLATIONS` object
  - **576 translated strings** across Swahili and English
  - Covers: onboarding, hero, problem section, features, steps, services, stats, testimonials, CTA, footer, bottom nav, sandbox, modals, toasts, AI responses, service modal content
- Implemented `data-i18n`, `data-i18n-html`, `data-i18n-ph`, `data-i18n-title` attribute system
- `applyTranslations()` function performs full DOM scan on language switch
- Language toggle (`SW` / `EN`) appears in:
  - Onboarding screen (top right)
  - Main navigation bar
  - Sandbox/AI chat view header
- Language preference persisted in `localStorage` (`hz_lang` key)
- AI chat responses fully translated (all 8 service keys + default)
- Service modal content (steps, intro, cost) fully translated
- Form labels, placeholders, and button text fully translated

### 📸 Added — Unsplash Photography
- Hero section: Nairobi skyline background photo (Unsplash, opacity 0.18)
- Features section: Mobile commerce ambient background (opacity 0.06)
- CTA section: Kenyan people background photo (opacity 0.10)
- Testimonial avatars: Real portrait photos from Unsplash (lazy loaded, 92×92px)
- All images served via Unsplash Imgix CDN (`?auto=format&fit=crop`)
- Graceful degradation: overlays render correctly if images fail to load offline

### 📄 Added — Documentation
- `docs/ADR.md` — 7 Architecture Decision Records (ADRs 001–007)
- `docs/CHANGELOG.md` — This file
- `docs/TODO.md` — Prioritised roadmap with 40+ items across 4 milestones
- Updated `README.md` with v1.1 details and migration notes from v1.0

### 🔧 Improved — Auth Modal
- Auth form now rebuilt dynamically via `buildAuthForm()` using current language
- Form fields (labels, placeholders, buttons) switch language instantly
- Security note translated in both languages
- Success state translated

### 🔧 Improved — Cyber Café Finder
- Modal title, subtitle, placeholder, and button text now fully translated
- Results display adapts to current language

### 🔧 Improved — Service Modals
- `SERVICE_MODAL_CONTENT` object now includes both `sw` and `en` keys for:
  - `title`, `intro`, `steps[]`, `cost`
- "Try AI" button text translated via `t('svcTryBtn')`

### 🔧 Improved — Service Grid
- Service names switch language on toggle
- Filter chip labels translated

### 🐛 Fixed
- `setLang()` was defined twice in v1.0 (in i18n section and language toggle section) — consolidated
- `nudgeSent` flag now resets on language change so nudge re-renders in new language
- Phone mockup hidden correctly on mobile (was visible on some 720p Android screens)
- Stats section `+` and `%` suffix spans styled correctly

---

## [1.0.0] — 2025-03-15  *(Initial Release)*

### Added
- Full-page marketing landing with hero, features, steps, services, stats, testimonials, CTA, footer
- **4-slide full-screen onboarding** (merged from M-Gava design)
- **Animated floating phone mockup** in hero section
- **AI chatbot demo** (Sandbox view) with Swahili responses for 8 services
- **Try before signup** — Guest/Sandbox mode (merged from GavaLink)
- **Assisted Mode toggle** — accessibility mode with larger buttons (merged from GavaLink)
- **Offline mode toggle + banner** (merged from M-Gava)
- **Toast notification system** (merged from M-Gava)
- **Service modals** with step-by-step guidance for: eCitizen, KRA, NTSA, NHIF, HELB, CBC (merged from M-Gava)
- **Cyber café locator** modal (merged from M-Gava)
- **National ID field** in signup (merged from SemaSerikali)
- **Security note** in signup form (merged from SemaSerikali)
- **Guest mode info banner** in sandbox (merged from SemaSerikali)
- **Floating bottom navigation bar** (merged from GavaLink)
- M-Pesa as primary auth method
- All **47 Kenyan counties** in signup dropdown
- **20 government services** in services grid with category filtering
- Stats counter with animated count-up
- 3 testimonial cards
- Social proof avatar group
- Scroll-reveal animations
- Nav scroll effect (backdrop blur on scroll)
- Phone clock display in mockup
- `vercel.json` with security headers and static routing
- `README.md` with 3-step deploy instructions

### Design
- **Forest green** primary (`#5FD068`)
- **Kenyan orange** secondary (`#E8612A`)
- **Syne** display font + **Plus Jakarta Sans** body font
- Swahili-first copy throughout

---

## [0.9.0] — 2025-03-10  *(Pre-release / Design Phase)*

### Design Research
- Analysed 4 competing designs: M-Gava, SemaSerikali, GavaLink, WEZA
- Produced 21-row feature comparison matrix
- Scored 12 criteria across all 4 designs
- Created juxtaposition report (HTML + Markdown)

### Merger Strategy Defined
- WEZA: brand identity, AI, Swahili, landing page
- M-Gava: offline toggle, service modals, scanner UI, notifications
- GavaLink: Assisted Mode, sandbox flow, floating bottom nav
- SemaSerikali: National ID auth, institutional trust tone

---

*Huduma Zetu is maintained by the Huduma Zetu Technologies team in Nairobi, Kenya 🇰🇪*
