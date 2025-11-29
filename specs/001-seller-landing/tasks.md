# Tasks: PackMyCode "Become a Seller" Landing Page

**Input**: Design documents from `/specs/001-seller-landing/`
**Prerequisites**: plan.md, spec.md, data-model.md, research.md, quickstart.md

**Tests**: No test tasks included (not explicitly requested in spec). Testing strategy available in research.md.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

Based on plan.md, this is a **single frontend project**:
- Source: `frontend/src/`
- Tests: `frontend/tests/`
- Components: `frontend/src/components/`
- Content: `frontend/src/content/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and React/Vite/Tailwind configuration

- [ ] T001 Initialize Vite project with React and TypeScript template in `frontend/`
- [ ] T002 Install dependencies: react, react-dom, tailwindcss, postcss, autoprefixer, clsx
- [ ] T003 [P] Configure TypeScript in `frontend/tsconfig.json` with strict mode and path aliases
- [ ] T004 [P] Configure Tailwind CSS in `frontend/tailwind.config.js` with PackMyCode brand color (#EA2724)
- [ ] T005 [P] Create global styles with Tailwind base in `frontend/src/styles/globals.css`
- [ ] T006 [P] Configure Vite in `frontend/vite.config.ts` with path aliases (@/ for src/)
- [ ] T007 Create base `frontend/index.html` with semantic meta tags and font loading
- [ ] T008 [P] Setup ESLint and Prettier configuration in `frontend/`

**Checkpoint**: Project builds and runs with `npm run dev`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core UI components and content structure that ALL sections depend on

**CRITICAL**: No section implementation can begin until this phase is complete

- [ ] T009 Create TypeScript interfaces for all content types in `frontend/src/content/types.ts`
- [ ] T010 [P] Implement Button component with variants (primary/secondary/outline) in `frontend/src/components/ui/Button.tsx`
- [ ] T011 [P] Implement Card component with variants in `frontend/src/components/ui/Card.tsx`
- [ ] T012 [P] Implement Icon component with SVG support in `frontend/src/components/ui/Icon.tsx`
- [ ] T013 [P] Create Section wrapper component for consistent layout in `frontend/src/components/ui/Section.tsx`
- [ ] T014 Implement Accordion component for FAQ in `frontend/src/components/ui/Accordion.tsx`
- [ ] T015 Create main App entry point in `frontend/src/App.tsx`
- [ ] T016 Create BecomeASeller page component shell in `frontend/src/pages/BecomeASeller.tsx`

**Checkpoint**: Foundation ready - UI components render, page structure exists

---

## Phase 3: User Story 1 - Developer Discovers Value Proposition (Priority: P1) - MVP

**Goal**: Hero section communicates "one account, two earning streams" value proposition within 3-5 seconds

**Independent Test**: Load page, verify hero headline, subtext, CTAs, and trust points are visible above fold

### Implementation for User Story 1

- [ ] T017 [US1] Create hero content data with headline, subtext, CTAs, trust points in `frontend/src/content/seller-landing.ts` (heroContent section)
- [ ] T018 [US1] Implement Hero section component in `frontend/src/components/sections/Hero.tsx`
- [ ] T019 [US1] Add responsive styles: stack on mobile, side-by-side on desktop for Hero
- [ ] T020 [US1] Ensure primary CTA "Become a Seller" is visible without scrolling on desktop

**Checkpoint**: Hero section renders with all content, CTAs are clickable

---

## Phase 4: User Story 2 - Developer Explores Sellable Categories (Priority: P1)

**Goal**: 6 category cards clearly show what can be sold on PackMyCode

**Independent Test**: Scroll to categories section, verify 6 cards render with titles and descriptions

### Implementation for User Story 2

- [ ] T021 [US2] Create categories content data (6 items) in `frontend/src/content/seller-landing.ts` (categories section)
- [ ] T022 [P] [US2] Implement CategoryCard sub-component in `frontend/src/components/sections/Categories.tsx`
- [ ] T023 [US2] Implement Categories section component with responsive grid (1/2/3 cols) in `frontend/src/components/sections/Categories.tsx`

**Checkpoint**: Categories section renders 6 cards in responsive grid

---

## Phase 5: User Story 9 - Developer Takes Action (Priority: P1)

**Goal**: Multiple CTAs placed strategically for conversion (Header, Final CTA section)

**Independent Test**: Verify "Become a Seller" buttons visible in header and final CTA; clicks navigate to registration

### Implementation for User Story 9

- [ ] T024 [US9] Create header content data (nav items, CTA) in `frontend/src/content/seller-landing.ts` (headerContent section)
- [ ] T025 [US9] Create final CTA content data in `frontend/src/content/seller-landing.ts` (finalCtaContent section)
- [ ] T026 [US9] Implement Header component with logo, nav, and CTA button in `frontend/src/components/layout/Header.tsx`
- [ ] T027 [US9] Add mobile hamburger menu to Header with responsive behavior
- [ ] T028 [US9] Implement FinalCTA section component in `frontend/src/components/sections/FinalCTA.tsx`
- [ ] T029 [US9] Verify all CTA buttons link to `/register/seller`

**Checkpoint**: Header and FinalCTA render with working CTAs

---

## Phase 6: User Story 3 - Developer Understands Dual Earning Model (Priority: P2)

**Goal**: Clear explanation of managing products AND services from one account

**Independent Test**: Scroll to dual earning section, verify title and 2 explanatory paragraphs render

### Implementation for User Story 3

- [ ] T030 [US3] Create dual earning content data in `frontend/src/content/seller-landing.ts` (dualEarningContent section)
- [ ] T031 [US3] Implement DualEarning section component in `frontend/src/components/sections/DualEarning.tsx`

**Checkpoint**: DualEarning section renders with content

---

## Phase 7: User Story 4 - Developer Reviews Fees and Earnings (Priority: P2)

**Goal**: Transparent fee information: no monthly fee, 10% early seller commission, payout info

**Independent Test**: Scroll to fees section, verify all fee items display with accurate information

### Implementation for User Story 4

- [ ] T032 [US4] Create fees content data (3 fee items + payout info) in `frontend/src/content/seller-landing.ts` (feesContent section)
- [ ] T033 [P] [US4] Implement FeeItem sub-component in `frontend/src/components/sections/Fees.tsx`
- [ ] T034 [US4] Implement Fees section component with fee breakdown in `frontend/src/components/sections/Fees.tsx`

**Checkpoint**: Fees section renders with transparent pricing info

---

## Phase 8: User Story 5 - Developer Learns the Selling Process (Priority: P2)

**Goal**: 4-step flow showing: create account → setup profile → get discovered → earn

**Independent Test**: Scroll to how-it-works section, verify 4 steps render sequentially with reassurance text

### Implementation for User Story 5

- [ ] T035 [US5] Create how-it-works content data (4 steps + reassurance) in `frontend/src/content/seller-landing.ts` (howItWorksContent section)
- [ ] T036 [P] [US5] Implement Step sub-component in `frontend/src/components/sections/HowItWorks.tsx`
- [ ] T037 [US5] Implement HowItWorks section component with step flow in `frontend/src/components/sections/HowItWorks.tsx`

**Checkpoint**: HowItWorks section renders 4 steps

---

## Phase 9: User Story 8 - Developer Gets Questions Answered (Priority: P2)

**Goal**: FAQ accordion with 6-8 Q&A pairs addressing common seller concerns

**Independent Test**: Scroll to FAQ, verify questions render, click expands/collapses answers

### Implementation for User Story 8

- [ ] T038 [US8] Create FAQ content data (8 Q&A pairs) in `frontend/src/content/seller-landing.ts` (faqContent section)
- [ ] T039 [US8] Implement FAQ section component using Accordion in `frontend/src/components/sections/FAQ.tsx`
- [ ] T040 [US8] Add accessibility attributes (aria-expanded, aria-controls) to FAQ accordion

**Checkpoint**: FAQ section renders with expandable/collapsible answers

---

## Phase 10: User Story 6 - Developer Discovers Job Matching (Priority: P3)

**Goal**: Explain skill-based job notifications with fair rotation

**Independent Test**: Scroll to job alerts section, verify description and bullet points render

### Implementation for User Story 6

- [ ] T041 [US6] Create job alerts content data in `frontend/src/content/seller-landing.ts` (jobAlertsContent section)
- [ ] T042 [US6] Implement JobAlerts section component with bullet list in `frontend/src/components/sections/JobAlerts.tsx`

**Checkpoint**: JobAlerts section renders with content

---

## Phase 11: User Story 7 - Developer Explores Platform Tools (Priority: P3)

**Goal**: 4-6 tool features showing platform capabilities

**Independent Test**: Scroll to tools section, verify 5-6 feature blurbs render

### Implementation for User Story 7

- [ ] T043 [US7] Create tools content data (5 features) in `frontend/src/content/seller-landing.ts` (toolsContent section)
- [ ] T044 [P] [US7] Implement ToolFeature sub-component in `frontend/src/components/sections/Tools.tsx`
- [ ] T045 [US7] Implement Tools section component with feature grid in `frontend/src/components/sections/Tools.tsx`

**Checkpoint**: Tools section renders with feature descriptions

---

## Phase 12: Supporting Sections (Priority: P3)

**Goal**: Benefits, Success Snapshots, Footer complete the page

**Independent Test**: All sections render without layout breaks

### Implementation for Supporting Sections

- [ ] T046 [P] Create benefits content data (4 items) in `frontend/src/content/seller-landing.ts` (benefitsContent section)
- [ ] T047 [P] Create success snapshots content data (3 scenarios) in `frontend/src/content/seller-landing.ts` (successSnapshotsContent section)
- [ ] T048 [P] Create footer content data (link groups, social links) in `frontend/src/content/seller-landing.ts` (footerContent section)
- [ ] T049 [P] Implement Benefits section with BenefitCard sub-components in `frontend/src/components/sections/Benefits.tsx`
- [ ] T050 [P] Implement SuccessSnapshots section in `frontend/src/components/sections/SuccessSnapshots.tsx`
- [ ] T051 [P] Implement Footer component with link groups and social links in `frontend/src/components/layout/Footer.tsx`

**Checkpoint**: All 13 sections render in correct order

---

## Phase 13: Polish & Cross-Cutting Concerns

**Purpose**: Responsive refinements, accessibility, performance

- [ ] T052 Assemble all sections in BecomeASeller page in correct order (Header → Hero → Categories → DualEarning → Benefits → Fees → HowItWorks → JobAlerts → Tools → SuccessSnapshots → FAQ → FinalCTA → Footer)
- [ ] T053 [P] Verify responsive behavior on mobile (375px), tablet (768px), desktop (1920px)
- [ ] T054 [P] Add keyboard navigation and focus styles for all interactive elements
- [ ] T055 [P] Verify WCAG 2.1 AA color contrast compliance for all text
- [ ] T056 [P] Add smooth scroll behavior for anchor links
- [ ] T057 Optimize images/icons (SVGs inline, lazy loading below fold)
- [ ] T058 Run production build and verify bundle size < 500KB
- [ ] T059 Run quickstart.md validation - verify dev server works per documented commands

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phases 3-12)**: All depend on Foundational phase completion
  - P1 stories can proceed in parallel or sequentially
  - P2 stories can start after P1 or in parallel
  - P3 stories can start after P2 or in parallel
- **Polish (Phase 13)**: Depends on all sections being implemented

### User Story Dependencies

| Story | Priority | Dependencies | Can Run In Parallel With |
|-------|----------|--------------|-------------------------|
| US1 (Hero) | P1 | Phase 2 only | US2, US9 |
| US2 (Categories) | P1 | Phase 2 only | US1, US9 |
| US9 (CTAs) | P1 | Phase 2 only | US1, US2 |
| US3 (DualEarning) | P2 | Phase 2 only | US4, US5, US8 |
| US4 (Fees) | P2 | Phase 2 only | US3, US5, US8 |
| US5 (HowItWorks) | P2 | Phase 2 only | US3, US4, US8 |
| US8 (FAQ) | P2 | Phase 2 + T014 (Accordion) | US3, US4, US5 |
| US6 (JobAlerts) | P3 | Phase 2 only | US7, Phase 12 |
| US7 (Tools) | P3 | Phase 2 only | US6, Phase 12 |
| Phase 12 (Supporting) | P3 | Phase 2 only | US6, US7 |

### Within Each User Story

- Content data (T0XX in seller-landing.ts) before component implementation
- Sub-components before parent section component
- Section complete before integration into page

---

## Parallel Execution Examples

### All P1 Stories in Parallel (After Phase 2)

```text
# Can run simultaneously after Foundational phase:
Task: T017-T020 (US1 - Hero)
Task: T021-T023 (US2 - Categories)
Task: T024-T029 (US9 - Header + FinalCTA)
```

### All P2 Stories in Parallel

```text
# Can run simultaneously:
Task: T030-T031 (US3 - DualEarning)
Task: T032-T034 (US4 - Fees)
Task: T035-T037 (US5 - HowItWorks)
Task: T038-T040 (US8 - FAQ)
```

### All P3 Stories in Parallel

```text
# Can run simultaneously:
Task: T041-T042 (US6 - JobAlerts)
Task: T043-T045 (US7 - Tools)
Task: T046-T051 (Phase 12 - Benefits, Snapshots, Footer)
```

### Foundational UI Components in Parallel

```text
# Can run simultaneously in Phase 2:
Task: T010 (Button)
Task: T011 (Card)
Task: T012 (Icon)
Task: T013 (Section)
```

---

## Implementation Strategy

### MVP First (P1 Stories Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (UI components)
3. Complete Phase 3: User Story 1 (Hero)
4. Complete Phase 4: User Story 2 (Categories)
5. Complete Phase 5: User Story 9 (Header + FinalCTA)
6. **STOP and VALIDATE**: Page has core value proposition + categories + CTAs
7. Deploy/demo if ready - this is a functional MVP!

### Incremental Delivery

1. **MVP**: Setup + Foundational + US1 + US2 + US9 → Core conversion page
2. **+P2**: Add US3, US4, US5, US8 → Full informational content
3. **+P3**: Add US6, US7, Phase 12 → Complete page
4. **Polish**: Phase 13 → Production-ready

### Single Developer Strategy

Execute phases sequentially:
1. Setup (T001-T008)
2. Foundational (T009-T016)
3. P1 stories in order: US1 → US2 → US9
4. P2 stories in order: US3 → US4 → US5 → US8
5. P3 stories in order: US6 → US7 → Phase 12
6. Polish (T052-T059)

---

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story can be demoed independently after completion
- Content is centralized in `seller-landing.ts` for easy copy updates
- No backend/API integration required - all links are static navigation
- Brand color #EA2724 must be used for primary CTAs
- No fake statistics or testimonials per spec FR-017
