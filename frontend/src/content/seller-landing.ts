import type {
  HeaderContent,
  HeroContent,
  CategoryItem,
  DualEarningContent,
  BenefitsContent,
  FeesContent,
  HowItWorksContent,
  JobAlertsContent,
  ToolsContent,
  SuccessSnapshotsContent,
  FAQContent,
  FinalCTAContent,
  FooterContent,
} from './types';

export const headerContent: HeaderContent = {
  brandName: 'PackMyCode',
  navItems: [
    { label: 'Marketplace', href: '/marketplace' },
    { label: 'Services', href: '/services' },
    { label: 'Jobs', href: '/jobs' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Support', href: '/support' },
  ],
  signInHref: '/login',
  ctaText: 'Become a Seller',
  ctaHref: '/register/seller',
};

export const heroContent: HeroContent = {
  headline: 'Turn your code and skills into real income',
  subtext:
    'Sell source code, themes, scripts, and development services in one place. No juggling multiple platforms. One account, two earning streams.',
  primaryCta: {
    text: 'Become a Seller',
    href: '/register/seller',
  },
  secondaryCta: {
    text: 'Browse Marketplace',
    href: '/marketplace',
  },
  trustPoints: [
    { icon: 'check', text: 'No monthly fee to start' },
    { icon: 'code', text: 'Built for programmers & tech creators' },
    { icon: 'shield', text: 'Structured workflow between buyers and sellers' },
  ],
};

export const categories: CategoryItem[] = [
  {
    id: 'code-scripts',
    icon: 'code',
    title: 'Code & Scripts',
    description:
      'Utility scripts, automation tools, algorithms, and reusable code snippets that save developers time.',
  },
  {
    id: 'themes-templates',
    icon: 'template',
    title: 'Themes & Templates',
    description:
      'Website themes, landing page templates, admin dashboards, and UI kits for popular frameworks.',
  },
  {
    id: 'plugins-addons',
    icon: 'puzzle',
    title: 'Plugins & Add-ons',
    description:
      'Extensions for CMS platforms, IDE plugins, browser extensions, and framework add-ons.',
  },
  {
    id: 'full-projects',
    icon: 'rocket',
    title: 'Full Projects & SaaS Starters',
    description:
      'Complete applications, SaaS boilerplates, mobile app templates, and production-ready starter kits.',
  },
  {
    id: 'services',
    icon: 'tools',
    title: 'Services',
    description:
      'Custom development, bug fixes, code reviews, API integrations, and one-time development tasks.',
  },
  {
    id: 'maintenance',
    icon: 'support',
    title: 'Maintenance & Support',
    description:
      'Ongoing maintenance contracts, technical support packages, and retainer-based development help.',
  },
];

export const dualEarningContent: DualEarningContent = {
  title: 'One Account, Two Earning Streams',
  paragraphs: [
    'Manage both your digital products and development services from a single dashboard. List a SaaS starter kit in the morning, take on a custom development project in the afternoon. Less friction, more reach, all in one place.',
    'Stop juggling Fiverr, Upwork, and CodeCanyon. PackMyCode lets you build multiple income streams without maintaining multiple profiles. Track everything—products sold, services delivered, earnings and payouts—in one unified dashboard.',
  ],
};

export const benefitsContent: BenefitsContent = {
  sectionTitle: 'Why developers choose PackMyCode',
  benefits: [
    {
      id: 'dev-only',
      icon: 'code',
      title: 'Dev-Only Marketplace',
      description:
        'No random gigs. No "design my logo" requests. Every buyer on PackMyCode is looking for real development work—code, scripts, services. Your skills are the product here.',
    },
    {
      id: 'dual-earning',
      icon: 'money',
      title: 'Products + Services Together',
      description:
        'Sell a React component library AND offer customization services. Most platforms force you to choose. We let you do both from one profile.',
    },
    {
      id: 'fair-visibility',
      icon: 'star',
      title: 'Fair Visibility',
      description:
        'New sellers get exposure too. Our system rotates opportunities so you\'re not competing only on reviews. Quality work gets noticed, not just seniority.',
    },
    {
      id: 'transparent-fees',
      icon: 'shield',
      title: 'Transparent Fees',
      description:
        'No hidden charges, no surprise deductions. You know exactly what you earn on every sale. Early sellers get an even better rate.',
    },
  ],
};

export const feesContent: FeesContent = {
  sectionTitle: 'Earn transparently, with clear fees',
  intro:
    "We believe in straightforward pricing. Here's exactly how earnings work on PackMyCode.",
  fees: [
    {
      id: 'no-monthly',
      title: 'Monthly Fee',
      value: '$0',
      description:
        'No subscription required. Create your seller account and start listing for free.',
      highlight: false,
    },
    {
      id: 'early-seller',
      title: 'Early Seller Rate',
      value: '10%',
      description:
        'Join now and pay just 10% commission on each sale for your first 12 months. Lock in this rate today.',
      highlight: true,
    },
    {
      id: 'standard',
      title: 'Standard Rate',
      value: 'TBD',
      description:
        'After your early seller period, standard platform fees apply. We\'ll communicate rates clearly before any changes.',
      highlight: false,
    },
  ],
  payoutInfo:
    'Withdraw your earnings after orders are completed and cleared. Payout methods and schedules are clearly displayed in your seller dashboard.',
};

export const howItWorksContent: HowItWorksContent = {
  sectionTitle: 'How selling on PackMyCode works',
  steps: [
    {
      stepNumber: 1,
      title: 'Create your free seller account',
      description:
        'Sign up in under 2 minutes. No credit card required, no approval process. Start building your profile immediately.',
      icon: 'user',
    },
    {
      stepNumber: 2,
      title: 'Set up your profile and list products/services',
      description:
        'Add your skills, portfolio, and pricing. List digital products, development services, or both.',
      icon: 'template',
    },
    {
      stepNumber: 3,
      title: 'Get discovered',
      description:
        'Buyers find you through search, skill tags, and job posts. Our matching system connects you with relevant opportunities.',
      icon: 'star',
    },
    {
      stepNumber: 4,
      title: 'Deliver work and withdraw earnings',
      description:
        'Complete orders, collect reviews, and withdraw your earnings. Rinse and repeat.',
      icon: 'money',
    },
  ],
  reassurance:
    'You control your pricing, delivery timeline, and what you offer. PackMyCode just connects you with buyers and handles the transactions.',
};

export const jobAlertsContent: JobAlertsContent = {
  sectionTitle: 'Get job offers that match your skills',
  description:
    "When clients post development jobs, PackMyCode notifies relevant sellers first based on skills, experience, and activity. There's a fair rotation system so newer sellers get chances too—not just the established names.",
  benefits: [
    'Relevant jobs matched to your skill tags',
    'Fair chances for newer and established sellers',
    'Less random spam, more targeted opportunities',
  ],
};

export const toolsContent: ToolsContent = {
  sectionTitle: 'Tools that make selling easier',
  features: [
    {
      id: 'inbox',
      icon: 'mail',
      title: 'Centralized inbox',
      description:
        'All client conversations in one place. No scattered emails or missed messages.',
    },
    {
      id: 'tracking',
      icon: 'chart',
      title: 'Order tracking',
      description:
        'Track milestones, deadlines, and deliverables. Keep projects organized.',
    },
    {
      id: 'delivery',
      icon: 'rocket',
      title: 'Built-in file delivery',
      description:
        'Securely deliver products and project files. Automatic download links for buyers.',
    },
    {
      id: 'analytics',
      icon: 'chart',
      title: 'Basic analytics',
      description:
        'See views, clicks, and order stats. Understand what\'s working.',
    },
    {
      id: 'disputes',
      icon: 'shield',
      title: 'Dispute support',
      description:
        'Clear rules and a support team to help resolve issues fairly.',
    },
  ],
};

export const successSnapshotsContent: SuccessSnapshotsContent = {
  sectionTitle: 'Seller success starts small',
  intro:
    "PackMyCode is growing, and early sellers are building their profiles as the marketplace expands. Here's what success can look like:",
  snapshots: [
    {
      id: 'snapshot-1',
      scenario:
        'A Laravel developer lists a SaaS starter kit. A buyer purchases it, loves the code quality, and hires the same developer for a customization project.',
      icon: 'code',
    },
    {
      id: 'snapshot-2',
      scenario:
        'A frontend dev offers "React component fixes" as a service. Word spreads through reviews, and repeat clients start coming in.',
      icon: 'tools',
    },
    {
      id: 'snapshot-3',
      scenario:
        'A DevOps engineer lists deployment scripts. Downloads turn into consulting inquiries for larger infrastructure projects.',
      icon: 'rocket',
    },
  ],
};

export const faqContent: FAQContent = {
  sectionTitle: 'FAQ for new sellers',
  items: [
    {
      id: 'faq-1',
      question: 'Do I need to pay to join as a seller?',
      answer:
        'No. There is no monthly fee to become a seller on PackMyCode. You only pay a commission when you make a sale.',
    },
    {
      id: 'faq-2',
      question: 'Can I sell both products and services from the same account?',
      answer:
        'Yes. That\'s what makes PackMyCode different. List digital products (code, templates, plugins) and offer development services (custom work, bug fixes, consulting) all from one profile.',
    },
    {
      id: 'faq-3',
      question: 'What is the commission and how does the 10% early-seller offer work?',
      answer:
        'If you sign up now, you lock in a 10% commission rate for your first 12 months. After that, standard platform fees apply. We\'ll always communicate fee changes clearly in advance.',
    },
    {
      id: 'faq-4',
      question: 'Can I sell code I already list on other marketplaces?',
      answer:
        'Yes, as long as you own the rights and aren\'t violating exclusivity agreements with other platforms. Many sellers list the same products across multiple marketplaces.',
    },
    {
      id: 'faq-5',
      question: 'What kind of projects do buyers usually post here?',
      answer:
        'Buyers on PackMyCode are looking for development work: custom web apps, mobile development, bug fixes, API integrations, code customizations, and ready-made solutions they can deploy.',
    },
    {
      id: 'faq-6',
      question: 'Is there any review or rating system for sellers?',
      answer:
        'Yes. Buyers can leave reviews after completed orders. Your rating builds over time and helps you stand out. But we also give new sellers visibility so you\'re not starting from zero.',
    },
    {
      id: 'faq-7',
      question: 'Can I work with buyers from any country?',
      answer:
        'Yes. PackMyCode is a global marketplace. You can work with buyers worldwide, though payout options may vary by region.',
    },
    {
      id: 'faq-8',
      question: 'How do payouts work?',
      answer:
        'Once an order is completed and the clearance period passes, funds are available for withdrawal. Payout methods and minimum thresholds are displayed in your seller dashboard.',
    },
  ],
};

export const finalCtaContent: FinalCTAContent = {
  headline: 'Ready to turn your code into income?',
  subtext:
    'Join as an early seller and lock in 10% commission for your first 12 months. No monthly fees. Built for developers.',
  primaryCta: {
    text: 'Become a Seller',
    href: '/register/seller',
  },
  secondaryLink: {
    text: 'Have questions? Contact our team',
    href: '/contact',
  },
};

export const footerContent: FooterContent = {
  brandName: 'PackMyCode',
  linkGroups: [
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'How It Works', href: '/how-it-works' },
        { label: 'Pricing', href: '/pricing' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Help Center', href: '/help' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Terms', href: '/terms' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Seller Policies', href: '/seller-policies' },
      ],
    },
  ],
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/packmycode', icon: 'facebook' },
    { platform: 'LinkedIn', href: 'https://linkedin.com/company/packmycode', icon: 'linkedin' },
    { platform: 'X', href: 'https://x.com/packmycode', icon: 'twitter' },
  ],
  copyright: `© ${new Date().getFullYear()} PackMyCode. All rights reserved.`,
};
