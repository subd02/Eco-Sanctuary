# 🌿 EcoSanctuary

EcoSanctuary is a high-end, interactive 3D procedural simulation and gamified lifestyle tracker designed to transform real-world sustainable actions into a flourishing virtual ecosystem. Built for modern web browsers, the application transitions environmental accountability from a chore into an immersive, visually striking indie-game experience.

---

## 🚀 Live Demo & Deployment

* **Live Production URL:** [https://eco-sanctuary.vercel.app](https://eco-sanctuary.vercel.app)
* **Repository:** [https://github.com/subd02/Eco-Sanctuary](https://github.com/subd02/Eco-Sanctuary)

---

## 🎨 Visual Identity & Game Design

EcoSanctuary abandons flat toon-shading for a rich, high-end, **stylized low-poly aesthetic** powered by complex web graphics pipelines:

* **Faceted Low-Poly Textures:** Utilizes explicit mathematical `flatShading` maps across procedural island geometries to create crisp, hand-carved crystal stone and low-poly foliage surfaces that catch light naturally.
* **Cinematic Color Theory & Lighting:** Replaces flat white lighting with dual-tone ambient profiles. A warm, golden sun (`#fffaf0`) casts rich, dramatic real-time shadows, contrasted against a slate-purple (`#5c527f`) and sky-blue hemisphere gradient to bring unmatched color depth to shadowed drop-offs.
* **Atmospheric Particle Engine:** Injects a dynamic sub-scene system using conditional `@react-three/drei` particle matrices. The air quality shifts fluidly based on your ecosystem's real-time health score:
  * *Critical Smog (Tier 1):* Heavy, slow-moving grey dust particles settling low across barren dirt layers.
  * *Neutral/Lush (Tier 2):* Soft, ethereal white ambient mist particles floating lazily over fresh grass.
  * *Crystal Clear (Tier 3):* Hyper-bright, ascending emerald-green fireflies and magic pollen.
* **Juiced Micro-Animations:** Custom marketplace assets (Wind Turbines, Solar Panels) are mathematically lerped (`THREE.MathUtils.lerp`) from scale `0` to `1` on mount, generating a beautiful organic "pop-in" effect when returning from the store view.
* **Glassmorphic UI HUD:** The control panels leverage deep CSS backdrop filters, frosted opacity layers, and high-frequency spring physics via Framer Motion to anchor the user interface over the 3D canvas viewport seamlessly.

---

## 🕹️ Core Gameplay Mechanics

### 1. The Evolving 3D Sanctuary
The player is anchored to three floating island masses that evolve through architectural layers (Grass, Dirt, Cliff) mapped to individual global health states. Purchasing upgrades permanently links and renders interactive green infrastructure directly onto the landmass terrain.

### 2. High-Fidelity Action Log
Users log impact choices across an expanded 6-tier lifestyle catalog:
* **Sustainable Commute:** Biking/walking to slash carbon entries. (+50 XP / +20 Coins)
* **Plant-Based Diet:** Skipping meat to conserve regional water tables. (+30 XP / +15 Coins)
* **Home Efficiency:** Unplugging vampire loads and adjusting active appliances. (+20 XP / +10 Coins)
* **Zero-Waste:** Composting and dedicated recycling loops. (+25 XP / +10 Coins)
* **Under-5 Min Shower:** Fast water-preservation tracker. (+20 XP / +8 Coins)
* **Digital Footprint:** Mass clearing digital server storage load. (+15 XP / +5 Coins)

### 3. Zustand Multiplier Streak Engine
Features a bulletproof state tracking matrix governed by sequential transaction timestamps.
* Logging actions on consecutive days fires a streak tracker that increments a global **XP Multiplier** (up to a 2.0x cap), displaying a flaming HUD badge indicator.
* **Developer Time-Shift Trigger:** Includes a hidden development override built directly into the flaming HUD component. Clicking the badge backward-shifts store timestamps by exactly 24 hours, allowing immediate testing of Day-Pass, Multiplier Scaling, and Streak Reset cycles on command.

### 4. Eco-Marketplace & Analytics Dashboard
Earned EcoCoins can be exchanged for virtual island infrastructure upgrades or converted into actual localized green reward items. Data streams directly feed into an analytical distribution wheel tracking relative water, carbon, and energy metrics over active timelines.

---

## 🛠️ Technical Stack & Architecture

* **Framework:** Next.js (App Router Architecture)
* **Language:** TypeScript
* **3D Engine:** Three.js / React Three Fiber (`@react-three/fiber`)
* **3D Helpers & Post-Processing:** `@react-three/drei` & `@react-three/postprocessing`
* **State Management:** Zustand (Persistent, reactive global slice store)
* **Motion & Micro-Interactions:** Framer Motion
* **Styling Engine:** Tailwind CSS / Tailwind-Merge / Clsx

---

## 📦 Installation & Local Development

Follow these steps to spin up the 3D rendering pipeline and environment on your local machine:

1. **Clone the Repository:**
   ```bash
   git clone [https://github.com/subd02/Eco-Sanctuary.git](https://github.com/subd02/Eco-Sanctuary.git)
   cd Eco-Sanctuary
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

3. **Boot the Development Server:**
   ```bash
   npm run dev
   ```

4. **Open the Project:**
   Navigate to http://localhost:3000 in your browser. 

5. **Production Build Compilation:**
   Verify code bundling and engine optimizations cleanly pass ahead of hosting infrastructure swaps:
   ```bash
   npm run build
   ```

---

## 🌐 Deployment Configuration

This project is fully optimized for automated edge network hosting via **Vercel**:

```bash
# Deploy to production environment seamlessly via Vercel CLI
vercel --prod
```
The workspace ships with an optimized `.gitignore` and customized asset path routing, ensuring static meshes, geometries, and textures contained in the `/public` root resolve cleanly across serverless pipelines.
