# Data Model: PackMyCode Seller Landing Page

**Feature**: 001-seller-landing
**Date**: 2025-11-29
**Type**: Frontend Component Model (no database entities)

## Overview

This document defines the TypeScript interfaces and component specifications for the seller landing page. Since this is a static frontend page with no backend, the "data model" represents the shape of content and props for React components.

---

## Content Interfaces

### Navigation & Header

```typescript
interface NavItem {
  label: string;      // Display text: "Marketplace", "Services", etc.
  href: string;       // Link destination
  isExternal?: boolean; // Opens in new tab if true
}

interface HeaderContent {
  brandName: string;  // "PackMyCode"
  logoSrc?: string;   // Optional logo image path
  navItems: NavItem[];
  signInHref: string;
  ctaText: string;    // "Become a Seller"
  ctaHref: string;    // Registration flow URL
}
```

### Hero Section

```typescript
interface TrustPoint {
  icon?: string;      // Icon name or path
  text: string;       // "No monthly fee to start"
}

interface HeroContent {
  headline: string;   // "Turn your code and skills into real income"
  subtext: string;    // Explanatory paragraph
  primaryCta: {
    text: string;     // "Become a Seller"
    href: string;
  };
  secondaryCta: {
    text: string;     // "Browse Marketplace"
    href: string;
  };
  trustPoints: TrustPoint[]; // 2-3 items
}
```

### Category Grid

```typescript
interface CategoryItem {
  id: string;           // Unique identifier
  icon: string;         // Icon name/path
  title: string;        // "Code & Scripts"
  description: string;  // 1-2 sentence description
}

// Expected: 6 categories
// - Code & Scripts
// - Themes & Templates
// - Plugins & Add-ons
// - Full Projects & SaaS Starters
// - Services
// - Maintenance & Support
```

### Dual Earning Section

```typescript
interface DualEarningContent {
  title: string;        // "One Account, Two Earning Streams"
  paragraphs: string[]; // 2 paragraphs explaining the model
  illustration?: string; // Optional graphic
}
```

### Benefits Section

```typescript
interface BenefitItem {
  id: string;
  icon?: string;
  title: string;        // Short benefit title
  description: string;  // 1-3 sentences
}

interface BenefitsContent {
  sectionTitle: string; // "Why developers choose PackMyCode"
  benefits: BenefitItem[]; // 3-4 items
}

// Expected benefits:
// - Dev-only marketplace
// - Products + services in one profile
// - Fair visibility
// - Transparent fee model
```

### Fees Section

```typescript
interface FeeItem {
  id: string;
  title: string;        // "Early Seller Rate"
  value: string;        // "10%"
  description: string;  // Explanation
  highlight?: boolean;  // Visual emphasis
}

interface FeesContent {
  sectionTitle: string; // "Earn transparently, with clear fees"
  intro: string;        // Introductory text
  fees: FeeItem[];      // Fee breakdown
  payoutInfo: string;   // General payout information
}

// Fee items:
// - No monthly fee to join
// - 10% commission for early sellers (12 months)
// - Standard fees after 12 months
```

### How It Works Section

```typescript
interface StepItem {
  stepNumber: number;   // 1, 2, 3, 4
  title: string;        // "Create your free seller account"
  description: string;  // 1-2 sentences
  icon?: string;
}

interface HowItWorksContent {
  sectionTitle: string; // "How selling on PackMyCode works"
  steps: StepItem[];    // 3-4 steps
  reassurance: string;  // Closing reassurance text
}

// Steps:
// 1. Create your free seller account
// 2. Set up your profile and list products/services
// 3. Get discovered through search, tags, and job posts
// 4. Deliver work, get reviews, and withdraw earnings
```

### Job Alerts Section

```typescript
interface JobAlertsContent {
  sectionTitle: string; // "Get job offers that match your skills"
  description: string;  // Explanatory paragraph
  benefits: string[];   // 2-3 bullet points
}

// Benefits:
// - Relevant jobs matched to your skill tags
// - Fair chances for newer and established sellers
// - Less random spam, more targeted opportunities
```

### Tools Section

```typescript
interface ToolFeature {
  id: string;
  icon?: string;
  title: string;        // "Centralized inbox"
  description: string;  // Brief explanation
}

interface ToolsContent {
  sectionTitle: string; // "Tools that make selling easier"
  features: ToolFeature[]; // 4-6 features
}

// Features:
// - Centralized inbox for all client conversations
// - Order tracking and milestones
// - Built-in file delivery for products and project handovers
// - Basic analytics: views, clicks, and order stats
// - Clear dispute rules and support pathways
```

### Success Snapshots Section

```typescript
interface SnapshotItem {
  id: string;
  scenario: string;     // Illustrative scenario text
  icon?: string;
}

interface SuccessSnapshotsContent {
  sectionTitle: string; // "Seller success starts small"
  intro: string;        // Context about early sellers
  snapshots: SnapshotItem[]; // 2-3 illustrative scenarios
}

// Note: These are illustrative scenarios, NOT testimonials
// Example: "A Laravel developer lists a starter kit and gets
//          a customization project from a buyer who loves it."
```

### FAQ Section

```typescript
interface FAQItem {
  id: string;
  question: string;
  answer: string;
  isExpanded?: boolean; // For accordion state
}

interface FAQContent {
  sectionTitle: string; // "FAQ for new sellers"
  items: FAQItem[];     // 6-8 Q&A pairs
}

// Questions to cover:
// - Do I need to pay to join as a seller?
// - Can I sell both products and services from the same account?
// - What is the commission and how does the 10% early-seller offer work?
// - Can I sell code I already list on other marketplaces?
// - What kind of projects do buyers usually post here?
// - Is there any review or rating system for sellers?
// - Can I work with buyers from any country?
// - How do payouts work?
```

### Final CTA Section

```typescript
interface FinalCTAContent {
  headline: string;     // "Ready to turn your code into income?"
  subtext: string;      // Reminder of benefits
  primaryCta: {
    text: string;       // "Become a Seller"
    href: string;
  };
  secondaryLink?: {
    text: string;       // "Have questions? Contact our team"
    href: string;
  };
}
```

### Footer

```typescript
interface FooterLinkGroup {
  title: string;        // Group heading
  links: NavItem[];
}

interface SocialLink {
  platform: string;     // "Facebook", "LinkedIn", "X"
  href: string;
  icon: string;
}

interface FooterContent {
  brandName: string;
  linkGroups: FooterLinkGroup[];
  socialLinks: SocialLink[];
  copyright: string;
}

// Link groups:
// - Company: About, How It Works, Fees
// - Support: Help Center, Contact
// - Legal: Terms, Privacy, Seller Policies
```

---

## Component Specifications

### Reusable UI Components

#### Button

```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline';
  size: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;        // If provided, renders as <a>
  onClick?: () => void; // If href not provided
  disabled?: boolean;
  className?: string;   // Additional Tailwind classes
}
```

**Styling**:
- Primary: `bg-[#EA2724] text-white hover:bg-[#d12320]`
- Secondary: `bg-gray-100 text-gray-900 hover:bg-gray-200`
- Outline: `border-2 border-[#EA2724] text-[#EA2724] hover:bg-[#EA2724] hover:text-white`

#### Card

```typescript
interface CardProps {
  children: React.ReactNode;
  variant?: 'elevated' | 'outlined' | 'flat';
  padding?: 'sm' | 'md' | 'lg';
  className?: string;
}
```

#### Accordion (for FAQ)

```typescript
interface AccordionProps {
  items: Array<{
    id: string;
    trigger: React.ReactNode;  // Question
    content: React.ReactNode;  // Answer
  }>;
  allowMultiple?: boolean;
  defaultExpanded?: string[];
}
```

**Accessibility**:
- `aria-expanded` on trigger
- `aria-controls` linking trigger to content
- `role="region"` on content
- Keyboard: Enter/Space toggles, arrow keys navigate

#### Icon

```typescript
interface IconProps {
  name: string;         // Icon identifier
  size?: 'sm' | 'md' | 'lg' | number;
  color?: string;       // Tailwind color class
  className?: string;
  'aria-label'?: string; // For standalone icons
}
```

---

### Section Components

Each section component follows this pattern:

```typescript
interface SectionProps {
  id?: string;          // For anchor links
  className?: string;   // Additional styling
}

// Content is imported from src/content/seller-landing.ts
// Example:
// import { heroContent } from '@/content/seller-landing';
// <Hero content={heroContent} />
```

#### Section Layout Pattern

```tsx
const Section: React.FC<{
  id: string;
  title?: string;
  children: React.ReactNode;
  background?: 'white' | 'gray' | 'brand';
}> = ({ id, title, children, background = 'white' }) => (
  <section
    id={id}
    className={cn(
      'py-16 md:py-24',
      background === 'gray' && 'bg-gray-50',
      background === 'brand' && 'bg-[#EA2724] text-white'
    )}
  >
    <div className="container mx-auto px-4 max-w-7xl">
      {title && (
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          {title}
        </h2>
      )}
      {children}
    </div>
  </section>
);
```

---

## Validation Rules

### Content Validation

| Field | Rule |
|-------|------|
| Headlines | Max 100 characters |
| Descriptions | Max 300 characters |
| CTA text | Max 30 characters |
| FAQ answers | Max 500 characters |
| Category count | Exactly 6 |
| Benefit count | 3-4 |
| Step count | 3-4 |
| FAQ count | 6-8 |
| Tool feature count | 4-6 |
| Snapshot count | 2-3 |

### Accessibility Requirements

| Element | Requirement |
|---------|-------------|
| Buttons | Must have accessible name |
| Icons | aria-label if standalone, aria-hidden if decorative |
| Images | Alt text required |
| Links | Descriptive text (not "click here") |
| Headings | Proper hierarchy (h1 > h2 > h3) |
| Colors | 4.5:1 contrast ratio minimum |
| Focus | Visible focus indicator |

---

## State Management

This page has minimal state:

1. **FAQ Accordion**: Which items are expanded (local component state)
2. **Mobile Menu**: Open/closed state (local component state)

No global state management (Redux, Zustand) needed.

---

## API Contracts

**N/A** - This is a static landing page with no backend API integration.

All CTAs link to external URLs:
- "Become a Seller" → `/register/seller` (registration flow)
- "Browse Marketplace" → `/marketplace`
- "Sign In" → `/login`

Footer links are standard navigation to other pages.
