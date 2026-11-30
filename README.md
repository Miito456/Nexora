<div align="center">

  <h1>🏔️ Nexora — Everything your team, in one place</h1>

  <p><strong>A modern, high-performance SaaS landing page built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.</strong></p>

  <p>
    <a href="https://mitonexora.vercel.app/"><strong>Explore the Live Demo »</strong></a>
  </p>

  <p>
    <a href="https://mitonexora.vercel.app/"><img src="https://img.shields.io/badge/Status-Live%20on%20Vercel-success?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Deployment" /></a>
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 14" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.6-blue?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" /></a>
    <a href="https://www.framer.com/motion/"><img src="https://img.shields.io/badge/Framer_Motion-11.11-FF0055?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" /></a>
  </p>

  <br />

  <a href="https://mitonexora.vercel.app/">
    <img src="public/images/preview.jpg" alt="Nexora Design Showcase" width="100%" style="border-radius: 12px; box-shadow: 0 20px 40px rgba(0,0,0,0.4);" />
  </a>

</div>

<br />

---

## 🌐 Live URL & Repository

- **🚀 Production URL:** [https://mitonexora.vercel.app/](https://mitonexora.vercel.app/)
- **📦 GitHub Repository:** [https://github.com/Miito456/Nexora](https://github.com/Miito456/Nexora)
- **⚡ Hosting Provider:** Vercel Global Edge Network (Continuous Deployment from `main`)

---

## 🛠️ Tech Stack & Architecture

| Layer | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | [Next.js](https://nextjs.org/) | `14.2.18` | App Router, Server Components & Client Islands, API Route Handlers |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | `5.6.3` | Strict end-to-end type safety, typed props, data interfaces |
| **UI Library** | [React](https://react.dev/) | `18.3.1` | Component-driven declarative UI architecture |
| **Styling** | [Tailwind CSS](https://tailwindcss.com/) | `3.4.15` | Modern utility classes, glassmorphism filters, responsive layouts |
| **Animations** | [Framer Motion](https://www.framer.com/motion/) | `11.11.17` | Physics-based spring animations, layout transitions, drag interactions |
| **Icons** | [Lucide React](https://lucide.dev/) | `0.460.0` | Ultra-clean, scalable vector icon library |
| **Audio Engine** | Web Audio API | *Native* | Procedural sound synthesizer (clicks, pops, chimes) with zero audio latency |
| **Particles** | HTML5 2D Canvas | *Native* | Real-time alpine snowfall / particle physics simulation |
| **Celebrations** | [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) | `1.9.4` | Physics-driven celebratory particle bursts for conversions |
| **Fonts** | `next/font/google` | `Inter` & `Instrument Serif` | Optimized font loading with zero layout shift (CLS) |

---

## 📂 Project Structure

```
Nexora/
├── app/
│   ├── api/
│   │   └── waitlist/
│   │       └── route.ts          # Backend API Route (POST /api/waitlist with validation)
│   ├── favicon.ico               # Brand shortcut icon
│   ├── globals.css               # Tailwind directives, glassmorphic filters & animations
│   ├── layout.tsx                # Root layout, Google Fonts integration & SEO Metadata
│   └── page.tsx                  # Main client landing page orchestrator
│
├── components/
│   ├── CallToAction.tsx          # Summit alpine banner with trial & demo triggers
│   ├── CustomCursor.tsx          # Spring-physics custom trailing cursor with ambient glow
│   ├── FeaturesShowcase.tsx      # 3D tilt dashboard with 4 tabs, search & draggable Kanban
│   ├── Footer.tsx                # Acoustic piano-wave brand watermark & back-to-top ring
│   ├── Hero.tsx                  # Parallax mountain hero with 2D canvas snowfall & ticker
│   ├── HowItWorks.tsx            # 4-stage interactive workflow with real-time UI simulation
│   ├── LogoMarquee.tsx           # Continuous horizontal partner logo carousel with hover pause
│   ├── Navbar.tsx                # Floating glassmorphic navigation with Web Audio toggle
│   ├── Pricing.tsx               # Tiered billing plans with monthly/yearly toggle & confetti
│   ├── Testimonials.tsx          # Delimited dual-panel review carousel & scrolling card wall
│   └── WaitlistModal.tsx         # Accessible modal dialog for early access, demo & sign in
│
├── lib/
│   ├── audio.ts                  # Web Audio API procedural sound synthesizer
│   ├── data.ts                   # Strongly-typed mock database (users, deals, testimonials)
│   └── utils.ts                  # Tailwind clsx / twMerge styling utility
│
├── public/
│   └── images/
│       ├── flags.jpg             # Alpine prayer flags background
│       ├── footer.jpg            # Dusk mountain backdrop for footer
│       ├── hero.jpg              # High-resolution mountain range header asset
│       ├── lake.jpg              # Alpine glacial lake backdrop
│       ├── peak.jpg              # High summit dusk asset
│       └── preview.jpg           # High-resolution complete UI mockup showcase
│
├── next.config.mjs               # Next.js build & image optimization configuration
├── package.json                  # Dependencies, scripts and metadata
├── postcss.config.mjs            # PostCSS configuration for Tailwind CSS
├── tailwind.config.ts            # Tailwind custom colors, glassmorphism & typography rules
└── tsconfig.json                 # Strict TypeScript configuration
```

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
