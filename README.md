# Nexora — Modern SaaS Landing Page

Nexora is a sleek, dark-themed SaaS landing page concept brought to life with rich animations, fluid interactive components, and responsive design across desktop, tablet, and mobile screens.

![Nexora Preview](assets/img/hero.jpg)

## ✨ Key Features & Interactions

* **Hero & Preloader:**
  * Animated kinetic text preloader.
  * Floating 2D canvas particles (drifting alpine snow/dust) reacting smoothly to cursor movement.
  * Split-text entrance animation with cubic easing.
  * Smooth parallax depth on alpine mountain background.
  * 3D floating micro-metric widgets flanking the hero content.
  * Waitlist counter with animated number ticker.

* **Interactive "How It Works" Section:**
  * Auto-playing step sequence with progress bar indicators.
  * Glassmorphism panel updating live across 4 steps:
    1. *Add Team Members:* Simulated real-time typing of email addresses with pending invites.
    2. *Assign Roles:* Role selector switching permissions in real time.
    3. *Monitor Activity:* Animated weekly activity bar chart and metrics.
    4. *Manage Access:* Interactive permission toggle switches.

* **Interactive Features Dashboard (with 3D Tilt):**
  * Perspective 3D tilt tracking the mouse cursor.
  * Tab navigation with sliding indicator:
    1. *User & Role Management:* Real-time live search, role filter chips, row selection updating the detail pane, and interactive to-do task list with completion toggling and task creation.
    2. *Activity Monitoring:* Animated KPI counters, smooth SVG line chart with hover cursor guide and tooltip, and real-time activity feed with notification bell shake animation.
    3. *Projects & Deal Tracking:* Interactive Kanban board with drag-and-drop to move deals between *Lead*, *In progress*, and *Won*, recalculating stage values and percentages dynamically.
    4. *Access & Account Control:* Permission matrix with switch controls and instant toast notifications.

* **Pricing & Plans:**
  * Monthly vs. Yearly billing switcher with flip price animations and celebration particle bursts.
  * 3D tilt cards with cursor spotlight hover effect.

* **Testimonials:**
  * Carousel with navigation buttons, indicators, and mobile touch swipe gesture support.
  * Continuous dual-column infinite scrolling card wall with hover pause.

* **Audio Micro-Feedback:**
  * Synthesized Web Audio API sound effects (clicks, pops, and chimes) with a dedicated sound toggle in the header.

* **Footer:**
  * Giant "Nexora" serif watermark with interactive piano wave hover effect where letters lift and tilt based on mouse proximity.
  * Reading progress bar & circular SVG progress ring on the back-to-top button.
  * Interactive newsletter subscription form with validation.

* **Waitlist / Auth Modal:**
  * Accessible dialog with backdrop blur, field validations with shake feedback, and animated SVG success check mark.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic, accessible markup with SVG icon sprite.
* **CSS3:** Custom properties, CSS Grid, Flexbox, Glassmorphism backdrop-filters, custom 3D transforms, fluid typography (`clamp`), and mobile-first responsive breakpoints.
* **Vanilla JavaScript:** 0 external runtime dependencies. Native Web Audio API, Canvas 2D particle & confetti engines, IntersectionObserver, and drag-and-drop API.

---

## 🚀 Getting Started

Simply open `index.html` in your web browser or run a local static server:

```bash
# Python
python -m http.server 5500

# Node.js
npx serve
```

Then visit `http://localhost:5500` in your browser.
