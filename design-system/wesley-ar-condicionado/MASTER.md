# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Wesley Ar Condicionado
**Generated:** 2026-12-04 10:19:49
**Category:** Home Services (Plumber/Electrician)

---

## Global Rules

### Color Palette (`pal-mineral-ice` — Sobrescrito conforme `LAYOUT_BRIEF.md`)

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#0B1F3A` | `--color-primary` |
| On Primary | `#FFFFFF` | `--color-on-primary` |
| Secondary | `#E6EEF6` | `--color-secondary` |
| On Secondary | `#0B1F3A` | `--color-on-secondary` |
| Accent/CTA | `#0E7490` | `--color-accent` |
| On Accent/CTA | `#FFFFFF` | `--color-on-accent` |
| Background | `#F3F6FA` | `--color-background` |
| Foreground | `#0B1F3A` | `--color-foreground` |
| Card | `#FFFFFF` | `--color-card` |
| Card Foreground | `#0B1F3A` | `--color-card-foreground` |
| Muted | `#E6EEF6` | `--color-muted` |
| Muted Foreground | `#475569` | `--color-muted-foreground` |
| Border | `#CBD5E1` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#0E7490` | `--color-ring` |

**Color Notes:** Mineral Ice `#F3F6FA` + Deep Navy `#0B1F3A` + Glacial Petroleum `#0E7490` (with subtle `#DC2626` thermal mark accent matching Wesley's real logo).

### Typography (`type-condensed-graphic` + `Petricor` — Sobrescrito conforme `LAYOUT_BRIEF.md`)

- **Heading Font:** Archivo (`500`, `600`, `700`)
- **Body Font:** IBM Plex Sans (`400`, `500`, `600`, `700`)
- **Mono Font:** JetBrains Mono (`500`, `600`) — tabular values (`R$`, BTUs, `5,0 ★`, hours)
- **Handwriting / Calligraphy (`marioluciofjr/petricor`):** `Petricor` (`wght 400–600`) in editorial annotations/captions; `PetricorCaligrafia` (`calt 1`) exclusively in Wesley's personal commitment signature.
- **Mood:** technical precision, mineral coastal clarity, transparent pricing, architectural grid, zero blurry clutter
- **Google Fonts:** `Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono` via `next/font/google` + `Petricor` / `PetricorCaligrafia` via `next/font/local` (`public/fonts/`).

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #EA580C;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #1E40AF;
  border: 2px solid #1E40AF;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #EFF6FF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #1E40AF;
  outline: none;
  box-shadow: 0 0 0 3px #1E40AF20;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Flat Design

**Keywords:** 2D, minimalist, bold colors, no shadows, clean lines, simple shapes, typography-focused, modern, icon-heavy

**Best For:** Web apps, mobile apps, cross-platform, startup MVPs, user-friendly, SaaS, dashboards, corporate

**Key Effects:** No gradients/shadows, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal icons

### Page Pattern (`LAYOUT_BRIEF.md` Sovereign Architecture)

**Pattern Name:** `hero-media-between-text` + Transparent Pricing Calculator + `box-carousel` + `reviews-svg-marquee`

- **Conversion Strategy:** Live starting price strip on the Hero (`R$ 850`, `R$ 250`, `R$ 200/m`, `R$ 600`, `R$ 250`), interactive service & infrastructure calculator sending formatted specs directly to WhatsApp `(12) 98147-6785`, `5,0 ★` rating (`151` reviews) with real verbatim reviews, and `geo-brutal-clean` (`--radius: 0rem`) crisp 1px architectural grid.
- **CTA Placement:** Primary CTA in Header + Hero (`Simular valores e chamar no WhatsApp` & `Ver tabela de preços`) + Interactive Calculator CTA + Dark Contrast Shader Final CTA.
- **Section Order:**
  1. `Header` (`header-minimal` 1px architectural bar)
  2. `Hero` (`hero-media-between-text` + `DotOrbit` shader + `scramble-in` + live 5-price strip)
  3. `Valores Iniciais & Montador de Orçamento` (`#valores` — all 5 services + disclaimer + interactive WhatsApp builder)
  4. `Execução Técnica & Equipamentos` (`#execucao` — `box-carousel` 3D + tools & brands + `PetricorCaligrafia` signature)
  5. `Avaliações Reais do Google` (`#avaliacoes` — `5,0 ★ · 151` + `marquee-along-svg-path` + 5 verbatim reviews)
  6. `Cobertura Litoral Norte & Dúvidas` (`#duvidas` — Caraguatatuba, São Sebastião, Ubatuba, Ilhabela + Seg–Sáb 08h–18h)
  7. `CTA Final` (`cta-shader-band` with `DotOrbit` on `#0B1F3A`)
  8. `Footer`

---

## Anti-Patterns (Do NOT Use)

- ❌ Hidden contact info
- ❌ No certifications

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
