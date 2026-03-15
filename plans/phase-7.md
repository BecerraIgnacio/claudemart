# Phase 7 — UX Improvements

## Objective

Polish the application with responsive design, accessibility, animations, and visual refinements.

## Scope

- Responsive design audit and fixes
- Keyboard navigation
- Accessibility (ARIA labels, focus management, contrast)
- Loading states and transitions
- Empty states with helpful messaging
- URL-based filter state (shareable URLs)
- Dark mode (optional)

## Out of Scope

- New features
- Backend changes
- Data model changes

## Dependencies

- Phase 6 completed (all core features working)

## Required Inputs

- All `src/` files from previous phases
- User feedback (if any)

## Deliverables

- Updated components with accessibility improvements
- Responsive design fixes
- Loading/transition states
- URL query params for filters
- Updated styles

## Completion Criteria

- [ ] All pages responsive on mobile, tablet, desktop
- [ ] Keyboard navigation works throughout
- [ ] ARIA labels on interactive elements
- [ ] Color contrast meets WCAG AA
- [ ] No layout shifts or visual glitches
- [ ] Filter state reflected in URL

## Risks

- Scope creep — limit to polish only, no new features
- Accessibility testing may reveal structural issues

## Open Decisions

- Dark mode: yes/no
- Animation library: CSS transitions vs Framer Motion
- Whether to add page transitions

## Checklist

- [ ] Audit responsive breakpoints
- [ ] Fix mobile layout issues
- [ ] Add ARIA labels to all interactive elements
- [ ] Test keyboard navigation flow
- [ ] Check color contrast
- [ ] Add loading states
- [ ] Implement URL-based filter state
- [ ] Add empty state messaging
- [ ] Test across browsers
- [ ] Performance audit (Lighthouse)

## Context Needed

- `claude.md`
- `src/components/*`
- `src/app/*`

## Allowed Files

- `src/**/*`
- `tailwind.config.*`

## Protected Files

- `parser/*`
- `catalog.json`
- `docs/*`
- `plans/*`
- `reference/*`

## Execution Prompt

See `prompts/phase-7.txt`
