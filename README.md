# SOVA Studio — Medical Spa Landing Page

A high-fidelity landing page concept built for a boutique medical spa in Manhattan's West Village. This project is part of my frontend design portfolio — the focus is on creating an immersive, luxury digital experience through thoughtful motion design, a strong visual identity, and clean component architecture.

---

## Why This Project

Most medical spa websites look like brochures. I wanted to challenge that.

The goal was to design something that feels as premium as the service itself — where every scroll, hover, and transition reinforces the brand's voice. This meant thinking beyond layout: designing the *feel* of the page, not just its structure.

---

## What's Inside

| Section | Description |
|---|---|
| **Hero** | Full-viewport split layout with an animated morphing orb, floating stat cards, and bokeh particles |
| **Ticker** | Infinite-scroll treatment strip with edge fade |
| **Method** | Brand philosophy with interactive step cards and a spinning decorative ring |
| **Treatments** | Asymmetric bento grid with hover reveal chips and per-card color theming |
| **Skin Finder Quiz** | 3-step interactive quiz built with React state — no library |
| **Team** | Portrait cards with silhouette layers and glow effects |
| **Testimonials** | Mixed-contrast card grid with giant typographic accent |
| **Booking** | Split layout with a fully controlled form and success feedback state |
| **Footer** | Brand description + multi-column nav + social buttons |

---

## Design System

The visual identity is built around contrast, warmth, and restraint.

**Colors**
```
Background:   #0A0810  (near-black with a violet undertone)
Surface:      #13101A
Gold:         #C9A96E  primary accent
Gold Light:   #E2C898
Rose:         #C8957A  secondary accent
Ivory:        #F7F2EC  warm light text
Cream:        #EDE5D8  light section backgrounds
```

**Typography**
- `Playfair Display` — headlines, serif, italic for warmth and elegance
- `DM Sans` — body copy, labels, UI, weight 200–400 only

**Motion principles**
- Scroll reveals: `opacity + translateY`, eased with `cubic-bezier(.22,1,.36,1)`
- Hover states: `transform + box-shadow`, never color alone
- Ambient animation: slow, looping, never distracting — orbs drift, blobs morph, rings spin
- Custom cursor: dot snaps instantly, ring lags with lerp for a tactile feel

---

## Project Structure

```
src/
├── components/             one file per section, CSS lives next to it
│   ├── Cursor.jsx / .css
│   ├── Navbar.jsx / .css
│   ├── Hero.jsx   / .css
│   ├── Ticker.jsx / .css
│   ├── Method.jsx / .css
│   ├── Treatments.jsx / .css
│   ├── Quiz.jsx   / .css
│   ├── Team.jsx   / .css
│   ├── Testimonials.jsx / .css
│   ├── Booking.jsx / .css
│   ├── Footer.jsx  / .css
│   └── Wave.jsx    / .css   reusable SVG section divider
│
├── data/
│   └── content.js    all copy, colors, and config — nothing hardcoded in JSX
│
├── hooks/
│   ├── useCursor.js        rAF loop with lerp for the ring lag effect
│   └── useScrollReveal.js  IntersectionObserver, fires once per element
│
└── styles/
    ├── tokens.css    CSS custom properties (the design token layer)
    └── global.css    reset, shared primitives, all keyframes in one place
```

**Key architectural decisions:**

- All content lives in `data/content.js` — swapping a client's real copy is a one-file change
- CSS is co-located with each component, not global — easier to read, easier to remove
- Hooks are single-responsibility and have zero knowledge of each other
- No animation library — every transition is hand-tuned CSS or a `requestAnimationFrame` loop

---

## Tech

- **React 18** + **Vite** — fast dev server, optimized production output
- **Vanilla CSS** — no Tailwind, no CSS-in-JS; full control over every pixel
- **No UI library** — the quiz, form, cursor, and all animations are custom-built

---

## Running It

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
```

---

## Design Notes Worth Mentioning

**The morphing orb** — the blob shape cycles through four `border-radius` keyframes on a 12-second loop. The goal was something organic that suggests skin, water, or light without being literal.

**Wave dividers** — a single reusable `<Wave />` component that takes `top`, `bottom`, and `flip` props. It keeps section transitions consistent and the App.jsx readable as a table of contents.

**The quiz** — state lives in two `useState` values: current step index and an array of picked answers. Clean, no reducer needed at this scale. The result is static for now; in a real build it would branch on the answer combination.

**Booking form** — fully controlled inputs with a `sent` state flag that transforms the submit button green and auto-resets after 3.5 seconds. No external form library.

**Cursor** — the dot uses `style.left/top` on every frame for zero-lag tracking. The ring uses a lerp coefficient of `0.12` for that slightly delayed, elastic feel that communicates precision.

---

## What I Would Build Next

- Mobile hamburger menu with a slide-in drawer
- Gallery section with lightbox and touch support
- Real quiz branching logic based on the answer combination
- Page-level transitions with React Router + Framer Motion
- Storybook component documentation

---

*Designed and developed as a portfolio piece — open to frontend, UI/UX, and design engineering opportunities.*
