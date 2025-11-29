// Navigation & Header
export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
}

export interface HeaderContent {
  brandName: string;
  logoSrc?: string;
  navItems: NavItem[];
  signInHref: string;
  ctaText: string;
  ctaHref: string;
}

// Hero Section
export interface TrustPoint {
  icon?: string;
  text: string;
}

export interface HeroContent {
  headline: string;
  subtext: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryCta: {
    text: string;
    href: string;
  };
  trustPoints: TrustPoint[];
}

// Category Grid
export interface CategoryItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

// Dual Earning Section
export interface DualEarningContent {
  title: string;
  paragraphs: string[];
  illustration?: string;
}

// Benefits Section
export interface BenefitItem {
  id: string;
  icon?: string;
  title: string;
  description: string;
}

export interface BenefitsContent {
  sectionTitle: string;
  benefits: BenefitItem[];
}

// Fees Section
export interface FeeItem {
  id: string;
  title: string;
  value: string;
  description: string;
  highlight?: boolean;
}

export interface FeesContent {
  sectionTitle: string;
  intro: string;
  fees: FeeItem[];
  payoutInfo: string;
}

// How It Works Section
export interface StepItem {
  stepNumber: number;
  title: string;
  description: string;
  icon?: string;
}

export interface HowItWorksContent {
  sectionTitle: string;
  steps: StepItem[];
  reassurance: string;
}

// Job Alerts Section
export interface JobAlertsContent {
  sectionTitle: string;
  description: string;
  benefits: string[];
}

// Tools Section
export interface ToolFeature {
  id: string;
  icon?: string;
  title: string;
  description: string;
}

export interface ToolsContent {
  sectionTitle: string;
  features: ToolFeature[];
}

// Success Snapshots Section
export interface SnapshotItem {
  id: string;
  scenario: string;
  icon?: string;
}

export interface SuccessSnapshotsContent {
  sectionTitle: string;
  intro: string;
  snapshots: SnapshotItem[];
}

// FAQ Section
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQContent {
  sectionTitle: string;
  items: FAQItem[];
}

// Final CTA Section
export interface FinalCTAContent {
  headline: string;
  subtext: string;
  primaryCta: {
    text: string;
    href: string;
  };
  secondaryLink?: {
    text: string;
    href: string;
  };
}

// Footer
export interface FooterLinkGroup {
  title: string;
  links: NavItem[];
}

export interface SocialLink {
  platform: string;
  href: string;
  icon: string;
}

export interface FooterContent {
  brandName: string;
  linkGroups: FooterLinkGroup[];
  socialLinks: SocialLink[];
  copyright: string;
}
