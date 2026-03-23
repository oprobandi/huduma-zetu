# TODO — Huduma Zetu Roadmap
## Prioritised by Impact × Feasibility

> Status: `[ ]` Todo · `[~]` In Progress · `[x]` Done · `[!]` Blocked

---

## 🔴 MILESTONE 2 — Core Product (v1.2 target: April 2025)

### Authentication & Identity
- [ ] **SMS OTP verification** via Africa's Talking API (phone number signup)
- [ ] **National ID validation** — check against IPRS API (government partner req.)
- [ ] Session management with JWT tokens stored in `sessionStorage`
- [ ] Auto-logout after 15 min inactivity (security requirement)
- [ ] "Remember me" toggle for returning users

### Real Service Integrations
- [ ] **eCitizen API** — passport application status polling
- [ ] **KRA iTax** — pre-fill PIN lookup by National ID
- [ ] **NTSA TIMS** — driving licence status check
- [ ] **KNEC** — CBC/KCSE results by NEMIS/Index number
- [ ] **HELB** — loan eligibility checker by National ID

### Payments
- [ ] **M-Pesa STK Push** — Safaricom Daraja API integration
- [ ] Payment receipt generation (PDF download)
- [ ] Payment status polling with retry logic
- [ ] Paybill lookup directory (auto-populate correct Paybill per service)

---

## 🟠 MILESTONE 3 — Offline & Performance (v1.3 target: May 2025)

### Progressive Web App
- [ ] `manifest.json` — installable PWA (Add to Home Screen)
- [ ] Service Worker with Workbox — cache app shell + fonts
- [ ] Offline indicator in phone mockup (shows cached content)
- [ ] App icon set (192×192, 512×512) — Kenyan flag inspired
- [ ] Splash screen for Android

### Offline Form Handling
- [ ] IndexedDB wrapper (`hz-store`) for form state persistence
- [ ] Background Sync API for queued form submissions
- [ ] Conflict resolution UI (if server data changed since offline)
- [ ] Offline mode badge on service cards (shows which work offline)

### Performance
- [ ] Lazy-load service modal content (currently all inline)
- [ ] Image preloading for hero and CTA backgrounds
- [ ] Critical CSS inlining for above-the-fold content
- [ ] Lighthouse score target: Performance ≥ 90 on 3G throttle

---

## 🟡 MILESTONE 4 — Localisation & Accessibility (v1.4 target: June 2025)

### Language & Localisation
- [ ] Add **Sheng** as third language option (urban youth dialect)
- [ ] **Kikuyu** language support (largest single ethnic group)
- [ ] **Luo** language support (third largest)
- [ ] RTL layout support infrastructure (future Arabic/Somali)
- [ ] Currency formatting: always `Ksh` not `KES`
- [ ] Date formatting: DD/MM/YYYY for Kenya
- [ ] Phone number auto-formatting: `+254 7XX XXX XXX`

### Accessibility
- [ ] WCAG 2.1 AA audit — fix all failures
- [ ] Screen reader labels (`aria-label`) on all icon buttons
- [ ] Focus trap in modals (keyboard navigation)
- [ ] Skip-to-content link
- [ ] Reduce motion media query — disable animations for users who prefer
- [ ] Minimum tap target size: 44×44px everywhere (currently some are 34px)
- [ ] Colour contrast audit — navy-500 text on navy-700 bg may fail

### Voice & Input
- [ ] **Web Speech API** — voice input for chat (`SpeechRecognition`)
- [ ] Voice output (`SpeechSynthesis`) for AI responses
- [ ] Form auto-fill from voice dictation
- [ ] USSD-style number input mode (`*483#` pattern for feature phones)

---

## 🟢 MILESTONE 5 — Growth & Engagement (v2.0 target: Q3 2025)

### Notifications
- [ ] **Web Push API** — application status alerts
- [ ] SMS notifications via Africa's Talking (KRA deadline reminders, HELB dates)
- [ ] WhatsApp Business API bot integration
- [ ] In-app notification centre

### User Accounts & Dashboard
- [ ] User profile page (name, county, saved services)
- [ ] Application history timeline
- [ ] Document vault (encrypted storage for uploaded IDs, certs)
- [ ] Saved form drafts list
- [ ] Referral system ("Invite a friend, get free premium month")

### Content & Services
- [ ] County-specific service pages (47 counties × unique services)
- [ ] Service search with fuzzy matching (Kiswahili + English)
- [ ] "How to" video guides (YouTube embed, offline-aware)
- [ ] FAQ accordion per service
- [ ] Government deadline calendar (KRA June 30, HELB windows)
- [ ] News feed: government service updates and changes

### AI & Intelligence
- [ ] Upgrade AI from keyword-match to **Anthropic Claude API** (claude-haiku-4-5)
- [ ] Contextual follow-up questions (multi-turn memory)
- [ ] Document photo OCR — extract ID/birth cert data automatically
- [ ] Smart form pre-fill from previous applications
- [ ] AI-generated personalised reminders ("Your NTSA licence expires in 30 days")

### Analytics & Monitoring
- [ ] Plausible Analytics (privacy-first, no cookies)
- [ ] Error boundary + Sentry error tracking
- [ ] Service uptime monitoring (eCitizen, KRA, NTSA status page)
- [ ] A/B testing framework for CTAs

### Distribution
- [ ] Google Play Store submission (TWA — Trusted Web Activity)
- [ ] APK download option for sideloading (for users without Play Store)
- [ ] WhatsApp share button on service success screens
- [ ] QR code for cyber cafés to display → scan to open Huduma Zetu

---

## ⚙️ TECHNICAL DEBT

- [ ] Migrate to TypeScript (JSDoc type annotations as intermediate step)
- [ ] Split `i18n.js` into separate locale files (`locales/sw.json`, `locales/en.json`)
- [ ] Hash-based client-side routing (`#/services/passport`)
- [ ] CSS custom property design tokens in separate `tokens.css` file
- [ ] Unit tests for `detectIntent()` and `applyTranslations()`
- [ ] End-to-end tests with Playwright (signup flow, sandbox flow)
- [ ] CI/CD: GitHub Actions → Vercel auto-deploy on push to `main`
- [ ] `robots.txt` and `sitemap.xml` for SEO
- [ ] Open Graph image generation for social sharing
- [ ] `Content-Security-Policy` header (currently missing from `vercel.json`)
- [ ] Remove inline `onclick` handlers → move to event delegation pattern

---

## ✅ COMPLETED (v1.0 → v1.1)

- [x] Navy blue + light red colour scheme
- [x] Full SW ↔ EN language toggle across entire UI
- [x] `data-i18n` attribute system for all strings
- [x] Unsplash photography in hero, features, CTA, testimonials
- [x] AI chat responses translated (SW + EN)
- [x] Service modal content translated (SW + EN)
- [x] All 47 counties in signup dropdown
- [x] M-Pesa as primary auth
- [x] Offline detection + toggle + banner
- [x] Assisted Mode accessibility toggle
- [x] Cyber café locator
- [x] 4-slide full-screen onboarding
- [x] Floating bottom nav bar
- [x] Stats counter with animation
- [x] `vercel.json` with security headers
- [x] `ADR.md`, `CHANGELOG.md`, `TODO.md`

---

*Owner: Huduma Zetu Product Team, Nairobi 🇰🇪*  
*Last updated: March 2025*  
*Feedback: hello@huduma-zetu.co.ke*
