# Design System Document: The Kinetic Editorial

This design system is a high-end, performance-driven framework designed to bridge the gap between elite athletic data and premium editorial aesthetics. Inspired by the precision of Apple Fitness and the kinetic energy of Nike Run Club, this system moves beyond static "app templates" to create a living, breathing digital environment.

---

## 1. Overview & Creative North Star
**Creative North Star: "The Pulse of Precision"**

We do not build grids; we build momentum. The "Pulse of Precision" aesthetic centers on the tension between massive, high-contrast typography and lightweight, ethereal glass surfaces. 

To break the "standard" startup look, we employ:
*   **Intentional Asymmetry:** Stats are often offset or oversized to create a sense of movement.
*   **Layered Depth:** We treat the screen as a physical space where data floats at different altitudes.
*   **Vibrant Kineticism:** Use of high-chroma neon accents against a deep, infinite navy background to simulate a high-end gym at night or a pre-dawn city run.

---

## 2. Colors & Surface Logic

Our palette is engineered for high-visibility and psychological "activation." 

### The Palette (Material Design Mapping)
*   **Primary (`#bcff5f`):** The "Neon High-Vis." Use for progress completion, primary CTAs, and critical success states.
*   **Secondary (`#679cff`):** The "Electric Flow." Use for secondary metrics (pace, distance) and interactive glass elements.
*   **Tertiary (`#ffa84f`):** The "Energy Spike." Reserved for high-intensity zones, alerts, or "PR" (Personal Record) moments.
*   **Background (`#0a0f13`):** The "Infinite Deep." A near-black navy that provides the canvas for glass effects.

### The "No-Line" Rule
**Strict Mandate:** Designers are prohibited from using 1px solid borders to section content. Layout boundaries must be defined exclusively through:
1.  **Tonal Shifts:** Placing a `surface-container-low` card on a `background` base.
2.  **Negative Space:** Utilizing the Spacing Scale (specifically `8` [2.75rem] or `12` [4rem]) to separate logical groups.
3.  **Soft Blurs:** Defining edges via backdrop-blur transitions.

### Surface Hierarchy & Glassmorphism
We utilize a nested layering system to create depth without clutter:
*   **Level 0 (Base):** `background` (#0a0f13).
*   **Level 1 (Sections):** `surface-container-low`. Use for large grouped areas.
*   **Level 2 (Interactive Cards):** `surface-container` with 60% opacity + 20px Backdrop Blur.
*   **Level 3 (Floating Actions):** `surface-bright` with 80% opacity.

**The "Glass & Gradient" Rule:** Main action buttons and Hero cards should never be flat. Apply a subtle linear gradient from `primary` to `primary-container` at a 135° angle to provide a "liquid neon" feel.

---

## 3. Typography: Editorial Dominance

We use a dual-font strategy to balance aggressive performance with clean utility.

*   **Display & Headlines (Epilogue):** An authoritative sans-serif with a technical edge.
    *   *Usage:* Use `display-lg` (3.5rem) for primary workout stats (BPM, Miles). Use negative letter-spacing (-0.04em) on these large sizes to create a "compact power" look.
*   **UI & Body (Manrope):** A modern, highly legible sans-serif.
    *   *Usage:* All functional UI elements, labels, and secondary descriptions.

**Hierarchy as Identity:** 
By pairing a `display-lg` stat in `primary` neon with a `label-sm` unit descriptor in `on-surface-variant`, we create an "Editorial Dashboard" look that feels like a premium fitness magazine.

---

## 4. Elevation & Depth: Tonal Layering

Traditional drop shadows are too "heavy" for this system. We use **Ambient Atmosphere**.

*   **The Layering Principle:** Depth is achieved by "stacking." A `surface-container-highest` card placed on a `surface-container-low` background creates a natural, soft lift.
*   **Ambient Shadows:** For floating elements (like a workout pause menu), use a shadow with a 40px blur, 0px offset, and 6% opacity of the `primary` color. This creates a "glow" rather than a "shadow."
*   **The "Ghost Border" Fallback:** If accessibility requires a stroke, use `outline-variant` at 15% opacity. It should be felt, not seen.

---

## 5. Components

### Vibrant Action Buttons
*   **Primary:** `primary` fill with `on-primary` (dark) text. Radius: `full`. Use a subtle inner glow (1px, top-down) to simulate a physical button.
*   **Glass Secondary:** Semi-transparent `secondary` with a heavy backdrop blur. Radius: `md`.

### Kinetic Progress Rings
*   **Base Track:** `surface-variant` at 20% opacity.
*   **Active Track:** Gradient from `secondary` to `primary`. 
*   **Animation:** Use an "Elastic" easing function for filling states to mimic physical tension.

### Data Cards
*   **Construction:** No borders. Background: `surface-container`. 
*   **Radius:** `lg` (2rem) for primary dashboard cards; `md` (1.5rem) for nested items.
*   **Spacing:** Content must have at least `5` (1.7rem) internal padding to maintain the "High-End" feel.

### Input Fields
*   **Style:** Minimalist underline or "Glass Tub" (subtle container).
*   **Active State:** The label should transition to `primary` neon, and the "Ghost Border" should increase to 40% opacity.

---

## 6. Do's and Don'ts

### Do:
*   **Do** embrace extreme scale. A "Calories" number can be 80pt if it's the hero of the screen.
*   **Do** use "Breathing Room." If a screen feels crowded, double the spacing token (e.g., move from `4` to `8`).
*   **Do** use `primary` sparingly. It is a "laser pointer"—if everything is neon, nothing is important.

### Don't:
*   **Don't** use 1px solid white or grey dividers. Use a `1.5` (0.5rem) gap or a background color shift.
*   **Don't** use standard "Material" or "Human Interface" corner radiuses. Stick to our `lg` (2rem) and `md` (1.5rem) for a distinct, friendly-but-modern feel.
*   **Don't** use pure black (#000000) for backgrounds. Use our `background` navy (#0a0f13) to allow the glass blurs to have tonal depth.

---

## 7. Signature Elements
*   **The "Pulse" Animation:** Any active heart rate or live metric should have a subtle scale-up/down animation (1.02x) on the container to simulate a heartbeat.
*   **Micro-Gradients:** Apply a 5% `tertiary` (orange) tint to the top-right corner of cards when a user hits a goal to provide "warmth" and energy.