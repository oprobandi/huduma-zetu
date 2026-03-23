# Huduma Zetu v1.1
**Serikali Yako. Simu Yako. Sasa Hivi.**  
*Your Government. Your Phone. Right Now.*

Kenya's first AI-powered, bilingual (Swahili + English) government services super-app — built for Android users with no laptop access.

---

## 🆕 What's New in v1.1
- **Navy blue + light red** colour scheme
- **Full SW ↔ EN language toggle** — every string on the page translates instantly
- **Unsplash photography** — hero, features, CTA, and testimonial portraits
- **Architecture Decision Records** — `docs/ADR.md`
- **Changelog** — `docs/CHANGELOG.md`
- **Prioritised roadmap** — `docs/TODO.md`

---

## 🚀 Deploy to Vercel (3 steps)

### Option A — CLI
```bash
npm i -g vercel
cd huduma-zetu-v1.1
vercel
```

### Option B — Drag & Drop
1. Go to [vercel.com](https://vercel.com) → **Add New → Project**
2. Drag the `huduma-zetu-v1.1` folder into the upload area
3. Click **Deploy** — live in ~30 seconds

### Option C — GitHub
1. Push folder to a GitHub repo
2. Import at [vercel.com/new](https://vercel.com/new)
3. Framework preset: **Other** · Output directory: `.`
4. Deploy

---

## 📁 Project Structure

```
huduma-zetu-v1.1/
├── index.html            # Main SPA — all views, modals, data-i18n attributes
├── css/
│   └── style.css         # Navy + red design system
├── js/
│   ├── i18n.js           # Full SW + EN translations (576 strings)
│   └── app.js            # App logic, language switching, AI chat
├── docs/
│   ├── ADR.md            # 7 Architecture Decision Records
│   ├── CHANGELOG.md      # v0.9 → v1.0 → v1.1
│   └── TODO.md           # 40+ items across 4 milestones
├── vercel.json           # Deploy config + security headers
└── README.md             # This file
```

---

## 🌍 Language System

The full `data-i18n` attribute system translates every element:

```html
<!-- Text content -->
<h1 data-i18n="heroTitle1">Serikali Yako.</h1>

<!-- HTML content (bold, links inside) -->
<p data-i18n-html="heroSub">...</p>

<!-- Input placeholder -->
<input data-i18n-ph="chatPlaceholder" />

<!-- Button title tooltip -->
<button data-i18n-title="chatMicTip">🎙️</button>
```

Language toggle in nav, onboarding, and sandbox view. Persisted in `localStorage`.

---

## 🎨 Design System

| Token | Value | Use |
|---|---|---|
| `--navy-900` | `#03080F` | Page background |
| `--navy-700` | `#0A1628` | Cards |
| `--navy-200` | `#4472CA` | Interactive blue |
| `--red-400`  | `#E84545` | Primary accent / CTAs |
| `--red-300`  | `#FF6B6B` | Hover state |
| `--gold`     | `#F5C842` | Testimonial stars, warnings |

**Fonts:** Syne 800 (display) + Plus Jakarta Sans (body)

---

## 📸 Photography (Unsplash CDN)

All images served via Unsplash Imgix — zero impact on bundle size.  
See `docs/ADR.md` → ADR-004 for full photo credits.

---

## 🛠 Tech Stack

- **Zero dependencies** — Vanilla HTML + CSS + JS
- **No build step** — deploy straight from folder
- **Google Fonts** CDN — Syne + Plus Jakarta Sans
- **Unsplash** CDN — decorative photos

---

## 📱 Browser Support

| Browser | Version | Status |
|---|---|---|
| Chrome Android | 80+ | ✅ Primary target |
| Samsung Internet | 12+ | ✅ |
| Firefox Android | 80+ | ✅ |
| Safari iOS | 14+ | ✅ |
| Chrome Desktop | Any | ✅ |

---

## 📄 Documentation

| Doc | Description |
|---|---|
| `docs/ADR.md` | 7 Architecture Decision Records |
| `docs/CHANGELOG.md` | Full version history |
| `docs/TODO.md` | 40+ prioritised roadmap items |

---

## 🗺 Roadmap Summary

- **v1.2** — SMS OTP auth, real API integrations (eCitizen, KRA, NTSA)
- **v1.3** — PWA + Service Worker + offline form persistence
- **v1.4** — Sheng/Kikuyu/Luo, voice input, WCAG AA
- **v2.0** — Claude AI backend, document OCR, Google Play Store

---

© 2025 Huduma Zetu Technologies Ltd. · Nairobi, Kenya 🇰🇪
