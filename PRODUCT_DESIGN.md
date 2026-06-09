# Product & Design Direction

## 1. Product purpose

This project is a static Svelte slide deck for a short professional demo to support an interview.

The deck should work as a polished backup artifact: quick to open, easy to follow, visually confident, and able to communicate product/design/technical judgment without requiring a live explanation.

The deck is not intended to be a complex presentation platform. It should be a focused, static, markdown-authored showcase.

## 2. Audience and use case

### Primary audience

- Interviewers
- Hiring managers
- Technical reviewers
- Client-facing stakeholders

### Primary use case

The presenter may open the deck during an interview to support a concise explanation of work, process, design decisions, or technical direction.

### Product qualities

The deck should feel:

- professional
- composed
- editorial
- clear
- modern
- client-facing
- implementation-aware

It should avoid feeling:

- gimmicky
- over-animated
- generic SaaS
- overly soft
- visually noisy
- dependent on external services

## 3. Content model

Each slide should be authored as a local markdown-based file.

Recommended source model:

```text
src/content/slides/
├── 001-opening.svx
├── 002-context.svx
├── 003-problem.svx
├── 004-approach.svx
└── 005-close.svx
```

Each slide file represents one slide.

Each slide may contain:

- frontmatter metadata
- markdown content
- image references
- optional embedded Svelte components
- presenter notes if needed

## 4. Markdown slide authoring model

### Recommended parser/compiler

Use **mdsvex-first** for local trusted slide files.

Rationale:

- slides live inside the repository
- content is trusted
- build-time compilation is appropriate
- markdown can become real Svelte components
- slide-specific components can be embedded when useful
- the runtime stays simple

Recommended frontmatter shape:

```yaml
---
title: Future-facing material systems
kicker: Demo deck
layout: hero
accent: yellow
image: /images/fabrics/expo.jpg
order: 1
---
```

Recommended authoring pattern:

```svx
---
title: Clear thesis
layout: split
accent: cyan
---

# Clear thesis

A short, direct slide body written in markdown.

- one idea per slide
- concise supporting points
- visual evidence where useful
```

### Runtime markdown

Runtime markdown parsing with `markdown-it` should only be introduced if the project later needs fetched, database-backed, or editable markdown strings.

For this deck, avoid runtime parsing unless there is a clear need.

## 5. Design principles

### 1. Editorial confidence

The deck should feel like a designed event/product showcase: strong type, structured metadata, intentional spacing, and restrained color.

### 2. Flat by default

Use flat surfaces, hard blocks, strong contrast, and clean rules. Avoid decorative depth.

### 3. One clear idea per slide

Each slide should communicate one primary idea. Supporting content should be visibly subordinate.

### 4. Color as signal

Accent colors should guide attention, not decorate everything.

### 5. Professional restraint

The deck should look polished without looking loud. It should support the speaker rather than compete with them.

## 6. Visual language

Working direction: **Sharp Editorial Product**.

```text
black / white foundation
        +
yellow primary signal
        +
cyan secondary signal
        +
geometric Futura-like type
        +
sharp modular layouts
```

### Core traits

- high contrast
- sharp edges
- large geometric typography
- strong grid alignment
- sparse accent color
- thin divider rules
- flat rectangular panels
- image blocks with minimal treatment
- structured metadata rows

### Avoid

- glassmorphism
- heavy shadows
- rounded SaaS cards
- gradient-heavy backgrounds
- excessive borders
- playful sticker-like elements
- decorative animation

## 7. Colour system

The palette is extrapolated from the reference screenshots: white/black foundation, yellow action accent, cyan secondary identity accent.

### Core tokens

```css
:root {
  --color-black: #050505;
  --color-charcoal: #20221f;
  --color-ink: #111111;
  --color-white: #f5f5f2;
  --color-paper: #eeeeea;

  --color-yellow: #f4d21f;
  --color-yellow-soft: #ffe15c;
  --color-cyan: #00a6c8;
  --color-cyan-soft: #4fc3d7;

  --color-muted: #8d8d86;
  --color-rule: rgba(245, 245, 242, 0.28);
}
```

### Usage rules

Yellow:

- primary emphasis
- current state
- call-to-action
- key marker
- progress indicator
- icon signal

Cyan:

- secondary accent
- technical annotation
- supporting metadata
- links
- small identity marks

Black/charcoal:

- title slides
- high-impact sections
- metadata panels
- contrast blocks

White/paper:

- reading-heavy slides
- image-led slides
- calm explanatory sections

### Accent discipline

Do not use yellow and cyan at equal strength on the same slide unless the slide is explicitly comparing two categories.

Prefer one dominant accent per slide.

## 8. Typography

The type direction is Futura-based: geometric, clean, confident, uppercase-friendly.

### Preferred stack

```css
font-family:
  "Futura PT",
  "Futura",
  "Avenir Next",
  "Century Gothic",
  system-ui,
  sans-serif;
```

If a licensed Futura is unavailable, choose a geometric alternative and self-host it if possible.

Potential alternatives:

- Avenir Next
- Jost
- Montserrat
- League Spartan
- Space Grotesk

### Typographic behavior

Headlines:

- large
- bold
- geometric
- tight but readable line-height
- often title case or uppercase

Metadata:

- uppercase
- tracked letter spacing
- compact
- aligned to grid

Body:

- concise
- medium weight
- generous line-height
- not overly small

### Suggested scale

```css
--font-size-kicker: 0.875rem;
--font-size-body: 1.25rem;
--font-size-lead: 1.75rem;
--font-size-title: clamp(3rem, 8vw, 7rem);
--font-size-section: clamp(2.5rem, 6vw, 5rem);
--font-size-meta: 0.875rem;
```

## 9. Layout system

Slides should use a consistent widescreen composition.

Recommended base:

```text
16:9 viewport
        ↓
12-column grid
        ↓
large margins
        ↓
strong content zones
```

### Layout rules

- align content to a visible grid
- use generous margins
- keep slide density low
- prefer asymmetry over centered default layouts
- use horizontal rules for structure
- use image blocks as architectural elements
- avoid enclosing every item in a card

### Edge treatment

Use sharp or nearly sharp edges.

```text
Panels        0px radius by default
Buttons       0–4px radius
Images        0–2px radius
Controls      2–4px radius if needed
```

### Depth

No shadows by default.

If depth is required for UI controls, use one subtle shadow only outside the main slide content.

## 10. Slide types

### Hero slide

Purpose: open a section or the deck.

Traits:

- black background
- huge white title
- small cyan or yellow identity mark
- optional metadata row
- thin divider rule

### Split slide

Purpose: pair argument with image or evidence.

Traits:

- two strong zones
- image block on one side
- headline/body on the other
- accent bar or marker

### Information slide

Purpose: show date, context, constraints, or project facts.

Traits:

- dark panel or structured row layout
- small icons if useful
- yellow signal for important fields
- clean hierarchy

### Process slide

Purpose: explain method or sequence.

Traits:

- numbered steps
- horizontal rule structure
- minimal borders
- large labels

### Evidence slide

Purpose: show screenshot, image, diagram, or result.

Traits:

- large media block
- short caption
- restrained annotation
- one key takeaway

### Closing slide

Purpose: leave a sharp final impression.

Traits:

- high contrast
- short statement
- contact or next-step metadata
- minimal decoration

## 11. Component language

### Buttons / calls to action

Use sparingly. A presentation deck should not look like an app dashboard.

Preferred style:

- yellow fill
- black text
- uppercase or strong label
- sharp rectangle
- arrow icon if useful

### Panels

Panels should be flat blocks, not soft cards.

Use panels for:

- metadata
- quotes
- key constraints
- contrast sections

Avoid nesting panels inside panels.

### Rules and dividers

Thin rules are a core part of the visual language.

Use them to:

- separate metadata rows
- anchor section layouts
- create editorial structure

### Icons

Icons should be minimal line icons.

Use yellow for primary icon emphasis. Keep icon count low.

### Images

Images should be large, rectangular, and treated as content, not decoration.

Rules:

- minimal rounding
- no heavy shadow
- strong crop
- align to grid
- captions should be short

## 12. Motion and interaction

Motion should be restrained and functional.

Recommended:

- quick fade
- slight vertical reveal
- simple slide change
- progress indicator
- keyboard navigation

Avoid:

- bouncing
- excessive parallax
- complex timeline animation
- decorative motion that slows the interview

Motion should make the deck easier to follow, not more impressive for its own sake.

## 13. Accessibility

Minimum expectations:

- strong contrast
- keyboard navigation
- semantic headings
- readable font sizes
- alt text for meaningful images
- reduced-motion support
- no information conveyed by color alone

Accent colors should always be supported by text, layout, or iconography.

## 14. Implementation notes

### Recommended stack shape

```text
SvelteKit static site
        ↓
mdsvex slide files
        ↓
slide registry / route loader
        ↓
shared slide shell
        ↓
layout-specific components
```

### Suggested project structure

```text
src/
├── content/
│   └── slides/
│       ├── 001-opening.svx
│       ├── 002-context.svx
│       └── 003-approach.svx
├── lib/
│   ├── components/
│   │   └── slides/
│   │       ├── SlideShell.svelte
│   │       ├── HeroSlide.svelte
│   │       ├── SplitSlide.svelte
│   │       └── EvidenceSlide.svelte
│   └── styles/
│       ├── tokens.css
│       └── slides.css
└── routes/
    └── +page.svelte
```

### Styling rule

If runtime-rendered markdown with `{@html}` is ever introduced, remember that scoped Svelte styles will not automatically reach rendered HTML.

Use global markdown selectors in that case:

```css
.markdown :global(h1) {}
.markdown :global(p) {}
.markdown :global(img) {}
```

For the current mdsvex-first approach, prefer compiled components and shared slide classes.

## 15. Open decisions

These can be resolved during implementation:

- final font source and licensing
- exact slide route model
- whether slides are sequential routes or one deck route
- whether presenter notes are needed
- whether image assets live in `static/images` or imported source paths
- whether to support print/PDF export

## 16. Definition of done

The first implementation pass should be considered successful when:

- slides can be authored as local markdown/mdsvex files
- a small deck can be navigated with keyboard controls
- the visual system matches the Sharp Editorial Product direction
- typography, color, and layout tokens are centralized
- images render cleanly in slide layouts
- the deck can be statically built and deployed
