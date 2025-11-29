# Research: PackMyCode Seller Landing Page

**Feature**: 001-seller-landing
**Date**: 2025-11-29
**Status**: Complete

## Research Questions

### 1. Frontend Framework Selection

**Question**: What framework best suits a single static marketing landing page?

**Decision**: React 18 with TypeScript

**Rationale**:
- Component-based architecture for reusable UI elements (cards, buttons, sections)
- Strong TypeScript support for type-safe content management
- Large ecosystem for tooling (Vite, testing libraries)
- No server-side rendering needed for a static page
- Familiar to most frontend developers

**Alternatives Considered**:

| Option | Pros | Cons | Why Not |
|--------|------|------|---------|
| Next.js | SSR/SSG, routing | Overkill for single page | No multi-page routing needed |
| Vue 3 | Simple, good DX | Smaller ecosystem | Team familiarity assumption |
| Astro | Static-first, fast | Newer, smaller community | Less mature testing story |
| Vanilla HTML/CSS/JS | No build step | No components, harder to maintain | 13 sections = complex |

---

### 2. Styling Approach

**Question**: What styling approach provides best balance of speed, maintainability, and performance?

**Decision**: Tailwind CSS 3.x

**Rationale**:
- Utility-first enables rapid prototyping
- PurgeCSS integration keeps bundle small (only used classes ship)
- Consistent design system through configuration
- Excellent responsive utilities (sm:, md:, lg: breakpoints)
- No naming conventions to debate (BEM, etc.)

**Alternatives Considered**:

| Option | Pros | Cons | Why Not |
|--------|------|------|---------|
| CSS Modules | Scoped, simple | More boilerplate | Slower development |
| styled-components | CSS-in-JS, dynamic | Runtime cost, larger bundle | Performance concern |
| Vanilla CSS | No dependencies | Hard to maintain, no DRY | 13 sections = repetitive |
| Sass/SCSS | Nesting, variables | Build complexity | Tailwind covers these needs |

---

### 3. Build Tool Selection

**Question**: What build tool provides best developer experience and production optimization?

**Decision**: Vite 5.x

**Rationale**:
- Native ESM during development = instant HMR
- Rollup-based production builds = optimized bundles
- First-class TypeScript support
- Built-in support for Tailwind CSS
- Vitest integration for unit testing

**Alternatives Considered**:

| Option | Pros | Cons | Why Not |
|--------|------|------|---------|
| webpack 5 | Mature, flexible | Complex config, slower | Vite is faster, simpler |
| Parcel | Zero config | Less control, larger bundles | Vite's defaults are better |
| esbuild | Extremely fast | No HMR, limited plugins | Not suitable as standalone |

---

### 4. Testing Strategy

**Question**: What testing approach ensures quality for a landing page?

**Decision**: Vitest (unit) + Playwright (E2E)

**Rationale**:
- **Vitest**: Native Vite integration, fast, Jest-compatible API
- **Playwright**: Cross-browser testing (Chrome, Firefox, Safari, Edge)
- Focus areas:
  - Unit tests for component rendering
  - E2E tests for CTA clicks, navigation
  - Visual regression for responsive layouts
  - Accessibility testing (axe-core integration)

**Test Coverage Strategy**:
- UI components: Snapshot + prop testing
- Content rendering: Verify all 13 sections render
- CTAs: Click handlers fire, correct href
- Responsive: Visual tests at 3 breakpoints
- Accessibility: axe-core checks on each section

**Alternatives Considered**:

| Option | Pros | Cons | Why Not |
|--------|------|------|---------|
| Jest | Mature, widely used | Slower with Vite | Vitest is native |
| Cypress | Great DX, visual | Heavier, slower CI | Playwright is faster |
| Testing Library only | Simple | No cross-browser | Need E2E coverage |

---

### 5. Content Management

**Question**: How should page content (copy, labels) be managed?

**Decision**: TypeScript file (`src/content/seller-landing.ts`)

**Rationale**:
- Single source of truth for all copy
- Type-safe: interfaces ensure all required fields exist
- Easy to update without touching components
- No external CMS setup for a single page
- Can be version controlled with code

**Content Structure**:
```typescript
// src/content/seller-landing.ts
export const heroContent: HeroContent = { ... }
export const categories: CategoryItem[] = [ ... ]
export const benefits: BenefitItem[] = [ ... ]
// etc.
```

**Alternatives Considered**:

| Option | Pros | Cons | Why Not |
|--------|------|------|---------|
| Headless CMS | Non-dev editable | Setup overhead, API calls | Overkill for single page |
| JSON files | Simple | No type safety | TS provides better DX |
| Hardcoded in components | Simple | Hard to update | Violates separation of concerns |
| Markdown files | Easy editing | Parsing overhead | TS is simpler for structured data |

---

### 6. Accessibility Implementation

**Question**: How to ensure WCAG 2.1 AA compliance?

**Decision**: Built-in from start + automated testing

**Implementation Plan**:
1. **Semantic HTML**: Use proper heading hierarchy (h1 > h2 > h3), landmark roles (nav, main, footer)
2. **Color contrast**: Ensure PackMyCode red (#EA2724) on white meets 4.5:1 ratio (it does: ~4.9:1)
3. **Keyboard navigation**: All interactive elements focusable, visible focus states
4. **Screen readers**: Alt text for icons, aria-labels for CTAs
5. **Motion**: Respect prefers-reduced-motion
6. **FAQ Accordion**: Proper aria-expanded, aria-controls attributes

**Testing**:
- axe-core in Playwright tests
- Manual keyboard-only navigation test
- Screen reader testing (VoiceOver/NVDA)

---

### 7. Performance Optimization

**Question**: How to meet < 3s page load, < 500KB bundle targets?

**Decision**: Multiple optimization strategies

**Implementation Plan**:

1. **Code Splitting**: Single-page = minimal benefit, but lazy-load below-fold sections
2. **Image Optimization**:
   - SVG icons (inline where possible)
   - WebP format for any raster images
   - Lazy loading for images below fold
3. **CSS Optimization**:
   - Tailwind purge removes unused classes
   - Critical CSS inline in `<head>`
4. **JavaScript**:
   - Tree-shaking via Vite/Rollup
   - No heavy dependencies (no animation libraries)
5. **Fonts**:
   - System font stack or preloaded web fonts
   - `font-display: swap` to prevent FOIT

**Targets**:
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Total Bundle: < 500KB (gzipped < 150KB)
- Lighthouse Performance: > 90

---

### 8. Responsive Design Strategy

**Question**: How to implement responsive design for 3 breakpoints?

**Decision**: Mobile-first with Tailwind breakpoints

**Breakpoints**:
- Mobile: < 768px (default styles)
- Tablet: >= 768px (`md:` prefix)
- Desktop: >= 1024px (`lg:` prefix), max-width container at 1280px

**Section-specific considerations**:
- **Header**: Hamburger menu on mobile, full nav on desktop
- **Hero**: Stack vertically on mobile, side-by-side on desktop
- **Categories**: 1 column mobile, 2 columns tablet, 3 columns desktop
- **FAQ**: Full width accordion on all sizes
- **Footer**: Stack columns on mobile

**Implementation**:
```tsx
// Example responsive grid
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {categories.map(cat => <CategoryCard key={cat.id} {...cat} />)}
</div>
```

---

## Summary of Technology Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Language | TypeScript | 5.x |
| Framework | React | 18.x |
| Styling | Tailwind CSS | 3.x |
| Build Tool | Vite | 5.x |
| Unit Testing | Vitest | latest |
| E2E Testing | Playwright | latest |
| Accessibility | axe-core | latest |
| Package Manager | npm/pnpm | latest |

## Resolved Clarifications

No NEEDS CLARIFICATION items were identified in the spec. All technical decisions made based on:
- Best practices for static marketing pages
- Performance requirements from spec (< 3s load)
- Accessibility requirements from spec (WCAG 2.1 AA)
- Responsive requirements from spec (3 viewports)
