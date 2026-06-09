# Repository Instructions

This repository is the artifact-changing Worktable for a short Svelte interview demo deck.

## Purpose

Build a polished, static Svelte presentation that can be opened during an interview for a Junior Innovation: Coordination and Research role connected to Future Fabrics Expo.

The deck should show that messy sustainability, materials, event, and research information can be turned into clear, structured, evidence-aware communication.

## Product direction

Use `PRODUCT_DESIGN.md` as the source of truth for product and design direction.

Default shape:

```text
SvelteKit static site
        ↓
mdsvex-authored local slides
        ↓
one focused deck route
        ↓
keyboard navigation
        ↓
Sharp Editorial Product visual system
```

The deck is not a general presentation platform. Avoid overbuilding.

## Content direction

Use `future-fabrics-expo-junior-innovation-interview-pack.md` as the source of truth for interview content and domain framing.

Prefer slide content that demonstrates:

- organised curiosity
- coordination under ambiguity
- sustainability literacy without overclaiming expertise
- evidence-aware material research
- service mindset: research for decisions, briefs, stakeholders, and action

## Design language

Preserve the **Sharp Editorial Product** direction:

- black / white foundation
- yellow primary signal
- cyan secondary signal
- geometric typography
- sharp modular layouts
- strong grid alignment
- thin divider rules
- flat rectangular panels
- restrained motion

Avoid:

- glassmorphism
- heavy shadows
- rounded SaaS cards
- decorative animation
- generic portfolio styling
- noisy colour usage

## Svelte implementation rules

When creating, editing, or analyzing `.svelte`, `.svelte.ts`, or `.svelte.js` files:

- load and follow the local Svelte skills
- prefer Svelte 5 runes for new code
- use `$derived` for computed values
- avoid `$effect` unless it is truly an external synchronization escape hatch
- use modern event syntax like `onclick={...}`
- prefer keyed `{#each}` blocks
- centralize visual tokens in shared CSS
- keep components small and deck-specific

## Markdown / slide authoring

Use mdsvex-first for local trusted slide files.

Recommended source shape:

```text
src/content/slides/
├── 001-opening.svx
├── 002-context.svx
├── 003-problem.svx
├── 004-approach.svx
└── 005-close.svx
```

Each slide should carry one primary idea. Supporting points should be subordinate.

Avoid runtime markdown parsing unless there is a clear product need.

## Verification

After implementation changes, run the smallest useful checks available in the project, usually:

```bash
npm run check
npm run build
```

If scripts do not exist yet, inspect `package.json` and report the available verification path.

## Working rule

Every change should preserve the interview usefulness of the artifact.

If a feature does not make the demo clearer, more reliable, easier to present, or more visually composed, defer it.
