# Nexora — Modern SaaS Landing Page (Next.js 14 + TypeScript)

Nexora is a sleek, dark-themed SaaS landing page concept brought to life with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. It features rich micro-interactions, 3D tilt physics, canvas particle effects, synthesized Web Audio API feedback, and full mobile responsiveness.

![Nexora Preview](/public/images/hero.jpg)

---

## 🚀 Live Demo & Repository

- **GitHub Repository:** [https://github.com/Miito456/Nexora.git](https://github.com/Miito456/Nexora.git)
- **Framework:** Next.js 14 (App Router, Server Components + Client Islands)
- **Styling:** Tailwind CSS + Custom CSS Variables & Glassmorphism
- **Animations:** Framer Motion, Canvas 2D Alpine Particles, Canvas Confetti
- **Audio Feedback:** Web Audio API Micro-Synthesizer (Zero asset latency)

---

## ✨ Features & Architecture

### 1. Hero & Parallax Header
- Parallax mountain background responding to scroll depth with Framer Motion transforms.
- 2D Canvas Alpine snow/dust particles reacting to mouse trajectory.
- Live waitlist counter with cubic ease-out animation.
- Dynamic floating 3D micro-widgets flanking the hero content.
- Custom spring-animated trailing cursor with ambient light halo.

### 2. Interactive "How It Works" (4 Steps)
- Auto-progressing 4-stage workflow with live progress bars.
- Dynamic interactive frosted glass simulation panel:
  1. *Add Team Members:* Real-time typing email simulator with pending invite tags.
  2. *Assign Roles:* Role selector switching member permissions live.
  3. *Monitor Activity:* Interactive weekly activity bars and volume indicators.
  4. *Manage Access:* Interactive permission switch controls.

### 3. Features Dashboard Showcase
- 3D perspective tilt container with cursor tracking and gloss glare reflection.
- 4 interactive tabs:
  - **User & Role Management:** Real-time search query filter, role pills (Admin, Member, Viewer), row selection updating the right detail panel, and interactive to-do list with task creation and completion toggle.
  - **Activity Monitoring:** Animated KPI stat cards, interactive SVG activity chart with vertical hover crosshair and dynamic tooltip, and real-time activity feed with animated notification bell.
  - **Projects & Deals Tracking:** Draggable Kanban board with dynamic stage totals and percentage recalculation, complete with celebration confetti when deals are won.
  - **Access & Account Control:** Permissions matrix with instant toggle switches and feedback.

### 4. Pricing & Plans
- Monthly vs. Yearly billing toggle with -20% annual discount badge.
- Animated number flip transitions with celebratory confetti bursts.
- 3D card hover tilt with spotlight glow.

### 5. Testimonials Wall & Carousel
- Smooth auto-rotating review carousel with indicators and touch-friendly navigation.
- Double-column infinite vertical scrolling card wall with hover pause.
- Real-time customer performance metrics row.

### 6. Interactive Footer & Acoustics
- Giant serif "Nexora" watermark with interactive piano wave physics (letters lift and rotate in response to cursor proximity).
- Circular SVG progress ring on the "Back to Top" button tracking viewport scroll percentage.
- Newsletter subscription form with client-side validation and confetti celebration.

### 7. Full-Featured Waitlist & Demo Modal
- Accessible dialog (`role="dialog"`, `aria-modal="true"`) with backdrop blur.
- Support for Early Access Waitlist, Schedule Live Demo, and Account Sign-in.
- Next.js Route Handler backend at `/api/waitlist` for data submission.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **Next.js 14.2.18** | React framework with App Router, API routes, and optimized image handling |
| **React 18 & TypeScript** | Strict type-safety, reusable client/server components, state management |
| **Tailwind CSS** | Utility-first styling with custom glassmorphism, scrollbars, and keyframes |
| **Framer Motion** | Physics-based spring animations, layout transitions, and parallax transforms |
| **Lucide React** | Modern, clean vector icon set |
| **Canvas Confetti** | Dynamic celebratory particle effects |
| **Web Audio API** | Real-time procedural audio synthesis (clicks, pops, chimes) |

---

## 📦 Project Structure

```
nexora/
├── app/
│   ├── api/
│   │   └── waitlist/
│   │       └── route.ts          # API Route handler for waitlist submissions
│   ├── globals.css               # Tailwind directives & glassmorphism utilities
│   ├── layout.tsx                # Root layout with Google Fonts & metadata
│   └── page.tsx                  # Main client-side landing page orchestrator
├── components/
│   ├── CallToAction.tsx          # Summit CTA banner with trial & demo triggers
│   ├── CustomCursor.tsx          # Spring-physics custom trailing cursor
│   ├── FeaturesShowcase.tsx      # 3D tilt dashboard with 4 tabs & Kanban board
│   ├── Footer.tsx                # Interactive acoustic footer & back-to-top ring
│   ├── Hero.tsx                  # Parallax hero with alpine canvas particles
│   ├── HowItWorks.tsx            # 4-Step interactive workspace walkthrough
│   ├── LogoMarquee.tsx           # Infinite logo marquee with pause-on-hover
│   ├── Navbar.tsx                # Floating glassmorphic navbar with audio toggle
│   ├── Pricing.tsx               # Tiered pricing plans with monthly/yearly toggle
│   ├── Testimonials.tsx          # Infinite testimonial wall & animated carousel
│   └── WaitlistModal.tsx         # Accessible waitlist/auth modal with confetti
├── lib/
│   ├── audio.ts                  # Web Audio API procedural sound synthesizer
│   ├── data.ts                   # Strongly typed mock data (users, deals, reviews)
│   └── utils.ts                  # Tailwind clsx / twMerge helper utility
├── public/
│   └── images/                   # Optimized alpine photography assets
├── next.config.mjs               # Next.js configuration
├── tailwind.config.ts            # Tailwind theme extensions & font mappings
├── tsconfig.json                 # TypeScript strict configuration
└── package.json                  # Dependencies & scripts
```

---

## 💻 Local Development

### 1. Clone the repository
```bash
git clone https://github.com/Miito456/Nexora.git
cd Nexora
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### 4. Build for production
```bash
npm run build
npm start
```
