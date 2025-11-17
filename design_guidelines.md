# Design Guidelines: Equilibrium - Academic Presentation

## Design Approach

**Reference-Based with Cinematic Influence**
Drawing inspiration from presentation platforms like Pitch, Gamma, and portfolio sites like Awwwards, combined with the dystopian aesthetic of Equilibrium (grey/blue palette, sharp contrasts, minimalist brutalism). The design should feel sophisticated and academic while maintaining visual engagement for classroom presentation.

## Core Design Principles

1. **Cinematic Storytelling**: Each section unfolds like a film sequence
2. **Academic Professionalism**: Clean, authoritative typography and layout
3. **Interactive Engagement**: Sections reveal content progressively to maintain audience attention
4. **Visual Hierarchy**: Clear distinction between institutional info, analysis, and conclusions

## Typography System

**Primary Font**: Inter or DM Sans (Google Fonts) - clean, modern, professional
- Hero/Section Titles: text-4xl to text-6xl, font-bold
- Subsection Headings: text-2xl to text-3xl, font-semibold  
- Body Text: text-base to text-lg, leading-relaxed for readability
- Institutional Info: text-sm, uppercase tracking-wide
- Quotes: text-xl to text-2xl, italic, font-light

**Secondary Font**: JetBrains Mono for institutional/technical details (rank numbers, codes)

## Layout System

**Spacing Units**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24
- Component spacing: gap-8 md:gap-12
- Content max-width: max-w-6xl for text sections, max-w-7xl for full layouts

**Grid Strategy**:
- Hero: Single column, centered
- Team Members: grid-cols-2 md:grid-cols-3 lg:grid-cols-5
- Comparison Section: grid-cols-1 lg:grid-cols-2 (side-by-side)
- Analysis Parts: grid-cols-1 md:grid-cols-3 for navigation cards

## Component Library

### 1. Hero Section
- Full viewport height (min-h-screen) with centered content
- Title: "EQUILIBRIUM | Emoção e Repressão"
- Subtitle: Academic course info with divider lines
- Institutional details in small caps: "2ª CIA | TURMA BRAVO | CFSD 2025 | 9º BEIC"
- Instructor credit: "Major PM Antonio Cosme - Relações Interpessoais"
- Subtle gradient background (dark to slightly lighter)
- Scroll indicator at bottom

### 2. Team Section
- Card-based layout for 5 members
- Each card: Military rank badge visual, name, student number
- Hover state: subtle lift effect (translate-y-1)
- Background: semi-transparent cards with border

### 3. Film Concept Cards
- Three expandable cards: "Libria", "Prozium", "Repressão Emocional"
- Collapsed state: Icon + title
- Expanded state: Title + description paragraph
- Stacked initially, grid on desktop
- Click/tap to expand with smooth height transition

### 4. Side-by-Side Comparison
- Two-column layout (lg:grid-cols-2)
- Left: "Sociedade de Libria" with film references
- Right: "Cultura Policial Militar" with real-world parallels
- Visual connecting line or arrow between columns
- Bullet points with custom markers

### 5. Analysis Navigation
- Three large clickable section cards:
  - "A Repressão" 
  - "As Incoerências do Sistema"
  - "O Ciclo da Pressão Emocional"
- Active section highlighted with border/glow
- Content displays below based on selection

### 6. Quote Highlights
- Pullquote treatment for key phrases
- Large quotation marks as decorative element
- Example: "na hora do vamos ver ele se treme"
- Bordered box with subtle background
- Attribution to original text

### 7. Conclusion Section
- Centered layout with max-w-4xl
- Key takeaway in larger text
- Summary bullets
- Final statement about emotional balance
- Professional closing

## Visual Design

**Color Palette** (Applied Later):
Structure design around neutral hierarchy without specifying colors:
- Background levels: Primary, secondary, tertiary depths
- Text hierarchy: Primary, secondary, muted levels
- Accent elements: For CTAs, highlights, borders
- State indicators: Active, hover, disabled variations

**Borders & Dividers**:
- Section dividers: border-t border-opacity-20
- Card borders: border border-opacity-30, rounded-lg
- Subtle separation between content blocks

## Icons

**Library**: Heroicons (via CDN)
- Film reel icon for movie references
- User group icon for team section
- Shield icon for military/police context
- Lightbulb for insights
- Quote icon for highlighted text

## Images

**Hero Background**: 
Abstract geometric pattern or subtle grid texture suggesting dystopian aesthetic (find royalty-free geometric/tech pattern). Low opacity overlay to maintain text readability.

**Section Backgrounds**:
No additional images needed - focus on typography and layout clarity for academic presentation.

## Interactions

**Minimal Animation Strategy**:
- Fade-in on scroll for sections (opacity transition)
- Expandable cards: smooth height/max-height transition
- Tab switching: crossfade between content (200ms)
- Hover states: subtle lift (2-4px translate) on interactive elements
- NO distracting background animations or parallax

**Progressive Disclosure**:
- Hero → Team → Film Concepts → Comparison → Analysis → Conclusion
- Each section revealed as user scrolls
- Analysis sections load on demand based on selection

## Accessibility

- High contrast text ratios
- Focus indicators on all interactive elements
- Semantic HTML structure (header, main, section, article)
- ARIA labels for expandable sections
- Keyboard navigation for tabs/cards

## Responsive Behavior

- Mobile (< 768px): Single column, stacked sections, larger touch targets
- Tablet (768-1024px): Two-column grids where appropriate
- Desktop (> 1024px): Full multi-column layouts, side-by-side comparison

This design creates a professional, engaging presentation tool that respects the academic context while delivering visual impact suitable for classroom presentation.