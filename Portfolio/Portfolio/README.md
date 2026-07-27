# Ashwin — Premium Portfolio Website

A complete, production-ready personal portfolio website for **Ashwin**, AI & Full Stack Developer, built with vanilla HTML5, CSS3 and JavaScript (ES6) — no frameworks.

## ✨ Features

- Premium **dark + purple + blue** glassmorphism theme with neon glow accents
- Live animated background: Three.js floating wireframe orbs, Particles.js interactive network, moving gradient blobs, animated grid, mouse spotlight
- Custom glowing cursor with smooth trail and hover states
- Animated preloader with progress bar
- Transparent glass sticky navbar with scroll-spy active links, live clock and mobile menu
- Hero section with Typed.js role animation, 3D tilt profile photo (Vanilla-Tilt), particle burst on hover, floating badges
- About section with animated counters
- Education timeline cards using real photos
- 24-item animated skills grid
- 8 premium project cards with 3D tilt, hover glow and tech tags
- Experience timeline with GSAP ScrollTrigger reveals
- Certificates slider
- Services grid
- Achievements counters
- Contact section with floating-label form and SVG illustration
- Footer with quick links and social icons
- Scroll progress bar, back-to-top button, magnetic buttons, custom scrollbar
- SEO: meta tags, Open Graph tags, favicon, robots.txt, sitemap.xml
- Fully responsive from desktop to mobile
- `prefers-reduced-motion` respected

## 📁 Folder Structure

```
Portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── responsive.css
│   └── animations.css
├── js/
│   ├── main.js
│   ├── particles.js
│   ├── animations.js
│   ├── cursor.js
│   └── tilt.js
├── assets/
│   └── images/
│       ├── profile.png
│       ├── college.jpg
│       ├── school.jpg
│       └── projects/
│           ├── project1.jpg ... project8.jpg
├── favicon.ico
├── robots.txt
├── sitemap.xml
└── README.md
```

## 🚀 Getting Started

1. Unzip the project.
2. Open `index.html` directly in any modern browser — everything works out of the box (libraries load from CDN).
3. To replace images, drop new files into `assets/images/` using the **same filenames**.
4. Update the resume link, social links and contact details directly in `index.html` if they change.

## 🛠 Tech Stack

HTML5 · CSS3 · JavaScript (ES6) · Three.js · GSAP + ScrollTrigger · AOS · Typed.js · Particles.js · Vanilla-Tilt.js · ScrollReveal · Font Awesome 6 · Lottie (ready to use)

## 📝 Notes

- The contact form is client-side only (no backend). Connect it to a service like Formspree, EmailJS or your own API endpoint to receive real submissions — the submit handler lives in `js/main.js`.
- Project view links currently point to `#`; update with live project URLs once deployed.
- All CDN libraries require an internet connection; for a fully offline build, download the libraries into a `vendor/` folder and update the `<script>`/`<link>` tags in `index.html`.

---
Built for Ashwin — AI & Full Stack Developer.
