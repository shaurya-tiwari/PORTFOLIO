# Graph Report - PORTFOLIO  (2026-08-12)

## Corpus Check
- 50 files · ~71,311 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 243 nodes · 245 edges · 38 communities (24 shown, 14 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4aa41340`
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
- preloader-wrapper.tsx
- highlighter.tsx
- skill-badge.tsx
- scroll-progress.tsx
- next.config.mjs
- postcss.config.mjs
- parallax.tsx
- animated-stack.tsx
- artworks/page.tsx
- skills.tsx
- BentoGallery.tsx
- webhook/route.ts
- images/route.ts
- side-tabs.tsx

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 16 edges
2. `Quadtree` - 7 edges
3. `toDisplayName()` - 6 edges
4. `tailwind` - 6 edges
5. `aliases` - 6 edges
6. `include` - 6 edges
7. `scripts` - 5 edges
8. `useLoading()` - 5 edges
9. `BASE_ARTWORK_FOLDERS` - 4 edges
10. `Hero()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Loading()` --calls--> `toDisplayName()`  [EXTRACTED]
  app/artworks/loading.tsx → lib/cloudinary-types.ts
- `Preloader()` --calls--> `useLoading()`  [EXTRACTED]
  components/shared/preloader.tsx → scripts/hooks/loading-context.tsx
- `Wings()` --calls--> `useLoading()`  [EXTRACTED]
  sections/wings.tsx → scripts/hooks/loading-context.tsx
- `FolderData()` --calls--> `toDisplayName()`  [EXTRACTED]
  app/artworks/page.tsx → lib/cloudinary-types.ts
- `fetchFolderList()` --references--> `BASE_ARTWORK_FOLDERS`  [EXTRACTED]
  app/artworks/page.tsx → lib/cloudinary-types.ts

## Import Cycles
- None detected.

## Communities (38 total, 14 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.09
Nodes (23): class-variance-authority, cloudinary, clsx, framer-motion, lucide-react, next, dependencies, class-variance-authority (+15 more)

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
Cohesion: 0.27
Nodes (6): Button, ButtonProps, buttonVariants, Input, Textarea, cn()

### Community 5 - "layout.tsx"
Cohesion: 0.33
Nodes (4): metadata, personSchema, plusJakarta, websiteSchema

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
Cohesion: 0.14
Nodes (10): ContactForm, Experience, PROJECTS, Project, ProjectRow(), Boundary, Quadtree, Hero() (+2 more)

### Community 22 - "scroll-progress.tsx"
Cohesion: 0.50
Nodes (3): Experience, ExperienceItem, experiences

### Community 30 - "artworks/page.tsx"
Cohesion: 0.17
Nodes (11): Loading(), ArtworksPage(), fetchFolder(), fetchFolderList(), FolderData(), mapResource(), metadata, BASE_ARTWORK_FOLDERS (+3 more)

### Community 34 - "BentoGallery.tsx"
Cohesion: 0.39
Nodes (6): BentoCard(), BentoGalleryProps, capitalize(), formatBytes(), getBentoClass(), Lightbox()

### Community 37 - "images/route.ts"
Cohesion: 0.67
Nodes (3): checkRateLimit(), POST(), rateMap

## Knowledge Gaps
- **103 isolated node(s):** `BentoGalleryProps`, `metadata`, `FolderGroup`, `rateMap`, `Experience` (+98 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `Community 7`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `Community 7`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Why does `compilerOptions` connect `compilerOptions` to `Community 8`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **What connects `BentoGalleryProps`, `metadata`, `FolderGroup` to the rest of the system?**
  _103 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._