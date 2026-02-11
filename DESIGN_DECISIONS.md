# 🎨 Design Decisions

Our design philosophy for Lumixis Digital was centered around **Premium Minimalism** and **Functional Elegance**. Every visual choice was made to convey innovation, reliability, and high-end engineering.

## 1. Visual Aesthetics: "The Modern Dark Horizon"
- **Dark Mode Primary**: We chose a deep `#0f172a` (Slate-950) background to minimize eye strain and allow neon accents (Indigo/Cyan) to pop, simulating a futuristic command-center aesthetic.
- **Glassmorphism**: UI cards use semi-transparent backgrounds with a `backdrop-filter: blur(12px)`. This creates a sense of depth and layering without cluttering the viewport.
- **Gradient Accents**: We used multi-stop linear gradients (`indigo-500` to `cyan-400`) to highlight calls-to-action and headers, directing the user's eye to high-value areas.

## 2. Layout & Composition
- **8px Baseline Grid**: All spacing (margins, padding, gutters) follows an 8px scale. This ensures mathematical harmony and visual consistency across all pages.
- **Section Pacing**: High-impact "White Space" (or "Dark Space") is used between sections to prevent cognitive overload. We want the user to process one value proposition at a time.
- **Hero Centricity**: The home page features a centered "Unlock the Future" headline to immediately establish the brand's mission.

## 3. Typography
- **Modern Sans-Serif**: We utilized a system-font stack prioritizing clean, geometric grotesques. This ensures zero "Flash of Unstyled Text" (FOUT) and maintains a professional, corporate Feel.
- **Hierarchy**: H1s are bold and large (3rem+) for impact, while body text is kept at a readable 1.1rem with wide line-height (1.6) for maximum legibility.

## 4. Interaction Design
- **Hover States**: Every interactive element (Cards, Buttons, Nav Links) features a subtle `:hover` transform (scale or lift) and transition. This provides tactile feedback, making the interface feel "alive."
- **Animated Entrances**: Sections utilize "Fade-In-Up" animations on scroll to guide the user's journey and make the content feel dynamic.
