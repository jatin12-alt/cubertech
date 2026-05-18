# CuberTech Portfolio

A premium, cinematic, animation-driven portfolio website inspired by the design system of Cuberto, tailored and branded for **CuberTech**. Built with uncompromising attention to visual excellence, fluid micro-interactions, and modern WebGL backgrounds.

![CuberTech Portfolio Preview](./assets/projects/puntopago/screenshot/1.jpg)

---

## ✨ Key Features

- **Immersive 3D WebGL Backgrounds:** Custom Three.js interactive animated backgrounds (`three-bg.js`) replacing heavy video assets for optimized performance and stunning aesthetics.
- **Magnetic Cursor & Micro-Interactions:** Agency-standard magnetic floating buttons, custom cursor follow states, and precise rolling text hover animations powered by custom cubic-bezier timing.
- **Premium Typography & Layout:** Built on custom `@font-face` definitions for `Suisse Intl` (weights 300–700) and `Manrope`, utilizing fluid viewport-percentage (`vw`) units for flawless scaling across desktop and mobile.
- **Robust Navigation & Asset Fallback:** Universal fallback handling (`asset-fallback.js`) guaranteeing high-fidelity asset loading, automatic scroll restoration via `sessionStorage`, and clean routing between complex case study templates.
- **SEO & Performance Optimized:** Configured for Vercel (`vercel.json`) with clean URLs and trailing-slash enforcement. Fully sanitized HTML5 structures ensuring zero parse errors in modern build tools like Vite.

---

## 📂 Project Structure

```text
cubertech-portfolio/
├── about/                  # Company / About page
├── assets/                 # Global assets (CSS, JS, Fonts, Images, Three.js scripts)
├── blog/                   # Blog listing & articles
├── contacts/               # Get in touch / Contact page
├── projects/               # Detailed project case studies (Punto Pago, Genesis, etc.)
├── services/               # Services & capabilities page
├── 404.html                # Custom dark-mode 404 error page
├── index.html              # Main landing page & showreel
├── package.json            # Vite development dependencies
├── vercel.json             # Vercel deployment routing configuration
└── README.md               # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your system.

### Installation & Local Development

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   Start the local Vite development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5174/` (or the port specified in your terminal) to view the application in your browser.

3. **Build for Production:**
   ```bash
   npm run build
   ```

---

## 🛠️ Technology Stack

- **Core:** HTML5, Vanilla JavaScript
- **Styling:** Vanilla CSS, Custom CSS Grid (`cb-container`), Glassmorphism utilities
- **Graphics & Animation:** Three.js (WebGL), GSAP (GreenSock Animation Platform)
- **Tooling & Deployment:** Vite, Vercel

---

## 📄 License

This project is proprietary and customized for CuberTech. All rights reserved.
