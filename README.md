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

## ✨ Key Features & Interactive Highlights

### 1. 🏔️ Parallax Hero & Ambient Physics
- **Parallax Mountain Depth:** Multi-layered scroll transforms responding to user viewport movement.
- **Canvas Alpine Snowfall:** Custom 2D canvas particle system simulating floating alpine dust/snow that gently repels upon cursor interaction.
- **Live Counter Ticker:** Dynamic number ticker counting up smoothly to `+2,480` members with cubic easing.
- **3D Micro-Widgets:** Glassmorphic floating KPI cards flanking the main headline.

### 2. ⚡ Interactive "How It Works" (4 Stages)
- Auto-progressing progress bars tracking active steps.
- **Dynamic Glassmorphism Workspace Simulator:**
  1. *Add Team Members:* Real-time typing email simulator with pending invite tags.
  2. *Assign Roles:* Live role switcher cycling permissions instantaneously.
  3. *Monitor Activity:* Dynamic weekly activity volume chart.
  4. *Manage Access:* Interactive toggles with immediate visual feedback.

### 3. 📊 3D Tilt Features Dashboard
- **Perspective 3D Tilt:** Smooth spring-damped tilt tracking cursor angle with gloss reflection overlay.
- **4 Real-Time Tabs:**
  - **User & Role Management:** Live search filter, role selector pills (*Admin, Member, Viewer*), row selection with right-side detail preview, and an interactive to-do list manager with task creation and status toggling.
  - **Activity Monitoring:** Animated KPI stat metrics, interactive SVG trend chart with vertical hover crosshair and dynamic values tooltip, and live activity log with notification bell.
  - **Projects & Deals Tracking:** Interactive **Kanban Board** with drag-and-drop mechanics to move deals between *Lead*, *In progress*, and *Won*, automatically recalculating stage totals and firing celebratory confetti when deals are closed.
  - **Access & Account Control:** Matrix permission switches with instant state reflection.

### 4. 💳 Tiered Pricing with Annual Discount
- Monthly vs. Yearly switcher with an animated `-20%` savings badge.
- Fluid numerical flip animation between rates.
- Confetti celebration bursts powered by `canvas-confetti`.
- 3D card elevation and spotlight hover glare.

### 5. 💬 Delimited Testimonials Wall
- **Featured Review Carousel:** Auto-rotating quotes with rating stars, author credentials, progress indicators, and manual navigation.
- **Infinite Dual-Column Card Wall:** Smooth opposing vertical marquee animation with hover-to-pause and top/bottom gradient masks.
- **Strictly Bounded Height:** Carefully delimited vertical footprint to prevent excessive scroll fatigue.

### 6. 🔊 Web Audio API Acoustic Feedback
- Zero audio asset latency: sounds are synthesized procedurally in real time through the **Web Audio API** (subtle clicks, pops, and chimes).
- Includes an audio toggle button in the navigation header with local storage state persistence.

### 7. 📬 Full Waitlist & Authentication Modal
- Accessible modal dialog (`role="dialog"`, `aria-modal="true"`) with backdrop blur and ESC key listener.
- Supports **Priority Waitlist**, **Schedule Demo**, and **Sign In** flows.
- Connected to Next.js API Route handler (`POST /api/waitlist`) with client validation, loading spinner, and success state.

---

## 💻 Local Development Setup

To run this project locally on your machine, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/Miito456/Nexora.git
cd Nexora
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start the development server
```bash
npm run dev
```

Open your browser and navigate to [http://localhost:3000](http://localhost:3000) to view the application with Hot Reload enabled.

### 4. Build for production
```bash
# Create an optimized production build
npm run build

# Start the production server locally
npm run start
```

---

## 🚀 Deployment

The project is pre-configured for zero-config deployments on [Vercel](https://vercel.com):

1. Push your changes to the `main` branch.
2. Vercel automatically detects Next.js, compiles static pages, and provisions serverless functions for the API routes.
3. Every commit generates an instant preview or production deployment at:
   👉 **[https://mitonexora.vercel.app/](https://mitonexora.vercel.app/)**

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
