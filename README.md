# Threadly — 3D T-shirt Configurator

Design a T-shirt in your browser. Pick a colour, type your slogan, choose a chest symbol, drag to rotate, export the design as a PNG, and click "Order this design" to ping me on WhatsApp.

Built with **React + Three.js + React Three Fiber**. Pure procedural geometry — no external 3D models required. By Shlok ([@Jokeiz](https://github.com/Jokeiz)).

---

## What's special

- **Procedural T-shirt** — built from a single `THREE.Shape` extruded with bevel, so it works with zero asset downloads.
- **Real-time customisation** — colour, custom text, chest symbol, font swap, all instant.
- **Drag to rotate, scroll to zoom** — proper OrbitControls.
- **PNG export** at native canvas resolution (`preserveDrawingBuffer: true`).
- **Studio HDR lighting** + ContactShadows for that glossy product-shot feel.
- **Keyboard shortcuts** — `R` randomize, `E` export, `D` default, `Space` pause rotation.
- **Order CTA** that opens your WhatsApp pre-filled — turns the demo into a lead funnel.

---

## Run locally

```bash
npm install
npm run dev
```

Opens at http://localhost:5175.

---

## File structure

```
threadly/
├─ index.html
├─ package.json
├─ vite.config.js
├─ tailwind.config.js
├─ postcss.config.js
├─ public/favicon.svg
└─ src/
   ├─ main.jsx
   ├─ App.jsx              ← state + keyboard shortcuts
   ├─ index.css
   ├─ data/
   │  └─ presets.js        ← colours, fonts, preset texts, symbols
   └─ components/
      ├─ Scene.jsx          ← Canvas + lights + Tshirt + OrbitControls + Exporter
      ├─ Tshirt.jsx         ← THE 3D MODEL — procedural shirt geometry
      └─ Controls.jsx       ← side panel with everything
```

The fun file to read is **`src/components/Tshirt.jsx`** — it builds an entire 3D garment from a 2D bezier path. Look at `buildShirtGeometry()`. That's the trick.

---

## Deploy this thing

### Step 1 — Create the GitHub repo

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `threadly`
3. Description: `3D T-shirt configurator. Drag, customise, export. Built with Three.js + React.`
4. **Public** · don't add README/.gitignore (already exists)
5. **Create repository**

### Step 2 — Push the code

In the threadly folder's terminal:

```bash
git init
git add .
git commit -m "Initial commit — Threadly 3D shirt configurator"
git branch -M main
git remote add origin https://github.com/Jokeiz/threadly.git
git push -u origin main
```

### Step 3 — Deploy on Vercel

1. [vercel.com/new](https://vercel.com/new) → import `threadly`
2. Don't change any settings → **Deploy**
3. Live URL: `threadly-jokeiz.vercel.app`

### Step 4 — Update your portfolio

Open `Projects/shloks portfolio/src/data/projects.js`. Find the `threadly` entry. Update:

```js
{
  id: 'threadly',
  status: 'LIVE',                                  // ← was 'BUILDING'
  // ...
  href: 'https://threadly-jokeiz.vercel.app',     // ← real URL
  github: 'https://github.com/Jokeiz/threadly',
  metrics: [
    { v: 'LIVE', l: 'Real-time configurator' },
    { v: '60fps', l: 'On modern laptops' },
  ],
},
```

Save → push portfolio repo → Vercel auto-redeploys.

---

## Where to share on launch

### Twitter / X

> Just shipped Threadly — design a T-shirt in 3D, in your browser.
>
> Drag, customise, export. Pure procedural geometry — no models, just bezier curves and bevel.
>
> Live: threadly-jokeiz.vercel.app
> Code: github.com/Jokeiz/threadly
>
> Built it as a portfolio piece. Feedback welcome.

### LinkedIn

> Released **Threadly** — a real-time 3D T-shirt configurator I built with React Three Fiber.
>
> The fun part: the entire 3D shirt is procedural. No `.glb`, no Sketchfab, no Blender. Just a 2D bezier path extruded with bevel — and lit like a product shoot.
>
> Customers can pick fabric colour, type custom text, choose a chest symbol, drag to rotate, and export their design as a PNG. The "Order" button pings me on WhatsApp.
>
> Live demo: [URL]
> Source: github.com/Jokeiz/threadly
>
> Open to freelance briefs — full-stack, 3D, UI work.

### Awwwards / Cosmos.so / FWA

Submit. Threadly has the right ratio of polish-to-novelty for these.

---

## Where to push it further

- **Real glb model** — drop a Sketchfab `.glb` into `public/`, swap the procedural geo for `useGLTF`. Realism level goes up massively.
- **Image upload** — let users upload their own logo (FileReader → THREE.Texture → Decal).
- **AR preview** — `model-viewer` element supports AR. One line of code, huge demo factor on iPhone.
- **Stripe checkout** — wire the Order button to a real cart, ship for real.
- **Print-on-demand integration** — Printful or Printify APIs.

Each of those is a one-evening upgrade and a fresh launch post.

---

## Tech stack

- Vite 5 · React 18 · Three.js · @react-three/fiber · @react-three/drei · Tailwind
- ~250 lines of JSX. Zero external 3D assets.

---

## Licence

MIT — yours to fork, sell, modify. Built by Shlok.
