CLAUDE.md — სრული ტექსტი (დააკოპირე)
text
# AuraHome — CLAUDE.md
> Single source of truth for Claude Code. Read this entire file before every action.

---

## 1. Project Identity

**Project name:** AuraHome  
**Type:** Premium residential complex — single-page landing website  
**Location:** Giorgi Danelia St., Saburtalo, Tbilisi, Georgia  
**Stack:** React 18 · Vite 5 · TypeScript (strict) · Material UI v6 · GSAP 3 · Swiper 11

**Primary goal:** Migrate index.html → React component architecture.  
The result must be pixel-perfect identical to the original — visually, behaviourally, and content-wise.  
Nothing changes except the underlying technology.

---

## 2. Brand & Creative Brief

### 2.1 Positioning
- Premium, architectural, lifestyle-first development
- Built for ambitious families and professionals who want status, calm, and space
- A place where design, privacy, wellness, and nature meet

**Brand keywords:** Premium · Minimal · Architectural · Warm luxury · Quiet prestige

### 2.2 Visual Direction
- Palette: Warm off-white/stone backgrounds · charcoal text · muted teal accent
- Typography: Cormorant Garamond (display) · DM Sans (body) · Noto Sans Georgian (KA)
- Motion: Slow, smooth, luxury-grade — never flashy
- Corners: Medium-large but controlled — not bubbly
- Borders: Alpha-blended, never solid grey
- Shadows: Tone-matched to warm surfaces

### 2.3 Copy Tone
✅ "Designed for quiet prestige." / "Private living shaped by light, proportion, and calm."  
❌ Never: "Welcome to the future of living" / "Redefine luxury" / "Unlock your dream"

---

## 3. Visual Fidelity Rules (CRITICAL)

### 3.1 Before writing any component — extract first
Before writing a single line of component code, open styles.css and extract the exact values for that component:
- Font size, font weight, line-height, letter-spacing
- Padding, margin, gap (exact px or rem values)
- Animation duration, easing curves, delay
- Border radius, border colour (with alpha), box-shadow
- Colour tokens (CSS variable names)

Write these values as comments at the top of the component file. Do not proceed until extracted.

### 3.2 Never invent values
If a value is not in styles.css or index.html, do not guess.
Leave a // TODO: verify comment with the suspected value.

### 3.3 After building each section — self-audit
After completing each section component, output this table:

| Property | Original (styles.css) | Used in component | Match? |
|---|---|---|---|
| Hero font-size | clamp(3.5rem, 7vw, 7rem) | clamp(3.5rem, 7vw, 7rem) | ✅ |
| Hero padding-top | 180px | 200px | ❌ fix before next section |

Fix all ❌ before moving to the next section. Never carry forward mismatches.

### 3.4 CSS custom properties — copy verbatim
All CSS custom properties from styles.css must be copied verbatim into src/styles/globals.css.
Do not rename, consolidate, or rewrite them. Keep exact variable names.

### 3.5 Animation values — copy verbatim
GSAP animation values (duration, ease, stagger, y offset) must match main.js exactly.
Do not use "similar" easing — use the exact string (e.g. "power3.out", "expo.inOut").

### 3.6 MUI theme — supplement, never override original values
When MUI component defaults conflict with original CSS values,
override the MUI default to match the original — never the other way around.

---

## 4. Site Architecture

Single-page, anchor navigation. No client-side routing.

| # | Section ID | Component |
|---|---|---|
| 1 | #hero | Hero |
| 2 | #concept | Concept |
| 3 | #architecture | Architecture |
| 4 | #park | Park |
| 5 | #amenities | Amenities |
| 6 | #residences | Residences |
| 7 | #interiors | Interiors |
| 8 | #location | Location |
| 9 | #metrics | Metrics |
| 10 | #gallery | Gallery |
| 11 | #inquiry | Inquiry |

---

## 5. Interactions to Preserve

| Feature | React Implementation |
|---|---|
| Mouse glow cursor | GlowCursor component — useEffect mousemove + cleanup |
| Scroll reveal | useScrollReveal(ref, {delay}) — GSAP ScrollTrigger |
| Sticky header | IntersectionObserver on hero sentinel in Header useEffect |
| Language switcher EN/KA/RU | LanguageContext + t(key) replaces all data-i18n |
| Amenities tabs | useState<AmenityTab> in Amenities |
| Residence tabs | useState<ResidenceType> in Residences |
| Interior style tabs | useState<InteriorStyle> in Interiors |
| Park floor-card flip | CSS rotateY in CSS Module + useState<number|null> |
| Swiper gallery | swiper/react — same config as main.js |
| Count-up metrics | useCountUp hook — IntersectionObserver trigger |
| Book a Viewing modal | ModalContext + MUI Dialog |
| Floating CTA | FloatingCta — useState<boolean> + IntersectionObserver |
| Form validation | Controlled inputs + useState — no external library |
| Mobile nav | useState<boolean> in Header |

All motion must respect prefers-reduced-motion.

---

## 6. Tech Stack Rules

### MUI
- Full theme in src/theme.ts
- Use MUI for: Box, Container, Grid2, Stack, Typography, Button, TextField, Select, MenuItem, Tabs, Tab, Dialog, Accordion
- Complex CSS animations → CSS Modules, not sx
- Layout & spacing → sx with theme tokens
- Never mix inline style={{}} with sx
- Never hardcode colour hex in components

### TypeScript
- strict: true — no exceptions
- No any — use unknown + narrowing
- All i18n keys typed as TranslationKey
- All useRef typed: useRef<HTMLDivElement>(null)
- Every component has interface Props {}

### GSAP
- Always inside useEffect
- Always return cleanup: return () => ScrollTrigger.kill()
- Never document.querySelector outside useEffect

### Images
- All assets in public/assets/ — reference as /assets/ext/file.jpg
- Image path constants (UPPER_SNAKE_CASE) at top of each component
- Never import images via JS import

---

## 7. Folder Structure
aurahome/ (Vite project folder — rename separately if needed)
├── public/assets/
│ ├── ext/
│ ├── apt/
│ ├── interior/beige/ color/ minimalism/ classical/
│ └── lobby/
└── src/
├── main.tsx
├── App.tsx
├── theme.ts
├── types/
│ ├── i18n.types.ts
│ ├── residence.types.ts
│ ├── interior.types.ts
│ ├── amenity.types.ts
│ └── park.types.ts
├── context/
│ ├── LanguageContext.tsx
│ └── ModalContext.tsx
├── hooks/
│ ├── useTranslation.ts
│ ├── useScrollReveal.ts
│ └── useCountUp.ts
├── i18n/
│ ├── en.ts
│ ├── ka.ts
│ └── ru.ts
├── components/
│ ├── layout/
│ │ ├── Header/Header.tsx + Header.types.ts + MobileNav.tsx
│ │ ├── Footer/Footer.tsx
│ │ └── GlowCursor/GlowCursor.tsx
│ ├── sections/
│ │ ├── Hero/Hero.tsx
│ │ ├── Concept/Concept.tsx
│ │ ├── Architecture/Architecture.tsx + ArchCard.tsx
│ │ ├── Park/Park.tsx + FloorStack.tsx + ParkAccordion.tsx
│ │ ├── Amenities/Amenities.tsx + AmenityPanel.tsx
│ │ ├── Residences/Residences.tsx + ResidencePanel.tsx
│ │ ├── Interiors/Interiors.tsx + StylePanel.tsx
│ │ ├── Location/Location.tsx
│ │ ├── Metrics/Metrics.tsx + MetricCard.tsx
│ │ ├── Gallery/Gallery.tsx
│ │ └── Inquiry/Inquiry.tsx
│ └── ui/
│ ├── Modal/Modal.tsx + ModalForm.tsx
│ ├── FloatingCta/FloatingCta.tsx
│ ├── LangSwitch/LangSwitch.tsx
│ ├── SectionLabel/SectionLabel.tsx
│ └── InquiryForm/InquiryForm.tsx
└── styles/globals.css

text

---

## 8. State Architecture
App
└── ThemeProvider (MUI)
└── LanguageProvider → language, setLanguage, t(key)
└── ModalProvider → isOpen, openModal, closeModal
├── GlowCursor
├── Header (t, openModal, setLanguage — local: mobileNavOpen)
├── main
│ ├── Hero (t, openModal)
│ ├── Park (t — local: activeCardIndex)
│ ├── Amenities (t — local: activeTab)
│ ├── Residences(t — local: activeTab)
│ ├── Interiors (t — local: activeStyle)
│ ├── Metrics (t — local: useCountUp per card)
│ └── Inquiry (t — local: formState, errors, submitted)
├── Footer
├── Modal (isOpen, closeModal, t)
└── FloatingCta (openModal, t — local: visible)

text

---

## 9. TypeScript Types

```typescript
// i18n.types.ts
export type Language = 'en' | 'ka' | 'ru';
export type TranslationKey = keyof typeof import('../i18n/en').en;
export type Translations = Record<TranslationKey, string>;

// residence.types.ts
export type ResidenceType = '1bed' | '2bed' | '3bed' | 'penthouse';
export interface ResidenceSpec { value: number | string; unit: string; }
export interface ResidenceData {
  id: ResidenceType;
  labelKey: TranslationKey;
  image: string; imageAlt: string;
  badge: TranslationKey;
  specs: ResidenceSpec[];
  descKey: TranslationKey;
}

// interior.types.ts
export type InteriorStyle = 'beige' | 'color' | 'minimalism' | 'classical';
export interface InteriorImage { src: string; alt: string; }
export interface InteriorData {
  id: InteriorStyle;
  labelKey: TranslationKey; titleKey: TranslationKey; textKey: TranslationKey;
  images: [InteriorImage, InteriorImage, InteriorImage];
}

// amenity.types.ts
export type AmenityTab = 'wellness' | 'sport' | 'family' | 'outdoor';
export interface AmenityData {
  id: AmenityTab;
  labelKey: TranslationKey; titleKey: TranslationKey; textKey: TranslationKey;
  items: TranslationKey[];
  image: string; imageAlt: string;
}

// park.types.ts
export type ParkZoneId = 'wellness' | 'sport' | 'family' | 'nature' | 'arrival';
export interface ParkZone {
  id: ParkZoneId; index: number;
  keyLabelKey: TranslationKey; nameKey: TranslationKey;
  tagKey: TranslationKey; descKey: TranslationKey;
  features: TranslationKey[];
}
```

---

## 10. Component Convention

```tsx
 1. React + external imports
2. MUI imports
 3. Internal imports (hooks, context, types)
4. Asset constants: const IMG = '/assets/...'
5. Static data arrays (typed)
 6. interface Props {}
7. export const Component: React.FC<Props> = () => {
    hooks → state → effects → handlers → return JSX }
8. export default Component
```

---

## 11. Naming Conventions

| Item | Convention |
|---|---|
| Components | PascalCase.tsx |
| Hooks | useCamelCase.ts |
| Types/Interfaces | PascalCase |
| CSS Module classes | camelCase |
| Asset path constants | UPPER_SNAKE_CASE |
| Context files | PascalCaseContext.tsx |

---

## 12. Hard Rules — Never

- ❌ any type — use unknown + narrowing
- ❌ Hardcoded hex colours — use CSS variables or theme tokens
- ❌ Hardcoded English strings in JSX — all text via t(key)
- ❌ document.querySelector outside useEffect
- ❌ useEffect without dependency array
- ❌ Prop drilling more than 2 levels
- ❌ Business logic inside JSX return
- ❌ localStorage / sessionStorage
- ❌ Inventing CSS values — extract from styles.css or ask
- ❌ Carrying forward a visual mismatch to the next section
- ❌ Gradient buttons · Icons in coloured circles · Coloured left-border cards

---

## 13. Final Migration Checklist

npm run build — zero TypeScript errors required.

- [ ] 1440px — pixel-perfect vs original index.html
- [ ] 375px — mobile nav, accordion, swiper all functional
- [ ] EN → KA → RU — all text updates instantly
- [ ] "Book a Viewing" opens modal from header, hero, floating CTA
- [ ] Gallery Swiper — arrows and pagination work
- [ ] Metrics — count up when scrolled into view
- [ ] Park cards — flip on click/tap
- [ ] Scroll reveal — fires on scroll, not on load
- [ ] Mouse glow cursor — follows mouse, desktop only
- [ ] Inquiry form — validates, shows success state
- [ ] Header — solid after hero scrolls out
- [ ] Floating CTA — appears after hero scrolls out
- [ ] prefers-reduced-motion — all animations disabled