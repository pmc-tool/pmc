# Quickstart: PackMyCode Seller Landing Page

**Feature**: 001-seller-landing
**Date**: 2025-11-29

## Prerequisites

- Node.js 18.x or higher
- npm 9.x or pnpm 8.x
- Git

## Quick Setup

```bash
# Clone and enter the project
cd /path/to/pmc-seller

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# http://localhost:5173/become-a-seller
```

## Project Structure

```
frontend/
├── src/
│   ├── components/       # React components
│   │   ├── layout/       # Header, Footer
│   │   ├── sections/     # 11 page sections
│   │   └── ui/           # Button, Card, Accordion, Icon
│   ├── content/          # All page copy/content
│   │   └── seller-landing.ts
│   ├── pages/            # Page components
│   │   └── BecomeASeller.tsx
│   ├── styles/           # Global CSS
│   └── main.tsx          # Entry point
├── tests/
│   ├── unit/             # Vitest tests
│   └── e2e/              # Playwright tests
└── package.json
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run test` | Run unit tests |
| `npm run test:e2e` | Run E2E tests |
| `npm run lint` | Run ESLint |
| `npm run format` | Format with Prettier |

## Development Workflow

### 1. Adding/Editing Content

All page content is in `src/content/seller-landing.ts`:

```typescript
// Edit hero content
export const heroContent: HeroContent = {
  headline: "Turn your code and skills into real income",
  subtext: "Sell source code, themes, scripts, and dev services...",
  // ...
};

// Edit FAQ
export const faqItems: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do I need to pay to join as a seller?",
    answer: "No. There is no monthly fee to become a basic seller..."
  },
  // ...
];
```

### 2. Creating/Modifying Components

Section components are in `src/components/sections/`:

```tsx
// src/components/sections/Hero.tsx
import { heroContent } from '@/content/seller-landing';

export const Hero: React.FC = () => (
  <section id="hero" className="...">
    <h1>{heroContent.headline}</h1>
    {/* ... */}
  </section>
);
```

### 3. Styling

Using Tailwind CSS utility classes:

```tsx
// Responsive example
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  {/* Cards */}
</div>

// Brand color
<button className="bg-[#EA2724] hover:bg-[#d12320] text-white">
  Become a Seller
</button>
```

### 4. Testing

```bash
# Run all unit tests
npm run test

# Run specific test file
npm run test -- Hero.test.tsx

# Run E2E tests
npm run test:e2e

# Run E2E with UI
npm run test:e2e -- --ui
```

## Key Files to Know

| File | Purpose |
|------|---------|
| `src/content/seller-landing.ts` | All page copy |
| `src/pages/BecomeASeller.tsx` | Main page component |
| `src/components/ui/Button.tsx` | Reusable CTA button |
| `src/components/sections/FAQ.tsx` | Accordion component |
| `tailwind.config.js` | Tailwind theme config |
| `tests/e2e/seller-landing.spec.ts` | E2E test suite |

## Environment Variables

No environment variables required for the landing page.

If needed for future features:
```bash
# .env.local (not committed)
VITE_REGISTRATION_URL=/register/seller
VITE_MARKETPLACE_URL=/marketplace
```

## Deployment

```bash
# Build for production
npm run build

# Output in dist/
# Deploy dist/ to any static hosting:
# - Vercel
# - Netlify
# - AWS S3 + CloudFront
# - GitHub Pages
```

## Troubleshooting

### Port already in use
```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
# Or use different port
npm run dev -- --port 3000
```

### Tailwind styles not applying
```bash
# Restart dev server
npm run dev
# Clear cache
rm -rf node_modules/.vite
```

### TypeScript errors
```bash
# Check types
npx tsc --noEmit
# Restart TS server in VS Code: Cmd+Shift+P > "TypeScript: Restart TS Server"
```

## Next Steps

1. Run `/speckit.tasks` to generate implementation tasks
2. Start with P1 user stories (Hero, Categories, CTAs)
3. Implement section by section following data-model.md
4. Write tests as you build each section
5. Run E2E tests to verify full page functionality
