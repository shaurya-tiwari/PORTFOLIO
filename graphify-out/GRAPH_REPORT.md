# Graph Report - PORTFOLIO  (2026-07-28)

## Corpus Check
- 34 files · ~67,637 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 185 nodes · 183 edges · 26 communities (18 shown, 8 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ba3c040e`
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
- vertical-label.tsx
- highlighter.tsx
- skill-badge.tsx
- next.config.mjs
- postcss.config.mjs

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Quadtree` - 6 edges
3. `tailwind` - 6 edges
4. `aliases` - 6 edges
5. `cn()` - 6 edges
6. `include` - 6 edges
7. `scripts` - 5 edges
8. `useLoading()` - 5 edges
9. `lib` - 4 edges
10. `Hero()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Preloader()` --calls--> `useLoading()`  [EXTRACTED]
  components/shared/preloader.tsx → scripts/hooks/loading-context.tsx
- `RedBannerHeading()` --calls--> `cn()`  [EXTRACTED]
  components/ui/red-banner-heading.tsx → scripts/lib/utils.ts
- `Wings()` --calls--> `useLoading()`  [EXTRACTED]
  sections/wings.tsx → scripts/hooks/loading-context.tsx

## Import Cycles
- None detected.

## Communities (26 total, 8 thin omitted)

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
Cohesion: 0.23
Nodes (8): Button, ButtonProps, buttonVariants, Input, RedBannerHeading(), RedBannerHeadingProps, Textarea, cn()

### Community 5 - "layout.tsx"
Cohesion: 0.25
Nodes (6): metadata, personSchema, plusJakarta, websiteSchema, Preloader, PreloaderWrapper()

### Community 6 - "loading-context.tsx"
Cohesion: 0.33
Nodes (5): Preloader(), LoadingContext, LoadingContextType, useLoading(), Wings()

### Community 7 - "Community 7"
Cohesion: 0.22
Nodes (8): name, private, scripts, build, dev, lint, start, version

### Community 8 - "Community 8"
Cohesion: 0.22
Nodes (8): .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts, **/*.tsx, exclude, include

### Community 9 - "Community 9"
Cohesion: 0.31
Nodes (3): NameSVG(), Hero(), Quadtree

### Community 12 - "experience.tsx"
Cohesion: 0.50
Nodes (3): Experience, ExperienceItem, experiences

### Community 14 - "parallax.tsx"
Cohesion: 0.25
Nodes (5): ContactForm, Experience, PROJECTS, Parallax(), ParallaxProps

## Knowledge Gaps
- **90 isolated node(s):** `navItems`, `Experience`, `ContactForm`, `PROJECTS`, `ParallaxProps` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `Community 7`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `Community 7`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **Why does `compilerOptions` connect `compilerOptions` to `Community 8`?**
  _High betweenness centrality (0.018) - this node is a cross-community bridge._
- **What connects `navItems`, `Experience`, `ContactForm` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.09523809523809523 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._