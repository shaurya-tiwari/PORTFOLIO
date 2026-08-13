# Graph Report - PORTFOLIO  (2026-08-14)

## Corpus Check
- 41 files · ~159,095 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 213 nodes · 212 edges · 32 communities (23 shown, 9 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6e4819ba`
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
- preloader-wrapper.tsx
- highlighter.tsx
- scroll-progress.tsx
- next.config.mjs
- postcss.config.mjs
- artworks/page.tsx
- skills.tsx
- webhook/route.ts
- Quadtree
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
8. `BASE_ARTWORK_FOLDERS` - 4 edges
9. `cn()` - 4 edges
10. `lib` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Loading()` --calls--> `toDisplayName()`  [EXTRACTED]
  app/artworks/loading.tsx → lib/cloudinary-types.ts
- `FolderData()` --calls--> `toDisplayName()`  [EXTRACTED]
  app/artworks/page.tsx → lib/cloudinary-types.ts
- `fetchFolderList()` --references--> `BASE_ARTWORK_FOLDERS`  [EXTRACTED]
  app/artworks/page.tsx → lib/cloudinary-types.ts
- `ArtworksPage()` --calls--> `toDisplayName()`  [EXTRACTED]
  app/artworks/page.tsx → lib/cloudinary-types.ts
- `Preloader()` --calls--> `useLoading()`  [EXTRACTED]
  components/shared/preloader.tsx → scripts/hooks/loading-context.tsx

## Import Cycles
- None detected.

## Communities (32 total, 9 thin omitted)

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
Cohesion: 0.38
Nodes (4): Preloader(), LoadingContext, LoadingContextType, useLoading()

### Community 7 - "Community 7"
Cohesion: 0.22
Nodes (8): name, private, scripts, build, dev, lint, start, version

### Community 10 - "navbar.tsx"
Cohesion: 0.22
Nodes (8): .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts, **/*.tsx, exclude, include

### Community 22 - "scroll-progress.tsx"
Cohesion: 0.50
Nodes (3): Experience, ExperienceItem, experiences

### Community 30 - "artworks/page.tsx"
Cohesion: 0.17
Nodes (13): capitalize(), FolderSkeleton(), Loading(), ArtworksPage(), fetchFolder(), fetchFolderList(), FolderData(), mapResource() (+5 more)

### Community 31 - "skills.tsx"
Cohesion: 0.25
Nodes (6): ContactForm, Experience, PROJECTS, ProjectsShowcase(), ProjectsShowcaseProps, ShowcaseProject

### Community 36 - "Quadtree"
Cohesion: 0.31
Nodes (3): Boundary, Quadtree, Hero()

### Community 37 - "images/route.ts"
Cohesion: 0.67
Nodes (3): checkRateLimit(), POST(), rateMap

## Knowledge Gaps
- **97 isolated node(s):** `Experience`, `ContactForm`, `PROJECTS`, `ShowcaseProject`, `ProjectsShowcaseProps` (+92 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `Community 7`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `devDependencies` to `Community 7`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **Why does `compilerOptions` connect `compilerOptions` to `navbar.tsx`?**
  _High betweenness centrality (0.014) - this node is a cross-community bridge._
- **What connects `Experience`, `ContactForm`, `PROJECTS` to the rest of the system?**
  _97 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08695652173913043 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._