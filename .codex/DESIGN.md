---
name: Atelier Monolith
colors:
  surface: '#fbf8ff'
  surface-dim: '#dad9e3'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f4f2fd'
  surface-container: '#eeedf7'
  surface-container-high: '#e8e7f1'
  surface-container-highest: '#e3e1ec'
  on-surface: '#1a1b22'
  on-surface-variant: '#45474a'
  inverse-surface: '#2f3038'
  inverse-on-surface: '#f1effa'
  outline: '#76777b'
  outline-variant: '#c6c6ca'
  surface-tint: '#5e5e61'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1b1c1e'
  on-primary-container: '#848386'
  inverse-primary: '#c7c6c9'
  secondary: '#5d5e65'
  on-secondary: '#ffffff'
  secondary-container: '#dfdfe7'
  on-secondary-container: '#616269'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#00174b'
  on-tertiary-container: '#497cff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e3e2e5'
  primary-fixed-dim: '#c7c6c9'
  on-primary-fixed: '#1b1c1e'
  on-primary-fixed-variant: '#464749'
  secondary-fixed: '#e2e2ea'
  secondary-fixed-dim: '#c6c6ce'
  on-secondary-fixed: '#1a1b21'
  on-secondary-fixed-variant: '#45464d'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#b4c5ff'
  on-tertiary-fixed: '#00174b'
  on-tertiary-fixed-variant: '#003ea8'
  background: '#fbf8ff'
  on-background: '#1a1b22'
  surface-variant: '#e3e1ec'
typography:
  display-xl:
    fontFamily: Hanken Grotesk
    fontSize: 72px
    fontWeight: '600'
    lineHeight: 76px
    letterSpacing: -0.04em
  display-xl-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 44px
    fontWeight: '600'
    lineHeight: 48px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 44px
    fontWeight: '600'
    lineHeight: 50px
    letterSpacing: -0.03em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 38px
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 28px
    fontWeight: '500'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: -0.01em
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 15px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Hanken Grotesk
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 0em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: -0.01em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter-xs: 0.25rem
  gutter-sm: 0.5rem
  gutter-md: 1rem
  gutter-lg: 1.5rem
  gutter-xl: 2.5rem
  margin-screen: clamp(1.25rem, 5vw, 4rem)
  container-max: 1280px
  section-gap: clamp(4rem, 8vw, 8rem)
---

## Brand & Style

This design system embodies the precision, restraint, and deliberate hierarchy of modern Swiss graphic design fused with contemporary European digital craft. Designed specifically for elite hybrid engineers and designers, it balances functional rigor with tactile, ultra-refined digital artifacts.

### Aesthetic Tone & Identity
- **Swiss Precision & Editorial Restraint:** Uncompromising typographic scale, asymmetric macro-grids, generous negative space, and disciplined layout rhythm. Content is treated as curated exhibition material.
- **Modern Monochromatic Depth:** A monochromatic base rooted in warm zinc and alabaster neutrals rather than harsh sterile blacks or pure blinding whites. Accent highlights emerge through meticulous micro-interactions, subtle glass reflections, and razor-thin borders.
- **Tactile Digital Craft:** High-end glassmorphism used sparingly—floating metadata chips, language switches, status indicators, and callout plaques featuring crisp 1px borders with inner specular highlights and heavy backdrop blur.
- **Target Audience:** Design-forward tech executives, discerning founders, venture partners, and product leaders seeking rare hybrid design engineering talent.

## Colors

The color palette centers on calibrated monochrome values with warm zinc undertones to avoid eye fatigue while maintaining deep editorial contrast.

### Light Mode Architecture
- **Canvas Base (`#F9F9FB`):** Soft, luminous warm alabaster canvas that anchors floating surfaces without glare.
- **Card Surface (`#FFFFFF`):** Pure pristine white for hero stages, project showcase frames, and interactive cards.
- **Text Primary (`#090A0C`):** High-density pitch black for uncompromising display typographic contrast.
- **Text Muted / Sub-headline (`#52535A` & `#71717A`):** Neutral zinc tones calibrated for effortless readability in secondary roles, metadata, and body copy.
- **Accent Line / Ghost Border (`rgba(0, 0, 0, 0.07)`):** Whisper-thin edge definition that structures components cleanly without heavy outlines.

### Dark Mode Architecture (Theme Switchable)
- **Canvas Base (`#0B0C0E`):** Obsidian void with a hint of warm slate.
- **Card Surface (`#141519`):** Elevated container tone with subtle inner top light catch.
- **Text Primary (`#F4F4F6`):** Off-white crisp text rendering.
- **Text Muted (`#91929C`):** Mid-tone slate for supporting copy.
- **Accent Line (`rgba(255, 255, 255, 0.08)`): Luminous hairline stroke.
- **Highlight Accent (`#2563EB`):** Precision cobalt used exclusively for live status pings, focused tabs, or code highlight tokens.

## Typography

The typographic stance balances editorial confidence with engineering credibility:

- **Hanken Grotesk** commands the display, headline, and narrative body scale. Its neutral Neo-Grotesque geometry, tight kerning tracking at display sizes, and refined glyph terminals reflect modern Swiss design systems without quirky distortions.
- **JetBrains Mono** is reserved exclusively for utility elements: metadata, project specs, client roles, coordinates, year stamps, and the bilingual locale toggle (`EN / ES`). It provides an authentic engineer’s touchpoint amidst high-fashion layout composition.
- **Display Contrasts:** Headline pairings often employ tight font weights where primary power words sit in dark bold weights (`600`) directly next to or above secondary phrases rendered in lighter zinc tones (`400`), driving immediate eye tracking.

## Layout & Spacing

The spatial architecture is driven by an asymmetric 12-column fixed-max grid with generous, deliberate breathing space.

### Grid Rhythm & Container Philosophy
- **Master Outer Shell:** Encapsulated within a bounded max-width frame (`1280px`) centered horizontally with dynamic responsive margins (`margin-screen`).
- **Island Canvas Panels:** Major content areas (such as the main hero module and featured project showcases) sit within rounded container islands framed against a slightly darker warm backdrop canvas, creating an expansive gallery perspective.
- **Reflow & Responsiveness:**
  - **Desktop (≥ 1024px):** 12-column layout. Hero displays split asymmetric compositions: 7 columns for headline, core credentials, and action badges; 5 columns for portrait imagery or high-res interactive 3D/canvas viewports.
  - **Tablet (768px – 1023px):** 8-column layout. Metric counters stack cleanly in a 3-column inline row. Floating cards nest beneath hero headlines.
  - **Mobile (< 768px):** 4-column layout. Margins reduce to `1.25rem`. Island cards span 100% width with minimal inner padding (`1.25rem` to `1.5rem`). Language switch and actions dock into a pinned navigation bar.

## Elevation & Depth

Visual hierarchy does not rely on heavy drop shadows or drop elevation tiers; instead, it is articulated through physical layering, luminous boundary lines, and contextual frosted glass panels.

### Surface Tiers
- **Base Level (Canvas):** Underlying textured or flat surface (`#F9F9FB` light / `#0B0C0E` dark).
- **Surface Level 1 (Stage Panels):** Pristine rounded white/zinc containers floating with a 1px border stroke (`rgba(0, 0, 0, 0.06)` or `rgba(255, 255, 255, 0.08)`) and a soft, spread ambient shadow (`0 20px 40px -15px rgba(0,0,0,0.04)`).
- **Surface Level 2 (Frosted Floating Modules):** Overlaid badges, "Available for Projects" cards, and the floating navigation bar utilize backdrop glassmorphism:
  - Background: `rgba(255, 255, 255, 0.65)` in light mode; `rgba(18, 19, 23, 0.72)` in dark mode.
  - Backdrop Filter: `blur(16px) saturate(180%)`.
  - Border: 1px continuous hairline with an inner highlight (`inset 0 1px 1px 0 rgba(255, 255, 255, 0.6)`).
  - Shadow: Soft ambient drop (`0 12px 32px -4px rgba(0, 0, 0, 0.06)`).
- **Interactive Focus Elevation:** Interactive buttons utilize a subtle spring lift (`translateY(-2px)`) accompanied by a directional bottom ambient shadow bloom (`0 10px 24px -4px rgba(0, 0, 0, 0.18)`).

## Shapes

This design system uses a controlled rounded geometry (Level 2) that softens strict Swiss brutalism into a refined, tactile modern consumer product aesthetic.

### Radius Distribution
- **Hero Master Stage & Showcase Islands:** Generous curvature (`24px` to `32px` / `rounded-2xl` to `rounded-3xl`), framing media and content like a standalone luxury hardware display.
- **Standard Cards, Dialogs & Modals:** `16px` (`rounded-xl`).
- **Interactive Badges, Chips & Language Switcher:** Full pill execution (`9999px` / `rounded-full`) to contrast against rectangular card architecture.
- **Buttons:** Subtle softened pill or `10px` rounded rectangles (`rounded-lg`) depending on functional weight.

## Components

### 1. Primary & Secondary Buttons
- **Primary CTA:** Pitch black fill (`#090A0C`), crisp white text, `14px` weight `500`, `10px` radius, padding `12px 24px`. Subtle downward shadow. On hover: scales to `1.01`, shadow softens, background transitions to deep carbon `#1C1D22`.
- **Secondary / Ghost CTA:** Pure white or transparent background, hairline border (`1px solid rgba(0,0,0,0.12)`), text color matching Primary Neutral. On hover: border darkens, subtle surface fill tint.
- **Icon Accent Button:** Square (`44x44px` or `48x48px`) or circular button with top-right angled arrow (`↗`) for external case studies and contact actions.

### 2. Frosted Glass Floating Module ("Available for Projects")
- Positioned floating over media canvases.
- Built with multi-layer frosted blur (`blur(20px)`), `16px` border radius, padding `20px`.
- Contains a status indicator (pulsing `6px` emerald or sapphire dot), mono-spaced label ("SELECT PROJECT / STATUS"), brief prompt text, and integrated micro arrow-button.

### 3. Navigation Bar & Language Switcher (ES / EN)
- **Top Bar:** Floating horizontal island or clean flush header with wide gutter alignment.
- **Brand Wordmark:** High-contrast Grotesk display text paired with a minimal geometric glyph mark.
- **Bilingual Switcher:** Pill-shaped toggle with segmented background sliding indicator. Monospaced `11px` typography (`ES` / `EN`). Active locale receives bold contrast pill fill; inactive locale remains semi-transparent muted gray.
- **Theme Toggle (Light / Dark):** Micro segmented icon button seamlessly embedded alongside the locale switcher.

### 4. Chips & Capability Tags
- Compact tags with `9999px` pill radius, `6px 14px` padding.
- Hairline border with transparent surface background.
- Typography: `12px` font size with optional leading minimal glyph (e.g., Code, Figma, Architecture).
- Hover state introduces a soft 2% fill wash without shifting layout geometry.

### 5. Metric Stat Counter
- Large numeric typographic display (`headline-lg` or `36px` weight `600`) accompanied by a tight superscript or suffix (e.g., `+`, `yr`).
- Descriptive label underneath set in `label-sm` or `body-sm` zinc neutral.

### 6. Project & Testimonial Cards
- **Project Card:** Edge-to-edge media zone with an integrated caption bar below, separated by micro hairlines. Smooth zoom on internal image asset (`scale(1.03)`) on cursor hover.
- **Quote / Testimonial Box:** Bordered minimalist container featuring an avatar badge, client handle, verified credentials, and comfortable 1.6x line-height body text.