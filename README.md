# ClipZilla Studio

![ClipZilla Studio](https://img.shields.io/badge/Status-Production%20Ready-success)
![React](https://img.shields.io/badge/React-19-blue)
![Vite](https://img.shields.io/badge/Vite-5-purple)
![Tailwind](https://img.shields.io/badge/TailwindCSS-4-38B2AC)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-black)

ClipZilla Studio is a high-end, premium agency landing page designed to dominate the digital landscape. It features buttery smooth animations, complex interactive physics (like magnetic buttons and 3D tilt cards), and an ultra-modern glassmorphic aesthetic—all perfectly optimized for performance.

---

## 🌟 Key Features

- **Advanced Animations:** Powered by Framer Motion, featuring staggered reveals, infinite scrolling marquees, and mouse-parallax backgrounds.
- **Glassmorphism Design System:** Custom blurred cards with vivid neon glows (primary blue & cyan) on a deep dark `#050608` canvas.
- **Magnetic Physics:** Custom `useSpring` and `useMotionValue` wrappers that pull interactive buttons towards the user's cursor for a premium, tactile UX.
- **Buttery Smooth Scrolling:** Integrated `@studio-freight/lenis` for 120fps smooth scrolling.
- **Massively Optimized:** Implemented component-level lazy loading (`React.lazy`) for everything below the fold, slashing initial bundle size and drastically improving Lighthouse scores.
- **Fully Accessible:** Rigorous ARIA labeling, semantic HTML, and keyboard navigability across all interactive elements.
- **100% Responsive:** Flawlessly adapts from ultra-wide 4K monitors down to small mobile devices.

---

## 📂 Project Structure

```text
src/
├── components/          # Reusable UI Sections
│   ├── ui/              # Micro-components (Buttons, Containers, TiltCards, Magnetic Wrappers)
│   ├── About.jsx        # Company stats and mission
│   ├── Contact.jsx      # Split layout with glowing validation form
│   ├── CTA.jsx          # Final conversion radial burst
│   ├── Footer.jsx       # Multi-column footer with quick links
│   ├── Hero.jsx         # The stunning first impression
│   ├── Navbar.jsx       # Sticky glass header with mobile menu
│   ├── Services.jsx     # 3D interactive service cards
│   ├── Team.jsx         # Responsive native-scroll-snap team grid
│   ├── Testimonials.jsx # Infinite auto-scrolling feedback marquee
│   ├── WhyChooseUs.jsx  # Vertical alternating timeline
│   ├── Workflow.jsx     # Glowing connected step-by-step process
│   └── SmoothScroll.jsx # Lenis wrapper
├── utils/               # Helpers
│   ├── animations.js    # Global Framer Motion variants
│   └── cn.js            # Tailwind merge utility
├── App.jsx              # Main App Component (Lazy Loaded Routing)
├── index.css            # Global CSS variables, custom utilities & themes
└── main.jsx             # React Entry Point
```

---

## 🛠️ Installation & Development

To run this project locally, ensure you have Node.js installed, then execute:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Your server will be running on `http://localhost:5173`.

---

## 🚀 Deployment to Vercel

This project is perfectly configured to be deployed on Vercel with zero extra configuration. 

1. **Push your code to GitHub.**
2. Go to your [Vercel Dashboard](https://vercel.com/new).
3. Click **"Add New..."** > **"Project"**.
4. Import your GitHub repository.
5. Vercel will automatically detect that it is a **Vite** project.
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
6. Click **Deploy**.

Vercel will handle the edge caching and deliver your blazingly fast landing page to the world!

---

*Designed and engineered for maximum conversion. Let's build something extraordinary.*
