# Veodit Design System — Theme.md

> **Source of Truth for all design decisions in this project.**
> Future contributors and AI agents must read this file before making any UI changes.

---

## 1. Dark Theme Color Palette

Veodit uses a **dark-first** design with near-black backgrounds and carefully selected accent colors.

### Background Scale

| Token | Value | Usage |
|-------|-------|-------|
| `bg-[#09090b]` | `oklch(0.09 0 0)` | Page background (root) |
| `bg-zinc-950` | `oklch(0.09 0 0)` | Equivalent Tailwind token |
| `bg-white/[0.02]` | 2% white alpha | Card surface |
| `bg-white/[0.03]` | 3% white alpha | Slightly elevated card |
| `bg-white/5` | 5% white alpha | Hover states, inputs |
| `bg-white/8` | 8% white alpha | Glassmorphism base |

### Text Scale

| Role | Class | Color |
|------|-------|-------|
| Headings | `text-white` | Pure white — `oklch(0.985 0 0)` |
| Body | `text-zinc-300` | `oklch(0.872 0 0)` |
| Secondary | `text-zinc-400` | `oklch(0.708 0 0)` |
| Muted | `text-zinc-500` | `oklch(0.556 0 0)` |
| Disabled | `text-zinc-600` | `oklch(0.439 0 0)` |

### Accent Gradient (Primary Brand Colors)

```
Violet → Cyan → Indigo
from-violet-500  #8b5cf6   oklch(0.606 0.195 293)
to-cyan-500      #06b6d4   oklch(0.717 0.133 215)
```

Usage:
- `bg-gradient-to-r from-violet-600 to-cyan-500` — CTA buttons, highlights
- `gradient-text` utility — Headline accents
- `text-violet-400` — Icon colors, labels, badges

### Border Colors

| Token | Value | Usage |
|-------|-------|-------|
| `border-white/5` | 5% white | Default card border |
| `border-white/[0.06]` | 6% white | Subtle card border |
| `border-white/[0.08]` | 8% white | Glassmorphism border |
| `border-white/10` | 10% white | Interactive element borders |
| `border-violet-500/20` | Violet accent | Featured/highlighted borders |

---

## 2. Typography Rules

### Fonts

- **Primary**: Inter (variable font, loaded via `next/font/google`)
- **Monospace**: Geist Mono (for code, timestamps, editor UI)
- **CSS Variable**: `--font-sans` → Inter, `--font-geist-mono` → Geist Mono

### Scale

| Element | Classes | Notes |
|---------|---------|-------|
| Hero H1 | `text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight` | Max `max-w-4xl` |
| Section H2 | `text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight` | |
| Card H3 | `text-base font-semibold` or `text-xl font-semibold` | |
| Body | `text-lg leading-relaxed` | Sections |
| Body small | `text-sm leading-relaxed` | Cards |
| Label | `text-sm font-medium uppercase tracking-widest` | Section labels |
| Caption | `text-xs` | Meta, timestamps |

### Rules
- **Always** use `tracking-tight` on headings ≥ `text-3xl`
- **Never** use system fonts — always load Inter
- Gradient text uses `gradient-text` utility class (see globals.css)
- No `font-light` — minimum weight is `font-normal`

---

## 3. Spacing Rules

### Section Spacing
```
py-24 md:py-32   →  Standard sections (96px / 128px vertical)
py-16 md:py-20   →  Compact sections (e.g. TrustedBy)
```

### Content Width
```
max-w-7xl mx-auto px-6   →  All section containers
max-w-5xl                →  Pricing grid
max-w-4xl                →  Hero headline
max-w-2xl mx-auto        →  Section subheadings
max-w-xl mx-auto         →  Narrow content blocks
```

### Component Internal Spacing
```
p-6    →  Cards (standard)
p-8    →  Pricing cards
p-4    →  Compact UI panels (editor mockup)
gap-4  →  Grid gaps (mobile)
gap-6  →  Grid gaps (desktop)
gap-3  →  Flex row items
gap-2  →  Icon + text pairs
```

### Section Header → Content Gap
```
mb-16 md:mb-20   →  Between section header and grid content
```

---

## 4. Border Radius Rules

| Size | Value | Usage |
|------|-------|-------|
| `rounded-xl` | 12px | Buttons, inputs, small cards |
| `rounded-2xl` | 16px | Feature cards, modals |
| `rounded-3xl` | 24px | Large showcase panels |
| `rounded-full` | 999px | Badges, pills, toggles, icons |

> **Rule**: Never use `rounded-md` or smaller on hero/showcase elements. Reserve `rounded-sm` for timeline track segments only.

---

## 5. Shadow Rules

Only use **soft, subtle** shadows. Never hard-edge or default browser shadows.

```css
/* Card glow */
shadow-2xl shadow-violet-500/5

/* CTA button hover */
hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]

/* Large CTA */
hover:shadow-[0_0_40px_rgba(139,92,246,0.3)]

/* Floating card */
shadow-xl
```

> **Rule**: All shadows use the brand violet/cyan or are colorless (`shadow-black/50`). Never use `shadow-gray-*`.

---

## 6. Glassmorphism

Two utility classes defined in `globals.css`:

```css
/* Standard glass */
.glass {
  background: oklch(1 0 0 / 5%);
  backdrop-filter: blur(16px);
  border: 1px solid oklch(1 0 0 / 8%);
}

/* Strong glass (header on scroll) */
.glass-strong {
  background: oklch(1 0 0 / 8%);
  backdrop-filter: blur(24px);
  border: 1px solid oklch(1 0 0 / 12%);
}
```

**Use glassmorphism on:**
- Sticky header (after scroll)
- Floating accent cards (hero)
- Mobile nav overlay

**Do NOT use glassmorphism on:**
- Main feature cards (use flat `bg-white/[0.02]`)
- Pricing cards
- Footer

---

## 7. Animation Rules

All animations use **Framer Motion** (`motion/react`). Variants live in `lib/animations.ts`.

### Principles
1. **Subtle, not distracting** — max y-offset is 24px for scroll reveals
2. **Performance** — use `transform` and `opacity` only (no width/height animations)
3. **Stagger** — child elements stagger by 80ms (fast) or 150ms (slow)
4. **Duration** — 0.6s with `ease: [0.22, 1, 0.36, 1]` (custom cubic-bezier)
5. **Once** — `whileInView` always uses `viewport={{ once: true }}`
6. **Reduced motion** — CSS `@media (prefers-reduced-motion: reduce)` disables all CSS animations

### Standard Variants

```ts
// Use for most scroll reveals
fadeInUp    →  opacity: 0, y: 24  →  opacity: 1, y: 0
fadeIn      →  opacity: 0         →  opacity: 1
scaleIn     →  opacity: 0, scale: 0.92  →  opacity: 1, scale: 1
slideInLeft →  opacity: 0, x: -40  →  opacity: 1, x: 0
slideInRight →  opacity: 0, x: 40  →  opacity: 1, x: 0

// Wrap a grid of children
staggerContainer      →  children stagger 80ms
staggerContainerSlow  →  children stagger 150ms
```

### Hover Interactions

```ts
whileHover={hoverLift}   →  y: -4 (card lift)
whileHover={hoverScale}  →  scale: 1.02
whileHover={hoverGlow}   →  boxShadow violet glow
```

### CSS-only Background Animations

```css
.animate-float        →  translateY 0→-12px, 6s ease-in-out infinite
.animate-float-slow   →  translateY + slight rotate, 8s
.animate-pulse-glow   →  opacity + scale pulse, 3s
.animate-marquee      →  translateX for infinite scroll, 30s
.animate-shimmer      →  background-position sweep, 2.5s
.animate-gradient-shift  →  background-position 8s
```

---

## 8. Component Styling Rules

### Buttons

```tsx
// Primary CTA
"bg-gradient-to-r from-violet-600 to-cyan-500 text-white border-0 rounded-xl h-11 px-8 hover:opacity-90 transition-all"

// Secondary/ghost
"bg-white/5 border border-white/10 text-zinc-300 rounded-xl h-11 px-8 hover:bg-white/10 hover:text-white"

// White (for header)
"bg-white text-zinc-950 rounded-xl h-9 px-4 hover:bg-zinc-200"
```

> This project uses `@base-ui/react/button` under the hood. **Do NOT use `asChild` prop** — it is not supported. For link buttons, use a plain `<a>` tag with button-like classes.

### Cards

```tsx
// Standard feature card
"rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.04] hover:border-white/[0.1]"

// Featured/highlighted card (e.g. pricing)
"rounded-2xl border border-violet-500/20 bg-gradient-to-b from-violet-500/[0.06] to-transparent"
```

### Inputs

```tsx
"h-9 rounded-xl border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-zinc-600
 outline-none focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/20"
```

### Badges

```tsx
// Label
"bg-violet-500/10 text-violet-300 border border-violet-500/20 text-xs px-2 py-0.5 rounded-full"

// Muted
"bg-white/5 text-zinc-500 border border-white/5 text-[10px] px-1.5 h-5 rounded-full"
```

---

## 9. Accessibility Rules

1. **Color contrast**: All text must meet WCAG AA (4.5:1 for normal text, 3:1 for large)
   - `text-zinc-400` on `bg-[#09090b]` → ✅ passes
   - `text-zinc-500` on `bg-white/[0.02]` → Use for non-essential text only
2. **Focus rings**: All interactive elements use `focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50` (inherited from shadcn Button)
3. **Keyboard nav**: Header mobile menu and accordion are keyboard-navigable
4. **Semantic HTML**: Use `<main>`, `<header>`, `<footer>`, `<section>`, `<nav>`, `<article>` correctly
5. **ARIA labels**: All icon-only buttons must have `aria-label`
6. **Alt text**: All images must have descriptive `alt` attributes
7. **Reduced motion**: CSS animations are disabled via `@media (prefers-reduced-motion: reduce)`

---

## 10. Responsive Design Rules

| Breakpoint | Width | Notes |
|-----------|-------|-------|
| Base (mobile) | < 640px | Single column, full-width buttons |
| `sm` | ≥ 640px | Side-by-side CTAs, 2-col grids |
| `md` | ≥ 768px | Desktop nav visible, 2-3 col grids |
| `lg` | ≥ 1024px | Floating cards visible, 4-col grids |
| `xl` | ≥ 1280px | Max content width (7xl = 80rem) |

### Mobile Rules
- Nav collapses to hamburger → Sheet (AnimatePresence slide-down)
- Hero floating cards hidden below `lg`
- Showcase right/left sidebars hidden below `md`
- Comparison cards stack vertically

---

## 11. Reusable UI Conventions

### Section Structure Template

```tsx
<section id="section-id" className="relative py-24 md:py-32">
  {/* Optional background decorations */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute ... bg-violet-600/5 blur-[120px]" />
  </div>

  <div className="relative mx-auto max-w-7xl px-6">
    {/* Section header */}
    <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="text-center mb-16 md:mb-20">
      <motion.p variants={fadeInUp} className="text-sm font-medium uppercase tracking-widest text-violet-400 mb-4">
        Label
      </motion.p>
      <motion.h2 variants={fadeInUp} className="text-3xl font-bold ...">
        Headline <span className="gradient-text">Accent</span>
      </motion.h2>
      <motion.p variants={fadeInUp} className="mt-4 text-lg text-zinc-400 max-w-2xl mx-auto">
        Subheading
      </motion.p>
    </motion.div>

    {/* Content */}
  </div>
</section>
```

### Animation Boilerplate

```tsx
// Single element
<motion.div variants={fadeInUp} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}>

// Grid container + children
<motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-40px" }}>
  {items.map(item => (
    <motion.div key={item.id} variants={fadeInUp} whileHover={hoverLift}>
```

---

## 12. Do's and Don'ts

### ✅ Do
- Use `gradient-text` class for headline accents
- Use `glass` / `glass-strong` utilities for frosted surfaces
- Use `pointer-events-none absolute inset-0` for background decorations
- Use `relative` on section wrapper and `z-10` on content
- Set `viewport={{ once: true }}` on all `whileInView` animations
- Use semantic section IDs matching nav links (`#features`, `#pricing`, etc.)
- Keep all content data in `constants/index.ts` — no hardcoded copy in components
- Use the `@/` path alias for all imports

### ❌ Don't
- Don't use `asChild` prop on Button (not supported by `@base-ui/react`)
- Don't use lucide brand icons (`Github`, `Twitter`, `Youtube`, `Instagram`) — they were removed. Use `components/icons/github.tsx` for GitHub.
- Don't use `text-white/50` — use explicit zinc tokens (`text-zinc-400`)
- Don't add inline `style={{ color: ... }}` — use Tailwind classes
- Don't use `animate-spin` for ambient background — use `animate-pulse-glow`
- Don't use `rgba()` in Tailwind classes — use `oklch()` or alpha utilities (`/20`, `/5`)
- Don't hardcode pixel sizes — stick to Tailwind's spacing scale
- Don't forget `"use client"` on any component with hooks or motion
- Don't create new components that duplicate existing ones in `components/landing/`

---

## 13. File Architecture

```
/
├── app/
│   ├── globals.css          ← Design tokens, keyframes, utilities
│   ├── layout.tsx           ← Root layout with dark mode + metadata
│   └── page.tsx             ← Page assembly
├── components/
│   ├── landing/             ← One file per section
│   │   ├── index.ts         ← Barrel export
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── TrustedBy.tsx
│   │   ├── Features.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── Showcase.tsx
│   │   ├── WhyChooseUs.tsx
│   │   ├── Pricing.tsx
│   │   ├── GitHubRepo.tsx
│   │   ├── FAQ.tsx
│   │   ├── CTA.tsx
│   │   └── Footer.tsx
│   ├── icons/
│   │   └── github.tsx       ← Custom GitHub SVG (lucide removed brand icons)
│   └── ui/                  ← shadcn/ui components (do not modify)
├── constants/
│   └── index.ts             ← All content data (features, pricing, FAQ, etc.)
├── hooks/
│   └── use-mobile.ts
├── lib/
│   ├── animations.ts        ← Framer Motion variant presets
│   └── utils.ts
├── types/
│   └── index.ts             ← TypeScript interfaces
└── Theme.md                 ← This file
```
