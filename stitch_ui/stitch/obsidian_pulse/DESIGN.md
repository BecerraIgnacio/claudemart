# Design System Specification: The Neural Marketplace

This document defines the visual language and structural logic for a high-end, developer-focused extension marketplace. It moves beyond standard UI kits to create a signature "AI-native" experience that feels technical, precise, and editorial.

---

## 1. Overview & Creative North Star: "The Digital Curator"

The Creative North Star for this system is **"The Digital Curator."** 

In an era of AI-generated noise, this system emphasizes clarity, intentionality, and high-fidelity technicality. We reject the "boxy" nature of standard dashboards in favor of an editorial layout that uses **asymmetric white space** and **tonal layering** to guide the developer’s eye. 

The aesthetic is "Obsidian-Dark"—a sophisticated environment where the interface recedes to let the code and extension logic shine. We achieve a premium feel by breaking the rigid grid; elements may overlap slightly, and typography scales are pushed to extremes (large display vs. tiny, precise labels) to create a sense of authoritative hierarchy.

---

## 2. Colors & Surface Logic

The palette is rooted in deep, atmospheric slates and charcoals, punctuated by high-energy synthetic accents.

### The "No-Line" Rule
Standard 1px borders are strictly prohibited for sectioning. Structural boundaries must be defined solely through background color shifts. For example, a `surface-container-low` sidebar sitting against a `surface` main content area provides enough contrast to be felt without being "seen" as a hard line.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the `surface-container` tiers to create depth through nesting:
- **Baseline:** `surface` (#060e20)
- **Primary Layout Sections:** `surface-container-low` (#091328)
- **Interactive Cards/Elements:** `surface-container-high` (#141f38)
- **Floating Modals/Popovers:** `surface-container-highest` (#192540)

### The Glass & Gradient Rule
To achieve an "AI-native" feel, use **Glassmorphism** for floating elements. 
- **Backdrop Blur:** Use `20px` to `40px` blur on elements using semi-transparent `surface-variant` colors.
- **Signature Textures:** Main CTAs should not be flat. Use a linear gradient transitioning from `primary` (#81ecff) to `primary-dim` (#00d4ec) at a 135° angle to provide a "liquid" digital soul.

---

## 3. Typography: Precision Engineering

The system utilizes a dual-font strategy: **Space Grotesk** for structural impact and **Inter** for high-utility legibility.

- **Display & Headline (Space Grotesk):** These are your "Editorial" voices. Use `display-lg` (3.5rem) for hero sections to create a bold, technical statement. The wide apertures of Space Grotesk feel futuristic and precise.
- **Body & Labels (Inter):** The workhorse. Use `body-md` (0.875rem) for the majority of UI text to maintain a high information density without sacrificing readability.
- **Code Snippets:** All code must use a crisp monospace (e.g., JetBrains Mono or Fira Code) at `label-md` (0.75rem) to ensure technical precision.

**Hierarchy Note:** Use `on-surface-variant` (#a3aac4) for secondary metadata to create a "receding" effect, making the `primary` cyan actions pop with maximum intent.

---

## 4. Elevation & Depth: Tonal Layering

We convey hierarchy through **Tonal Layering** rather than traditional structural lines or heavy shadows.

- **The Layering Principle:** Place a `surface-container-lowest` (#000000) card inside a `surface-container-low` section to create a "sunken" well effect for code editors.
- **Ambient Shadows:** For floating elements, use a "Cyan Glow" shadow: `0px 20px 40px rgba(129, 236, 255, 0.06)`. It should feel like a soft glow from a screen, not a physical drop shadow.
- **The "Ghost Border" Fallback:** If a container requires a border for accessibility, use the `outline-variant` (#40485d) at **15% opacity**. Never use 100% opaque borders.

---

## 5. Components

### Buttons: The "Action Impulse"
- **Primary:** Gradient fill (`primary` to `primary-dim`), `rounded-md` (0.375rem). Text is `on-primary-fixed` (#003840).
- **Secondary:** Transparent background with a "Ghost Border." On hover, shift background to `surface-bright`.
- **Tertiary:** Text-only using `secondary` (#af88ff). Reserved for low-priority technical actions.

### Cards: The "Extension Prism"
Cards must not have borders. Use `surface-container-high` and a `rounded-lg` (0.5rem) corner radius. Use vertical whitespace (spacing `8` or `10`) to separate content within the card rather than divider lines.

### Input Fields: "Technical Entry"
Inputs should use `surface-container-lowest` to feel "recessed" into the interface. Use a `1px` bottom-only "Ghost Border" that illuminates to 100% `primary` cyan on focus.

### Additional Marketplace Components:
- **Manifest Chip:** Small, high-contrast chips using `secondary-container` (#6001d1) and `on-secondary-container` (#e1d0ff) to denote extension categories.
- **Version Terminal:** A specialized `surface-container-highest` block for displaying version history, utilizing `label-sm` monospace typography.

---

## 6. Do’s and Don’ts

### Do:
- **Do** use asymmetric layouts. Align a headline to the left but push the supporting body text 20% from the left margin to create visual tension.
- **Do** use `primary` cyan sparingly. It is a "laser pointer" for the user’s eye; if everything is cyan, nothing is important.
- **Do** leverage the `0.5` to `2` spacing tokens for tight, technical groupings of data (like CLI flags or API parameters).

### Don’t:
- **Don't** use dividers or hair-lines. Use a `1.3rem` (spacing `6`) gap or a background shift instead.
- **Don't** use standard "Grey" shadows. Always tint shadows with the `surface-tint` or `primary` values at very low alpha.
- **Don't** use `rounded-full` for anything other than status indicators or avatars. Square-ish corners (`rounded-sm` or `rounded-md`) feel more technical and "engineered."

---

## 7. Spacing & Rhythm

All spacing must follow the defined scale to maintain a mathematical rhythm.
- **Section Gaps:** `24` (5.5rem) or `20` (4.5rem) to allow the "AI-native" aesthetic to breathe.
- **Component Internals:** `4` (0.9rem) or `5` (1.1rem) for a snug, professional fit.
- **Micro-spacing:** `1` (0.2rem) for connecting labels to their respective inputs/values.

By adhering to these principles, the design system will manifest as a sophisticated, authoritative tool for developers, standing apart from generic, template-driven marketplaces.