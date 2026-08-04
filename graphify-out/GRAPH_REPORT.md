# Graph Report - PORTFOLIO  (2026-08-04)

## Corpus Check
- 37 files · ~69,025 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 198 nodes · 190 edges · 30 communities (17 shown, 13 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a3d9983c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- devDependencies
- compilerOptions
- components.json
- contact-form.tsx
- layout.tsx
- loading-context.tsx
- Community 7
- Community 8
- Community 9
- navbar.tsx
- experience.tsx
- projects.tsx
- parallax.tsx
- SmoothScroll.tsx
- preloader-wrapper.tsx
- highlighter.tsx
- skill-badge.tsx
- next.config.mjs
- postcss.config.mjs
- parallax.tsx
- animated-stack.tsx
- navbar.tsx

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Quadtree` - 6 edges
3. `tailwind` - 6 edges
4. `aliases` - 6 edges
5. `include` - 6 edges
6. `scripts` - 5 edges
7. `useLoading()` - 5 edges
8. `cn()` - 4 edges
9. `lib` - 4 edges
10. `ConcentricRings()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Preloader()` --calls--> `useLoading()`  [EXTRACTED]
  components/shared/preloader.tsx → scripts/hooks/loading-context.tsx
- `Wings()` --calls--> `useLoading()`  [EXTRACTED]
  sections/wings.tsx → scripts/hooks/loading-context.tsx

## Import Cycles
- None detected.

## Communities (30 total, 13 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.10
Nodes (21): class-variance-authority, clsx, framer-motion, lucide-react, next, dependencies, class-variance-authority, clsx (+13 more)

### Community 1 - "devDependencies"
Cohesion: 0.11
Nodes (19): autoprefixer, eslint, eslint-config-next, devDependencies, autoprefixer, eslint, eslint-config-next, postcss (+11 more)

### Community 2 - "compilerOptions"
Cohesion: 0.11
Nodes (19): dom, dom.iterable, esnext, compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules (+11 more)

### Community 3 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 4 - "contact-form.tsx"
Cohesion: 0.29
Nodes (6): Button, ButtonProps, buttonVariants, Input, Textarea, cn()

### Community 5 - "layout.tsx"
Cohesion: 0.29
Nodes (5): metadata, personSchema, playfair, plusJakarta, websiteSchema

### Community 6 - "loading-context.tsx"
Cohesion: 0.33
Nodes (5): Preloader(), LoadingContext, LoadingContextType, useLoading(), Wings()

### Community 7 - "Community 7"
Cohesion: 0.22
Nodes (8): name, private, scripts, build, dev, lint, start, version

### Community 8 - "Community 8"
Cohesion: 0.22
Nodes (8): .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts, **/*.tsx, exclude, include

### Community 14 - "parallax.tsx"
Cohesion: 0.13
Nodes (10): ContactForm, Experience, Project, PROJECTS, ConcentricRings(), Experience, ExperienceItem, experiences (+2 more)

## Knowledge Gaps
- **94 isolated node(s):** `plusJakarta`, `playfair`, `metadata`, `personSchema`, `websiteSchema` (+89 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `Community 7`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `Community 7`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Why does `compilerOptions` connect `compilerOptions` to `Community 8`?**
  _High betweenness centrality (0.016) - this node is a cross-community bridge._
- **What connects `plusJakarta`, `playfair`, `metadata` to the rest of the system?**
  _94 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._