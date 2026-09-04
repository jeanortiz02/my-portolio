# Design QA

**Artifacts**

- Source visual truth: `.codex/reference/screen.png`
- Browser-rendered implementation: `.codex/qa/implementation-desktop-light-full.png`
- Dark-mode implementation: `.codex/qa/implementation-desktop-dark-full.png`
- Dark skills detail: `.codex/qa/implementation-desktop-dark-skills.png`
- Mobile top viewport: `.codex/qa/implementation-mobile-light-top.png`
- Mobile skills viewport: `.codex/qa/implementation-mobile-light-skills.png`
- Mobile menu implementation: `.codex/qa/implementation-mobile-light-menu.png`
- Full-view comparison: `.codex/qa/comparison-final.png`
- Focused-region comparison: `.codex/qa/comparison-focused.png`

**Capture normalization**

- Source pixels: 598 × 1600.
- Implementation pixels: 1280 × 3619.
- Desktop CSS viewport: 1280 × 800; full-page capture at deviceScaleFactor 1.
- Mobile CSS viewport: 390 × 844; full-page capture at deviceScaleFactor 1.
- The supplied source is a reduced desktop capture. For comparison, the 1280px implementation was displayed at 598px wide, producing an approximately 598 × 1690 view. This preserves aspect ratio and aligns the inferred source desktop width without stretching either artifact.
- State: Spanish, light theme, navigation menu closed for the primary comparison. English/dark and Spanish/mobile-menu-open states were captured separately.

**Findings**

- No actionable P0, P1, or P2 differences remain.
- Fonts and typography: Hanken Grotesk and JetBrains Mono reproduce the editorial/technical hierarchy defined in `DESIGN.md`. Supporting text formerly rendered at 8–10px now uses an 11–14px scale according to function; the increase is an intentional readability correction requested after the first handoff.
- Spacing and layout rhythm: hero, three-card project grid, skills island, two-column experience area, and footer retain the source composition. The page is taller after width normalization because larger body text and separated skill chips need additional wrapping; this is an intentional UX improvement, not accidental spacing drift.
- Colors and visual tokens: warm white surfaces, alabaster canvas, atmospheric blue/teal accents, hairline borders, glass layers, and the dark zinc palette match the supplied visual direction. Contrast remains legible in both themes.
- Image quality and asset fidelity: the supplied professional portrait is now used directly at its native 1122 x 1402 resolution. Its 4:5 ratio matches the portrait card, so the face and upper-body composition remain intact on desktop and mobile without stretching.
- Copy and content: project URLs, professional experience, education, skills, location, and profile content come from `information.md`. The hero now uses the user-provided summary with three emphasized phrases in both languages. Entity Framework Core remains in Backend & APIs, and the complementary-training card includes the 12 supplied topics as individually separated chips. Contact details remain hidden behind icon-only accessible links, including LinkedIn.
- Responsive behavior: no horizontal overflow at 1280px or 390px. The desktop navigation becomes a compact mobile menu, while project, skills, and experience grids reflow to one column. A dedicated 390 × 844 skills capture confirms that every chip remains readable without clipping.
- Accessibility and interaction: focus-visible styles, semantic headings, a skip link, accessible labels, reduced-motion support, and sufficiently sized mobile controls are present.

**Comparison history**

1. Initial comparison — blocked by P2 differences:
   - Major panels were approximately 6% wider than the source because section padding sat outside the max-width wrapper.
   - The skills island was too compressed and placed its description in a desktop side column instead of beneath the title.
   - Project headings used shortened names instead of the names in `information.md`.
   - Fixes: aligned primary content to a 68rem stage, restored the stacked skills heading, increased skill-card breathing room, used exact project names with separate display wordmarks, and tuned vertical spacing.
2. Second comparison — blocked by one P2 density mismatch:
   - Skills cards were slightly too tall, pushing the lower page beyond the source rhythm.
   - Fix: reduced the skills minimum card height from 11.75rem to 10.5rem and recaptured the page.
3. Final comparison — passed:
   - Full-page and focused hero/skills/contact comparisons show matching hierarchy, proportions, rhythm, and visual language.
   - The icon-only contact treatment is an intentional product requirement, not design drift.
4. Readability revision — passed:
   - User feedback identified the secondary typography and unseparated skill list as too small and difficult to scan.
   - Fixes: raised microcopy, body, metadata, and button sizes; converted every skill into a bordered chip with independent spacing; strengthened light/dark contrast; and localized the remaining skill terms in English.
   - Post-fix evidence: desktop light, desktop dark skills, and 390px mobile skills captures show complete labels, clear grouping, and no horizontal overflow.
5. Portrait, CV, and training revision — passed:
   - Replaced the generic portrait treatment with the supplied professional photograph.
   - Added a bilingual CV control, later simplified to a configurable external link in revision 6.
   - Removed the requested footer sentence, updated Backend & APIs, and replaced the three deprecated training labels with the supplied course set.
6. Configurable CV link and hero-copy revision — passed:
   - Removed the PDF generator and all generated CV artifacts at the user's request.
   - Kept the bilingual CV control as a disabled button while `portfolioLinks.cv` is empty; adding a URL turns it into an external link without further component changes.
   - Replaced the hero description in Spanish and English, preserving the requested emphasis on the primary stack, .NET stack, and IT experience.
   - Side-by-side review against the source confirms the longer copy preserves the hero hierarchy and CTA spacing; the mobile view wraps cleanly without clipping.
   - Browser checks show no clipping, overflow, missing image, or console errors.
7. Contact, defaults, and warning cleanup — passed:
   - Updated the email target to `hello@jeancarlosortiz.com`, removed the phone icon/link, and removed the hero contact button while preserving the header navigation to the contact section.
   - English and dark mode now initialize by default without a first-paint theme flash; saved user preferences still take precedence.
   - Both education-period labels now use the same neutral color in light and dark themes.
   - Replaced the Tailwind arbitrary values flagged by the editor with `max-w-272`, `tracking-tighter`, and `aspect-4/5` across the affected components.
   - Desktop dark, desktop light, and mobile captures show stable spacing and no overflow after the control removals.

**Primary interactions tested**

- A fresh session starts in English and dark mode; switching to Spanish and light mode updates and persists both preferences.
- Mobile navigation opens, reports its expanded state, and exposes all five anchors.
- Four icon-only contact targets are present: `hello@jeancarlosortiz.com`, WhatsApp, GitHub, and LinkedIn. No phone link remains.
- The hero contact button is absent while the header and mobile navigation retain access to the contact section.
- Both education-period labels resolve to the same computed color.
- The CV control is present in Spanish and English and remains safely disabled until a URL is configured in `src/config/links.ts`.
- The hero description renders all three requested emphasized phrases.
- The supplied portrait loads at its native dimensions with localized alternative text.
- Browser console errors checked: none.

**Implementation checklist**

- [x] Match the selected visual hierarchy and responsive layout.
- [x] Use Tailwind CSS and reusable React components.
- [x] Implement Spanish and English content.
- [x] Implement persistent light and dark themes.
- [x] Keep contact information visually hidden behind icons and include LinkedIn.
- [x] Improve typography scale and render skills as clearly separated chips.
- [x] Add the supplied professional portrait and a configurable CV link control.
- [x] Update Backend & APIs and complementary training from the latest user-provided content.
- [x] Use English and dark mode as the first-visit defaults while preserving saved preferences.
- [x] Remove the phone and hero contact controls, update the email target, and normalize education metadata color.
- [x] Replace the editor-flagged Tailwind arbitrary classes with canonical utilities.
- [x] Verify lint, production build, browser behavior, responsive overflow, and console output.

final result: passed
