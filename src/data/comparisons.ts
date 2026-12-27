import type { PixelTileName } from '../components/PixelTile.astro';

export interface ComparisonRow {
  criterion: string;
  glide: string;
  other: string;
}

export interface ProofCallout {
  code: string;
  label: string;
  metric: string;
  detail: string;
  tone?: 'emerald' | 'coral' | 'neutral';
}

export interface FanOutSection {
  id: string;
  question: string;
  summary: string;
  bullets: string[];
  codeBlock?: {
    filename: string;
    lines: { kind: 'ctx' | 'del' | 'add' | 'refuse'; text: string }[];
  };
}

export interface PageFaq {
  id: string;
  q: string;
  a: string;
  cmd?: string;
  link?: { href: string; label: string };
}

export interface ComparisonHubCard {
  href: string;
  kicker: string;
  title: string;
  summary: string;
  keyContrast: string;
  tile: PixelTileName;
  cta: string;
}

export interface ComparisonPageData {
  slug: '/vs/onlook' | '/vs/figma' | '/vs/ai-builders' | '/for/claude-code-mcp';
  title: string;
  description: string;
  crumbLabel: string;
  kicker: string;
  h1: string;
  updated: string;
  methodology: string;
  answerFirst: string;
  glideLabel: string;
  otherLabel: string;
  tableCaption: string;
  rows: ComparisonRow[];
  proofs: ProofCallout[];
  whenOtherFits: {
    heading: string;
    intro: string;
    points: string[];
  };
  whenGlideFits: {
    heading: string;
    intro: string;
    points: string[];
  };
  fanOut: FanOutSection[];
  faqs: PageFaq[];
  relatedLinks: { href: string; label: string; note: string }[];
}

export const UPDATED_DATE = '2026-12-27';

export const HUB_ANSWER_FIRST =
  'Glide is a free, Apache-2.0 local visual editor that runs inside your Vite 6–8 dev server at /__glide/ or attaches to Next.js without a plugin. It writes splice-only AST diffs with SHA-256 STALE_DIGEST guards straight into React, Vue, Svelte, Astro, or HTML and exposes 18 local MCP tools for coding agents.';

export function splitInlineCode(input: string): { code: boolean; text: string }[] {
  const parts: { code: boolean; text: string }[] = [];
  const regex = /`([^`]+)`/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(input)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ code: false, text: input.slice(lastIndex, match.index) });
    }
    parts.push({ code: true, text: match[1] });
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < input.length) {
    parts.push({ code: false, text: input.slice(lastIndex) });
  }
  return parts;
}

export const COMPARISON_HUB_CARDS: ComparisonHubCard[] = [
  {
    href: '/vs/onlook',
    kicker: 'VS ONLOOK',
    title: 'Glide vs Onlook',
    summary:
      'Local Vite plugin and plugin-free Next.js proxy with five framework writers and an 18-tool stdio MCP bridge, compared against a standalone visual studio.',
    keyContrast: 'Vite /__glide/ + 5 frameworks + BYO agent MCP',
    tile: 'splice',
    cta: 'Read Glide vs Onlook',
  },
  {
    href: '/vs/figma',
    kicker: 'VS FIGMA HANDOFF',
    title: 'Glide vs Figma Handoff',
    summary:
      'Edit your running React, Vue, Svelte, Astro, or Next.js UI directly with 55 frame presets and synced breakpoints instead of rebuilding mockups from scratch.',
    keyContrast: 'Zero design file · live DOM to surgical diff',
    tile: 'target',
    cta: 'Read Glide vs Figma',
  },
  {
    href: '/vs/ai-builders',
    kicker: 'VS V0 · LOVABLE · BOLT',
    title: 'Glide vs v0, Lovable & Bolt',
    summary:
      'Deterministic zero-token AST splicing on existing production repos compared against prompt-first 0-to-1 AI code generators.',
    keyContrast: '1-token splice · 0 reformats · STALE_DIGEST guard',
    tile: 'shield',
    cta: 'Read Glide vs AI Builders',
  },
  {
    href: '/for/claude-code-mcp',
    kicker: 'FOR CODING AGENTS',
    title: 'Glide for Claude Code, Cursor & Codex',
    summary:
      'Click any element on a frozen artboard, pin a request, and let your coding agent inspect computed styles, capture 1568px screenshots, and write atomic diffs over MCP.',
    keyContrast: '18 zero-SDK MCP tools · 3 skills · shared undo',
    tile: 'mcp',
    cta: 'Read the MCP guide',
  },
];

export const HUB_MATRIX_ROWS: {
  axis: string;
  glide: string;
  onlook: string;
  figma: string;
  aiBuilders: string;
}[] = [
  {
    axis: 'Primary source of truth',
    glide: 'Your Git repo source files (JSX, Vue, Svelte, Astro, HTML); zero sidecar design files',
    onlook: 'React/Next.js codebase edited inside Onlook studio environment',
    figma: 'Separate cloud vector design file handed off to engineers',
    aiBuilders: 'Prompt chat thread generating or regenerating app files',
  },
  {
    axis: 'Best stage of product work',
    glide: 'Existing Vite & Next.js apps needing pixel-accurate visual edits and agent polish',
    onlook: 'React/Next.js teams wanting a dedicated studio workspace with built-in AI chat',
    figma: 'Greenfield brand exploration, wireframes, design systems, and FigJam workshops',
    aiBuilders: '0-to-1 greenfield prototypes scaffolded quickly from a text description',
  },
  {
    axis: 'How edits touch code',
    glide: 'Splice-only AST diffs (`spliceChanges`), SHA-256 `STALE_DIGEST` check, atomic rename',
    onlook: 'Studio code transforms integrated with its built-in editor workflow',
    figma: 'Manual engineering rebuild or Code Connect / export plugin translation',
    aiBuilders: 'Probabilistic LLM file rewrites triggered by natural-language prompts',
  },
  {
    axis: 'Frameworks supported',
    glide: 'Vite 6–8 (React, Vue, Svelte, Astro, HTML) + plugin-free Next.js dev server',
    onlook: 'Focused on React / Next.js + Tailwind workflows',
    figma: 'Framework-agnostic design mockups (no direct runtime code binding)',
    aiBuilders: 'Generator-managed templates (commonly React / Next.js / Vite)',
  },
  {
    axis: 'AI integration model',
    glide: 'Bring your own agent (Claude Code, Cursor, Codex, Antigravity) over 18 local MCP tools',
    onlook: 'Built-in AI chat inside the studio',
    figma: 'Design-side AI features and external MCP/plugin bridges to design files',
    aiBuilders: 'Cloud LLM generation is the primary editing loop',
  },
  {
    axis: 'Local privacy & prod footprint',
    glide: '100% local (`127.0.0.1`), Apache-2.0, $0, zero accounts, 0 bytes in production builds',
    onlook: 'Open-source core with studio/cloud workflow options',
    figma: 'Cloud-hosted collaborative design platform',
    aiBuilders: 'Cloud-hosted prompt and preview sandboxes',
  },
];

export const HUB_PROOFS: ProofCallout[] = [
  {
    code: 'ADR-002',
    label: 'Splice-only AST',
    metric: '0 reformats',
    detail:
      'Glide splices only the edited token span directly into your source text, keeping indentation, quotes, comments, and Tailwind variants intact.',
    tone: 'emerald',
  },
  {
    code: 'ADR-003 / 004',
    label: 'Deterministic refusals',
    metric: '0 bytes on unsafe write',
    detail:
      'SHA-256 STALE_DIGEST, JSX STALE_NODE hashes, and UNSUPPORTED_OPERATION halt ambiguous edits before touching disk.',
    tone: 'coral',
  },
  {
    code: 'ADR-008',
    label: 'Zero-SDK MCP bridge',
    metric: '18 tools · 3 skills',
    detail:
      'Local stdio bridge and 0600 bearer-token endpoint let Claude Code, Cursor, Codex, and Antigravity share your canvas undo stack.',
    tone: 'emerald',
  },
  {
    code: 'VERIFIED CI',
    label: 'Apache-2.0 & local-only',
    metric: '1,715 tests · 0 prod bytes',
    detail:
      'Main passes 108 suites (1,715 Vitest tests) plus Chromium acceptance checks, ships with npm Sigstore provenance, and strips completely from production builds.',
    tone: 'neutral',
  },
];

export const HUB_FAQS: PageFaq[] = [
  {
    id: 'hub-what-is-glide',
    q: 'What category of tool is Glide compared to Figma, Onlook, and v0?',
    a: 'Glide is a local, open-source (Apache-2.0) code-native visual editor that mounts inside your Vite 6–8 dev server at /__glide/ or attaches to a running Next.js dev server. Unlike Figma, it keeps no separate design file. Unlike v0, Lovable, or Bolt, it edits existing code deterministically without burning LLM tokens or reformatting files.',
    link: { href: '/about', label: 'Read how Glide works' },
  },
  {
    id: 'hub-combine-tools',
    q: 'Can I use Glide alongside Figma or an AI coding agent like Claude Code?',
    a: 'Yes. Many teams explore early brand direction in Figma or scaffold initial pages with an AI agent, then install @srivarsank/glide as a devDependency to refine live responsive layouts, Tailwind tokens, and spacing directly in source. Glide’s 18-tool MCP server connects Claude Code, Cursor, Codex, and Antigravity to the same canvas.',
    link: { href: '/for/claude-code-mcp', label: 'See the Claude Code & MCP workflow' },
  },
  {
    id: 'hub-which-frameworks',
    q: 'Which frameworks work with Glide compared to React-only visual editors?',
    a: 'Glide edits React (JSX/TSX in Vite and plugin-free Next.js dev servers), Vue SFC (.vue), Svelte and SvelteKit (.svelte), Astro (.astro), and plain HTML (.html) in Vite 6–8 projects. JSX supports full styling and structural edits; Vue, Svelte, Astro, and HTML support class, inline style, text, attributes, retag, and insert, delete, and move.',
    link: { href: '/install#frameworks', label: 'View framework setup snippets' },
  },
  {
    id: 'hub-safety',
    q: 'How does Glide avoid breaking complex components or overwriting VS Code edits?',
    a: 'Every transaction carries a SHA-256 expectedDigest of each touched file and a JSX node content hash. If the file changed externally in your IDE, Glide refuses with STALE_DIGEST and writes 0 bytes. Dynamic spreads ({...props}), ternaries, Vue :class, and Svelte class: return UNSUPPORTED_OPERATION instead of guessing.',
    link: { href: '/docs/editing#write-loop', label: 'Trace the 4-gate write loop' },
  },
];

export const VS_ONLOOK: ComparisonPageData = {
  slug: '/vs/onlook',
  title: 'Glide vs Onlook | Local Vite & Next.js AST Visual Editor',
  description:
    'Compare Glide vs Onlook: zero-account Apache-2.0 Vite /__glide/ plugin, React/Vue/Svelte/Astro/Next.js, splice-only AST diffs, and 18 local MCP tools.',
  crumbLabel: 'Glide vs Onlook',
  kicker: 'CODE-NATIVE COMPARISON · ARCHITECTURAL DIFF',
  h1: 'Glide vs Onlook.',
  updated: UPDATED_DATE,
  methodology:
    'Written by Srivarsan Kannan (creator of Glide). Comparisons focus strictly on verifiable architectural and workflow differences, with zero guessed pricing or unverified claims. Glide v3.1 adapts Apache-2.0 artboard snapping math from Onlook v1 (credited in THIRD_PARTY_NOTICES.md).',
  answerFirst:
    'Glide is a zero-account Apache-2.0 devDependency that runs inside your existing Vite 6–8 server at /__glide/ or attaches to Next.js without a plugin. Compared to Onlook’s standalone studio and built-in AI chat workflow, Glide focuses on five frameworks, splice-only AST diffs with SHA-256 STALE_DIGEST guards, and an 18-tool local MCP bridge for Claude Code, Cursor, and Codex.',
  glideLabel: 'Glide (@srivarsank/glide v3.2.1)',
  otherLabel: 'Onlook (studio workflow)',
  tableCaption: 'Architectural comparison between Glide and Onlook across runtime, frameworks, AST safety, and AI integration',
  rows: [
    {
      criterion: 'How it runs',
      glide: 'One devDependency hosted inside your own Vite dev server (/__glide/) or standalone CLI proxy on port 7777; zero accounts or separate desktop wrapper.',
      other: 'Dedicated standalone / cloud-capable visual studio workspace that manages project sessions.',
    },
    {
      criterion: 'Frameworks & stacks',
      glide: 'React (JSX/TSX), Vue SFC, Svelte/SvelteKit, Astro, and plain HTML via Vite 6–8, plus plugin-free Next.js dev servers via React owner stacks.',
      other: 'Built primarily around React / Next.js and Tailwind workflows.',
    },
    {
      criterion: 'AST & source write path',
      glide: 'Splice-only AST writes (`spliceChanges`): replaces only the targeted token, preserving indentation, quotes, comments, `cn`/`clsx`/`cva`, and responsive Tailwind prefixes.',
      other: 'Studio-driven code transforms paired with visual manipulation and AI code editing.',
    },
    {
      criterion: 'Concurrent IDE safety',
      glide: 'SHA-256 `expectedDigest` (`STALE_DIGEST`), JSX node hash (`STALE_NODE`), 0-byte refusal (`UNSUPPORTED_OPERATION`) on spreads/ternaries, and atomic temp-file rename.',
      other: 'Designed primarily as the active design-and-code studio surface.',
    },
    {
      criterion: 'Animation & interaction stability',
      glide: 'Frozen artboards in Design mode settle entrances at `opacity: 1` and pause loops/timers for exact clicks; separate Live Preview panel/pop-out runs real motion.',
      other: 'Interactive preview canvas within the studio environment.',
    },
    {
      criterion: 'AI workflow',
      glide: 'No built-in LLM or API key required. Exposes 18 zero-SDK stdio MCP tools + 3 bundled skills so Claude Code, Cursor, Codex, or Antigravity edit through Glide’s undo stack.',
      other: 'Integrated AI chat workflow built directly into the studio experience.',
    },
    {
      criterion: 'Origin isolation & privacy',
      glide: '100% local loopback split (`127.0.0.1` editor vs `localhost` app preview), zero cloud sync, zero telemetry, 0 production bundle bytes.',
      other: 'Open-source repository with standalone/hosted studio architecture.',
    },
  ],
  proofs: [
    {
      code: 'INSTALL',
      label: 'Hosted inside Vite',
      metric: '1 plugin line · 0 prod bytes',
      detail:
        'Add glideSourceStamping() to vite.config.ts and open http://127.0.0.1:5173/__glide/. Production builds emit zero Glide scripts or attributes.',
      tone: 'emerald',
    },
    {
      code: 'SAFETY',
      label: 'Zero clobbered IDE saves',
      metric: 'STALE_DIGEST · 0 bytes',
      detail:
        'Keep editing in VS Code or Cursor alongside Glide. External file changes trigger STALE_DIGEST instead of silently overwriting your work.',
      tone: 'coral',
    },
    {
      code: 'MCP BRIDGE',
      label: 'Bring your own agent',
      metric: '18 tools · 0 API keys',
      detail:
        'Use the Claude Code, Cursor, Codex, or Antigravity setup you already pay for via npx -y @srivarsank/glide mcp.',
      tone: 'emerald',
    },
    {
      code: 'ATTRIBUTION',
      label: 'Open-source respect',
      metric: 'Apache-2.0 · v1 snap math',
      detail:
        'Glide v3.1 explicitly credits Onlook v1’s Apache-2.0 artboard snapping and placement math in THIRD_PARTY_NOTICES.md.',
      tone: 'neutral',
    },
  ],
  whenOtherFits: {
    heading: 'When Onlook is the better fit',
    intro:
      'Choose Onlook when you want a self-contained visual studio environment rather than a Vite plugin attached to your existing terminal and IDE workflow.',
    points: [
      'You work exclusively in React/Next.js and prefer a dedicated studio workspace with built-in AI chat in one window.',
      'You want an all-in-one visual app for designers who do not keep a local IDE, CLI coding agent, or Vite terminal open.',
      'You prefer a studio-managed project environment rather than configuring a Vite plugin or CLI proxy per repository.',
    ],
  },
  whenGlideFits: {
    heading: 'When Glide is the better fit',
    intro:
      'Choose Glide when your repository, IDE, and coding agent are already your daily workspace and you want surgical visual edits on top of them.',
    points: [
      'You build with Vue, Svelte/SvelteKit, Astro, plain Vite HTML, or mixed Vite + Next.js repos and need one consistent visual editor.',
      'You care deeply about clean Git PR diffs: zero file reformatting, intact comments, preserved md:/hover: variants, and Staged Before/After review.',
      'You already use Claude Code, Cursor, Codex, or Antigravity and want an 18-tool local MCP bridge with 1568px resting-state screenshots and shared undo.',
      'You require strict 100% local loopback operation (127.0.0.1 vs localhost isolation, zero accounts, zero telemetry).',
    ],
  },
  fanOut: [
    {
      id: 'vite-vs-studio',
      question: 'Why does Glide run inside Vite at /__glide/ instead of a separate app?',
      summary:
        'Hosting the editor inside your running Vite 6–8 dev server eliminates proxy drift, duplicate build pipelines, and extra processes. Your app’s real HMR, environment variables, Tailwind v4 @theme config, and custom Vite plugins work identically to running npm run dev alone.',
      bullets: [
        'One devDependency (@srivarsank/glide) and one line in vite.config.ts or astro.config.mjs.',
        'Browser cross-origin isolation is enforced automatically: the editor binds to 127.0.0.1 while artboards render your app on localhost.',
        'For Next.js dev servers, npx @srivarsank/glide 3000 attaches without any Vite plugin using React owner stacks and dev source maps.',
      ],
    },
    {
      id: 'reformat-tailwind',
      question: 'Does Glide reformat files or break Tailwind variants when saving?',
      summary:
        'No. Glide uses splice-only source updates (ADR-002) rather than reprinting an entire AST. Only the exact bytes of the modified attribute or class token change on disk, and Tailwind edits isolate the active property within the chosen breakpoint or state prefix.',
      bullets: [
        'Supports static className, cn(), clsx(), local and cross-file cva() variants (with opt-in shared base scope), and static template literals in JSX.',
        'Replaces bg-slate-800 with bg-sky-400 while leaving px-4, hover:bg-slate-700, single quotes, and adjacent comments untouched.',
        'Refuses dynamic spreads ({...props}) or runtime ternaries with UNSUPPORTED_OPERATION so it never corrupts logic.',
      ],
      codeBlock: {
        filename: 'src/components/Button.tsx · 1 token spliced, 0 reformats',
        lines: [
          { kind: 'ctx', text: '  {/* Primary action */}' },
          { kind: 'del', text: '- <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700">' },
          { kind: 'add', text: '+ <button className="px-4 py-2 bg-sky-400 hover:bg-slate-700">' },
          { kind: 'ctx', text: '    Deploy preview' },
        ],
      },
    },
    {
      id: 'onlook-attribution',
      question: 'Does Glide share code with Onlook?',
      summary:
        'Glide is an independent codebase, and it openly credits Apache-2.0 artboard snap and non-overlapping frame placement math adapted from Onlook’s v1 branch inside packages/overlay/src/artboard-layout.ts (documented in THIRD_PARTY_NOTICES.md). The Vite plugin, splice-only AST writers, framework adapters, static freeze engine, transaction server, and 18-tool MCP bridge are built from scratch in Glide.',
      bullets: [
        'Full attribution and exact upstream commit SHA live in THIRD_PARTY_NOTICES.md in the Glide repository.',
        'Both Glide and Onlook benefit from transparent open-source licensing under Apache 2.0.',
      ],
    },
  ],
  faqs: [
    {
      id: 'onlook-free',
      q: 'Is Glide a free, open-source Onlook alternative for local Vite and Next.js repos?',
      a: 'Yes. Glide is 100% open source under the Apache 2.0 license with no paid tiers, no user accounts, and no cloud backend. Install @srivarsank/glide as a devDependency on Windows, macOS, or Linux with Node.js 22.22+.',
      cmd: 'npm install -D @srivarsank/glide',
    },
    {
      id: 'onlook-nextjs',
      q: 'Does Glide work on an existing Next.js repo without changing next.config?',
      a: 'Yes. Start your Next.js dev server normally and run npx @srivarsank/glide 3000 in a second terminal. Glide resolves elements through React owner stacks and dev source maps, editing elements inside their component source files while keeping call sites like <Card> safely read-only (UNMAPPED_SOURCE).',
      cmd: 'npx @srivarsank/glide 3000',
    },
    {
      id: 'onlook-vue-svelte',
      q: 'Can Glide visually edit Vue, Svelte, and Astro apps as well as React?',
      a: 'Yes. Glide ships dedicated adapters for JSX/TSX, Vue SFC (.vue), Svelte (.svelte), Astro (.astro), and plain HTML (.html) inside Vite 6–8 projects.',
      link: { href: '/docs/editing#adapters', label: 'Inspect every framework adapter' },
    },
    {
      id: 'onlook-ai',
      q: 'Why does Glide use MCP instead of a built-in AI chat sidebar?',
      a: 'Most frontend engineers already run Claude Code, Cursor, Codex, or Antigravity with their repo context, rules, and subscription. Glide’s 18-tool local MCP server connects those agents straight to your live canvas selection, resting-state screenshots, and atomic undo history with zero extra API keys.',
      link: { href: '/for/claude-code-mcp', label: 'Explore the 18-tool MCP bridge' },
    },
  ],
  relatedLinks: [
    { href: '/vs', label: 'All comparisons', note: 'Side-by-side matrix across every workflow' },
    { href: '/vs/figma', label: 'Glide vs Figma handoff', note: 'Why source files replace static mockups' },
    { href: '/vs/ai-builders', label: 'Glide vs v0 / Lovable / Bolt', note: 'Deterministic AST vs token rewrites' },
    { href: '/for/claude-code-mcp', label: 'Glide for Claude Code & MCP', note: '18-tool bridge for coding agents' },
  ],
};

export const VS_FIGMA: ComparisonPageData = {
  slug: '/vs/figma',
  title: 'Glide vs Figma Handoff | Edit Live Code Instead of Mockups',
  description:
    'Skip Figma-to-code handoff drift: edit live Vite & Next.js apps with 55 frame presets, synced breakpoints, Tokens tab, and atomic Tailwind AST diffs.',
  crumbLabel: 'Glide vs Figma Handoff',
  kicker: 'DESIGN-TO-CODE COMPARISON · ZERO HANDOFF',
  h1: 'Glide vs Figma handoff.',
  updated: UPDATED_DATE,
  methodology:
    'Written by Srivarsan Kannan (creator of Glide). Compares design-file handoff workflows against live code-native editing without inventing Figma pricing tiers or enterprise feature claims. Figma and Glide often work best sequentially on the same product.',
  answerFirst:
    'Figma is a collaborative vector design tool that stores screens in a separate design file requiring engineering handoff. Glide is a local Apache-2.0 visual editor that mounts directly on your running Vite or Next.js app, turning drags, 55 frame presets, breakpoint tweaks, and Tailwind token edits into reviewable Git diffs with zero rebuild step.',
  glideLabel: 'Glide (live source canvas)',
  otherLabel: 'Figma (design file + handoff)',
  tableCaption: 'Workflow comparison between editing live code in Glide and maintaining separate Figma mockups for engineering handoff',
  rows: [
    {
      criterion: 'Source of truth',
      glide: 'Your running repository (JSX, Vue, Svelte, Astro, HTML). Every visual change lands straight in Git with zero sidecar design file.',
      other: 'Separate cloud vector file that drifts unless designers and engineers manually keep components in sync.',
    },
    {
      criterion: 'Handoff & translation cost',
      glide: 'Zero handoff rebuild: padding, typography, strokes, shadows, and CSS animations splice straight into Tailwind or inline styles.',
      other: 'Engineers translate spacing, breakpoints, hover states, and tokens from Dev Mode specs into real components.',
    },
    {
      criterion: 'Real browser behavior',
      glide: 'Renders real DOM text wrapping, loaded web fonts, flex/grid flow, and real data. Toggle Live Preview anytime for real scroll and animations.',
      other: 'Approximates CSS layout via Auto Layout frames; real browser reflow, font rendering, and runtime states appear only after coding.',
    },
    {
      criterion: 'Responsive breakpoints',
      glide: 'Synced Desktop (1440px) plus base, sm, and md artboards side by side; edits write exact Tailwind breakpoint prefixes (`md:text-7xl`).',
      other: 'Separate manually duplicated artboards per viewport size that do not directly bind to Tailwind responsive prefixes.',
    },
    {
      criterion: 'Design tokens & themes',
      glide: 'Tokens tab directly edits your project’s Tailwind v3/v4 `@theme` variables, fonts, and shadcn CSS custom properties on disk.',
      other: 'Figma Variables manage design-file tokens, requiring export pipelines or manual sync to update CSS/Tailwind.',
    },
    {
      criterion: 'Familiar canvas ergonomics',
      glide: '55 Figma frame presets, artboard-grouped Layers panel with Lock/Hide, Align/Layout/Effects controls, and V/H/F/R/O/T/P/C shortcuts.',
      other: 'Full vector illustration, multi-user real-time cursors, FigJam whiteboarding, and deep prototyping suite.',
    },
    {
      criterion: 'Review & shipping',
      glide: 'Staged Before/After toggle, collapsible WATCH AST live diff drawer (`D`), and built-in Git Branch commit/push/PR mode.',
      other: 'Design comments and version history live outside Git pull requests.',
    },
  ],
  proofs: [
    {
      code: 'ADR-001',
      label: 'Source file = only record',
      metric: '0 design files to sync',
      detail:
        'Glide stores zero sidecar design state in your repo. Canvas artboard positions and lock/hide flags live strictly in localStorage.',
      tone: 'emerald',
    },
    {
      code: 'HYBRID STUDIO',
      label: 'Familiar frame presets',
      metric: '55 Figma presets',
      detail:
        'Pick desktop, tablet, and mobile frame dimensions in the 40px topbar and inspect base, sm, and md breakpoints side by side.',
      tone: 'neutral',
    },
    {
      code: 'TOKENS TAB',
      label: 'Live theme write-back',
      metric: 'Tailwind v3/v4 · shadcn',
      detail:
        'Adjust @theme tokens, font families, and CSS variables in the inspector and watch HMR update every component simultaneously.',
      tone: 'emerald',
    },
    {
      code: 'DESIGN FREEZE',
      label: 'Deterministic canvas',
      metric: 'Frozen artboards + Live',
      detail:
        'Entrances settle at opacity: 1 and timers pause in Design mode so selection behaves like a vector canvas; open Live Preview for real motion.',
      tone: 'neutral',
    },
  ],
  whenOtherFits: {
    heading: 'When Figma is the better fit',
    intro:
      'Glide does not try to replace Figma for early exploration or illustration. Use Figma whenever visual ideas need room to breathe before production code exists.',
    points: [
      'Greenfield product exploration, moodboards, brand identity, and rapid low-fidelity wireframing before spinning up a repository.',
      'Complex custom vector illustration, icon sets, marketing graphics, and FigJam workshops with non-engineering stakeholders.',
      'Large multi-designer concept reviews where dozens of speculative variants are explored simultaneously before choosing one to engineer.',
    ],
  },
  whenGlideFits: {
    heading: 'When Glide is the better fit',
    intro:
      'Switch to Glide the moment your UI already runs in code—where maintaining a parallel mockup wastes twice the time.',
    points: [
      'Polishing spacing, hierarchy, responsive breakpoints, hover states, and CSS animations on a live Vite or Next.js app.',
      'Eliminating the DevTools-refresh-hunt-in-VS-Code loop: drag and restyle directly on the real page and commit the diff.',
      'Design engineers and developers shipping PRs directly from the canvas via Staged review, WATCH AST diffs, and Git Branch mode.',
      'Iterating on existing Tailwind v3/v4 and shadcn design systems where real data and edge-case wrapping matter.',
    ],
  },
  fanOut: [
    {
      id: 'figma-to-glide-handoff',
      question: 'Can a team design initial concepts in Figma and iterate live in Glide?',
      summary:
        'Yes—that is one of the cleanest workflows. Explore visual direction and early flows in Figma, scaffold the real components in your repository, then move ongoing layout, responsive, and polish passes into Glide so nobody spends weeks updating static mockups after launch.',
      bullets: [
        'Glide’s 55 frame presets match common desktop, tablet, and phone artboard widths designers already know.',
        'The Tokens tab edits your live Tailwind v4 @theme and shadcn CSS variables directly on disk.',
        'Git Branch mode lets a design engineer commit visual polish straight to a feature branch and open a reviewable pull request.',
      ],
    },
    {
      id: 'css-animations-hover',
      question: 'How does Glide handle hover states and CSS animations compared to static frames?',
      summary:
        'Instead of faking interaction states across duplicated vector frames, Glide edits real Tailwind state variants (hover:, focus:, active:) and writes real CSS @keyframes into Tailwind v4 @theme, tailwind.config, or plain CSS—always guarded by prefers-reduced-motion.',
      bullets: [
        'Interactions panel targets hover, focus, and pressed states plus links and HTML popovers.',
        'Animation section authors enter, scroll in-view (@supports (animation-timeline: view())), and loop presets with Play replay.',
        'JavaScript-driven animations (Framer Motion, GSAP) are detected and kept safely read-only.',
      ],
    },
    {
      id: 'dev-tools-lost-edits',
      question: 'How is Glide different from tweaking CSS in browser DevTools?',
      summary:
        'Browser DevTools mutates temporary runtime CSS in memory—one refresh wipes every change and forces you to translate computed pixels back into Tailwind classes or JSX props by hand. Glide maps every clicked DOM element to its exact file, line, and column and commits a surgical diff to disk.',
      bullets: [
        'Staged mode (default) lets you batch tweaks, toggle Before/After, and apply all edits in one atomic transaction.',
        'WATCH AST drawer (press D) shows the live disk diff beside the canvas with one-click Undo and Copy.',
      ],
      codeBlock: {
        filename: 'src/Hero.tsx · Tokens + breakpoint splice straight to disk',
        lines: [
          { kind: 'ctx', text: '  <h1 className="mt-4 text-5xl' },
          { kind: 'del', text: '-   md:text-6xl font-bold text-slate-900">' },
          { kind: 'add', text: '+   md:text-7xl font-bold text-emerald-400">' },
          { kind: 'ctx', text: '    Your source files are the design.</h1>' },
        ],
      },
    },
  ],
  faqs: [
    {
      id: 'figma-replace',
      q: 'Does Glide replace Figma completely?',
      a: 'No. Figma remains ideal for greenfield brand work, early wireframes before code exists, and custom vector illustration. Glide replaces the repetitive post-launch mockup-and-handoff loop once your UI already lives in a Vite or Next.js repository.',
    },
    {
      id: 'figma-design-file',
      q: 'Does Glide create a .glide design file in my repository?',
      a: 'No. Your source files are the only record (ADR-001). Artboard positions, zoom, editor theme, and Layers lock/hide flags live strictly in browser localStorage and never pollute Git. Only glide-components.json (which belongs in .gitignore) is generated for fast component lookups.',
      cmd: 'glide-components.json',
    },
    {
      id: 'figma-breakpoints',
      q: 'Can I inspect desktop, tablet, and mobile side by side like Figma frames?',
      a: 'Yes. Toggle Breakpoints in the 40px topbar to place Desktop (1440px), base, sm, and md artboards side by side, or pick from 55 Figma frame presets. Edits made inside a breakpoint artboard write that exact responsive Tailwind prefix without altering desktop styles.',
      link: { href: '/docs/workspace#canvas-artboards', label: 'Read the workspace artboards guide' },
    },
    {
      id: 'figma-export',
      q: 'Can I still export static snapshots or open a PR for review?',
      a: 'Yes. Press Ctrl E to export artboards to PNG, JPG, SVG, or PDF, or switch on Git Branch mode to commit your staged AST diffs, push a branch, and open a GitHub pull request directly from Glide.',
    },
  ],
  relatedLinks: [
    { href: '/vs', label: 'All comparisons', note: 'Side-by-side matrix across every workflow' },
    { href: '/vs/onlook', label: 'Glide vs Onlook', note: 'Vite /__glide/ plugin vs standalone studio' },
    { href: '/vs/ai-builders', label: 'Glide vs v0 / Lovable / Bolt', note: 'Zero-token AST splices vs prompt rewrites' },
    { href: '/about', label: 'The Glide story', note: 'Why hitting F5 in DevTools inspired Glide' },
  ],
};

export const VS_AI_BUILDERS: ComparisonPageData = {
  slug: '/vs/ai-builders',
  title: 'Glide vs v0, Lovable & Bolt | AST Edits vs AI Rewrites',
  description:
    'Compare v0, Lovable & Bolt against Glide’s zero-token splice-only AST edits on existing React, Next.js, Vue, Svelte & Astro repos, plus 18 MCP tools.',
  crumbLabel: 'Glide vs v0, Lovable & Bolt',
  kicker: 'WORKFLOW COMPARISON · DETERMINISTIC AST VS PROMPTS',
  h1: 'Glide vs v0, Lovable & Bolt.',
  updated: UPDATED_DATE,
  methodology:
    'Written by Srivarsan Kannan (creator of Glide). Compares architectural trade-offs between prompt-first AI UI builders and local AST-based visual editing without speculating on vendor pricing, credit limits, or model internals.',
  answerFirst:
    'Prompt-first AI builders like v0, Lovable, and Bolt excel at 0-to-1 prototyping from a text prompt, but tweaking spacing or alignment by re-prompting burns tokens and risks full-file rewrites. Glide edits your existing local Vite or Next.js codebase deterministically with 1-token AST splices, zero LLM cost, SHA-256 STALE_DIGEST guards, and optional 18-tool MCP handoff.',
  glideLabel: 'Glide (deterministic AST + MCP)',
  otherLabel: 'v0 / Lovable / Bolt (prompt-first builders)',
  tableCaption: 'Comparison between Glide local AST visual editing and prompt-first AI app builders (v0, Lovable, Bolt)',
  rows: [
    {
      criterion: 'Primary editing loop',
      glide: 'Direct manipulation on your live local app (drag, resize, recolor, retype) writing exact AST splices—zero prompt latency, zero LLM tokens.',
      other: 'Natural-language chat prompts that generate or regenerate UI code inside a cloud preview sandbox.',
    },
    {
      criterion: 'Best lifecycle stage',
      glide: 'Existing repositories (1-to-100 polish, responsive fixes, design system tuning, reviewable team PRs).',
      other: '0-to-1 greenfield prototypes, landing page drafts, and rapid concept validation before a repo exists.',
    },
    {
      criterion: 'Diff precision & blast radius',
      glide: 'Splice-only AST (`spliceChanges`): touches only the targeted class, style, text, or element span. Zero reformatting, zero accidental deletions.',
      other: 'Probabilistic generation can rewrite untouched siblings, reorder classes, or alter logic when fixing a small visual tweak.',
    },
    {
      criterion: 'Existing codebase & IDE safety',
      glide: 'Runs on your real local repo alongside VS Code/Cursor. SHA-256 `STALE_DIGEST` and `UNSUPPORTED_OPERATION` halt unsafe writes at 0 bytes.',
      other: 'Typically requires importing/syncing code into a hosted sandbox or copying generated snippets back into your repo.',
    },
    {
      criterion: 'Framework & design system lock-in',
      glide: 'Works directly with your existing React, Next.js, Vue, Svelte, Astro, or HTML files, Tailwind v3/v4 `@theme`, `cn`/`clsx`/`cva`, and shadcn vars.',
      other: 'Optimized around each builder’s opinionated starter templates and component conventions.',
    },
    {
      criterion: 'Working with coding agents',
      glide: 'Pairs with Claude Code, Cursor, Codex, and Antigravity via 18 local MCP tools (`get_selection`, `capture_screenshot`, `update_styles`) on one shared undo stack.',
      other: 'Uses the builder’s own integrated cloud generation loop.',
    },
    {
      criterion: 'Cost, accounts & data boundary',
      glide: 'Apache-2.0, $0, zero accounts, zero API keys required; code never leaves `127.0.0.1`.',
      other: 'Cloud-hosted SaaS environments with account-based usage.',
    },
  ],
  proofs: [
    {
      code: '0 TOKENS',
      label: 'Direct visual tweaks',
      metric: '0 LLM calls · 0 drift',
      detail:
        'Nudging padding, swapping a Tailwind shade, or fixing md: alignment writes deterministically via AST without waiting on a model.',
      tone: 'emerald',
    },
    {
      code: 'DIFF HYGIENE',
      label: 'PR-ready diffs',
      metric: '1 token swapped',
      detail:
        'Inspect every pending change in Staged Before/After mode or the WATCH AST drawer before committing straight from Git Branch mode.',
      tone: 'emerald',
    },
    {
      code: 'REFUSAL GATE',
      label: 'Never guesses on logic',
      metric: 'UNSUPPORTED_OPERATION',
      detail:
        'Dynamic ternaries, spread props, and JS animations are explicitly refused with 0 bytes written so complex app logic never breaks.',
      tone: 'coral',
    },
    {
      code: 'MCP SYNERGY',
      label: 'Best of both worlds',
      metric: '18 tools · shared Ctrl Z',
      detail:
        'Use Claude Code or Cursor for multi-file features and let Glide give them exact file:line:col selection context and 1568px screenshots.',
      tone: 'neutral',
    },
  ],
  whenOtherFits: {
    heading: 'When v0, Lovable, or Bolt are the better fit',
    intro:
      'Prompt-first builders shine when speed from blank page to clickable concept matters more than surgical diffs inside an established repository.',
    points: [
      'You are starting from zero with no repository, design system, or backend yet and want a working visual prototype from a paragraph prompt.',
      'You want to explore three completely different page layouts in five minutes before committing to real production code.',
      'Non-engineers want an instant hosted preview URL without installing Node.js or running a local dev server.',
    ],
  },
  whenGlideFits: {
    heading: 'When Glide is the better fit',
    intro:
      'Use Glide once code is in Git—especially when "vibe-coded" UI is 90% right and prompt-tweaking the last 10% keeps breaking neighboring elements.',
    points: [
      'Fixing spacing, typography, alignment, colors, and mobile breakpoints in seconds instead of burning five chat turns describing a 12px shift.',
      'Editing a real production React, Next.js, Vue, Svelte, or Astro codebase with strict formatting, custom `cva` variants, and private business logic.',
      'Reviewing exact 1-line AST diffs in Staged mode before anything touches disk or enters a pull request.',
      'Keeping code strictly local on 127.0.0.1 while optionally connecting Claude Code, Cursor, Codex, or Antigravity over MCP.',
    ],
  },
  fanOut: [
    {
      id: 'vibe-code-last-mile',
      question: 'How does Glide fix the "last 10%" problem after AI UI generation?',
      summary:
        'Prompting an LLM to adjust a single margin, button color, or responsive font size often rewrites adjacent JSX or strips subtle classes. Glide lets you scaffold with any AI generator or coding agent, pull the code into your local repo, and finish visual polish with deterministic clicks and drags.',
      bullets: [
        'Frozen artboards hold settled pages still so you click the exact DOM node—not a mid-transition frame.',
        'Scope selector lets you target one instance, the component definition, a local or imported cva() variant, or an opt-in shared cva base.',
        'Every edit joins a single local undo/redo stack (Ctrl Z / Ctrl Shift Z) alongside History (Ctrl Alt H).',
      ],
    },
    {
      id: 'refusal-vs-hallucination',
      question: 'What happens when a visual edit hits dynamic React or Vue logic?',
      summary:
        'An LLM builder will happily guess and rewrite a conditional class or prop spread—sometimes silently introducing a bug. Glide refuses cleanly with UNSUPPORTED_OPERATION and writes 0 bytes whenever a runtime expression cannot be mapped to one exact static source change.',
      bullets: [
        'Static cn(), clsx(), cva(), and template literals edit natively in JSX.',
        'Runtime ternaries, {...props} spreads, Vue :class, Svelte class:, and Astro class:list return UNSUPPORTED_OPERATION with a clear explanation.',
        'External edits saved in your IDE trigger STALE_DIGEST so two tools never race on the same file.',
      ],
      codeBlock: {
        filename: 'src/components/Badge.tsx · Deterministic 0-byte refusal',
        lines: [
          { kind: 'ctx', text: '  <span className={isLive ? "text-emerald-400" : "text-zinc-400"}>' },
          { kind: 'ctx', text: '    {status}' },
          { kind: 'ctx', text: '  </span>' },
          { kind: 'refuse', text: '! UNSUPPORTED_OPERATION · dynamic ternary · 0 bytes written' },
        ],
      },
    },
    {
      id: 'existing-repo-setup',
      question: 'How fast can I add Glide to an existing Vite or Next.js project?',
      summary:
        'Under a minute with zero restructuring. Install @srivarsank/glide as a devDependency, append glideSourceStamping() to Vite or Astro (or run npx @srivarsank/glide 3000 next to Next.js), and open the printed loopback URL.',
      bullets: [
        'Requires Node.js >= 22.22.0 and Vite 6–8 or a Next.js dev server.',
        'Remove it anytime by deleting one plugin line and uninstalling the devDependency—zero runtime code ever enters your app.',
      ],
    },
  ],
  faqs: [
    {
      id: 'ai-builders-cost',
      q: 'Does Glide require an LLM subscription or charge per edit?',
      a: 'No. Glide is Apache-2.0 open source and runs 100% locally with deterministic AST writers. Visual edits cost zero tokens and require no API key or cloud account.',
    },
    {
      id: 'ai-builders-after-v0',
      q: 'Can I import components generated by v0 or Lovable into my repo and edit them with Glide?',
      a: 'Yes. Because Glide reads standard React/Next.js, Tailwind CSS, shadcn CSS variables, cn(), and cva() directly from your repository files, any generated component you commit into a Vite or Next.js project is immediately editable on the Glide canvas.',
      link: { href: '/install', label: 'Install Glide on your repo' },
    },
    {
      id: 'ai-builders-agents',
      q: 'What if I still want AI to write new sections while I tweak layouts visually?',
      a: 'Connect Claude Code, Cursor, Codex, or Antigravity to Glide’s 18-tool local MCP server. Pin a request directly on a canvas element with C, let your agent inspect computed styles and insert static JSX via insert_markup, and undo any step with Ctrl Z.',
      link: { href: '/for/claude-code-mcp', label: 'Set up Glide MCP for coding agents' },
    },
    {
      id: 'ai-builders-prod',
      q: 'Does Glide inject any runtime wrapper or bytes into my production build?',
      a: 'No. glideSourceStamping() is a dev-only Vite plugin no-op in production builds, and Next.js mode uses dev-only React owner stacks. Production bundles ship zero Glide code or data-gl-source attributes.',
    },
  ],
  relatedLinks: [
    { href: '/vs', label: 'All comparisons', note: 'Side-by-side matrix across every workflow' },
    { href: '/for/claude-code-mcp', label: 'Glide for Claude Code & MCP', note: 'Pair visual edits with coding agents' },
    { href: '/vs/onlook', label: 'Glide vs Onlook', note: 'Local Vite /__glide/ vs standalone studio' },
    { href: '/vs/figma', label: 'Glide vs Figma handoff', note: 'Live DOM editing vs static mockups' },
  ],
};

export const FOR_CLAUDE_CODE_MCP: ComparisonPageData = {
  slug: '/for/claude-code-mcp',
  title: 'Glide for Claude Code, Cursor & Codex | 18-Tool MCP Canvas',
  description:
    'Connect Claude Code, Cursor & Codex to your live localhost UI: click frozen artboards, pin requests, capture 1568px PNGs, and write atomic AST diffs.',
  crumbLabel: 'Claude Code, Cursor & Codex MCP',
  kicker: 'AGENT WORKFLOW · 18-TOOL ZERO-SDK MCP BRIDGE',
  h1: 'Visual canvas + 18-tool MCP bridge for coding agents.',
  updated: UPDATED_DATE,
  methodology:
    'Every tool name, CLI flag, security boundary, and architecture guarantee below is verified directly against @srivarsank/glide v3.2.1 (ADR-003, ADR-005, ADR-008) and the 1,715-test suite (108 suites) on main.',
  answerFirst:
    'Glide gives Claude Code, Cursor, Codex, and Antigravity live visual context over your Vite or Next.js app via a local zero-SDK 18-tool stdio MCP server. Click a frozen artboard element or pin a request with C, and your agent reads exact file:line:col locations, computed styles, and 1568px screenshots before writing SHA-256 verified AST diffs.',
  glideLabel: 'With Glide + 18-tool MCP',
  otherLabel: 'Prose prompting in terminal/IDE alone',
  tableCaption: 'Workflow comparison between pairing Claude Code, Cursor, or Codex with Glide MCP versus prose-only UI prompting',
  rows: [
    {
      criterion: 'Finding the exact DOM node',
      glide: 'Click on the frozen artboard; agent calls `get_selection` for exact `file:line:col`, tag, classes, and computed styles, or queries `glide-components.json` (300ms refresh).',
      other: 'Agent greps across files, reads multiple components, and guesses which wrapper `<div>` corresponds to the visible element.',
    },
    {
      criterion: 'Visual verification',
      glide: '`capture_screenshot` returns a resting-state PNG (long side capped at 1568px) from Design mode where entrances are settled at `opacity: 1` and loops paused.',
      other: 'No live browser view unless you manually capture and paste screenshots or script headless browsers.',
    },
    {
      criterion: 'Element-pinned feedback',
      glide: 'Press `C` on any element to pin a request. Agent reads open tasks with `get_requests`, applies edits, and closes the pin with `resolve_request`.',
      other: 'Long chat paragraphs trying to describe visual position ("second card in the right column below the subtitle").',
    },
    {
      criterion: 'AST & Tailwind precision',
      glide: '`update_styles`, `set_text`, `set_attribute`, `retag`, `insert_markup`, and `extract_component` splice exact spans while keeping variants and formatting intact.',
      other: 'Raw text edits can drop `md:`/`hover:` classes, reformat lines, or break canvas-editable markup.',
    },
    {
      criterion: 'Concurrency & undo safety',
      glide: 'Every MCP write checks SHA-256 `expectedDigest` (`STALE_DIGEST`), refuses unsafe bindings (`UNSUPPORTED_OPERATION`), and joins canvas `Ctrl Z` history.',
      other: 'File edits sit outside any visual undo stack and can silently collide with unsaved visual work.',
    },
    {
      criterion: 'Local security boundary',
      glide: 'Native zero-SDK JSON-RPC endpoint (`/__glide/mcp`) guarded by a `0600` user-only bearer token; rejects browser `Origin` headers. Stdio bridge boots cleanly even when Glide is stopped.',
      other: 'Depends on ad-hoc browser automation scripts or third-party cloud connectors.',
    },
  ],
  proofs: [
    {
      code: 'ADR-008',
      label: 'Zero-SDK MCP server',
      metric: '18 tools · 0600 token',
      detail:
        'Native JSON-RPC over stdio (npx -y @srivarsank/glide mcp) backed by /__glide/mcp with a user-only 0600 bearer token and strict browser Origin rejection.',
      tone: 'emerald',
    },
    {
      code: 'DISCOVERY',
      label: 'Live component registry',
      metric: '300ms index refresh',
      detail:
        'glide-components.json maps every component, root element, and CSS module so agents jump straight to targets via query-components.mjs.',
      tone: 'emerald',
    },
    {
      code: 'SCREENSHOTS',
      label: 'Resting-state PNGs',
      metric: '1568px cap · Design freeze',
      detail:
        'capture_screenshot snaps deterministic resting layouts with entrances at opacity: 1—no flaky mid-animation captures.',
      tone: 'neutral',
    },
    {
      code: 'SHARED GUARD',
      label: 'Same atomic write path',
      metric: 'STALE_DIGEST + Ctrl Z',
      detail:
        'Agent edits run through the exact same transaction server as human canvas clicks and undo cleanly with Ctrl Z.',
      tone: 'coral',
    },
  ],
  whenOtherFits: {
    heading: 'When plain IDE agent editing is enough',
    intro:
      'Glide’s MCP bridge is purpose-built for visual UI targeting and safe markup edits. Skip the canvas whenever a task has nothing to inspect on screen.',
    points: [
      'Backend endpoints, database migrations, authentication middleware, CLI scripts, and server-only utilities.',
      'Complex runtime state refactors, data-fetching hooks, or dynamic class bindings (`{...spread}`, conditional ternaries) that Glide intentionally keeps read-only.',
      'Large multi-directory TypeScript renames where your IDE’s language server or direct CLI agent editing is faster.',
    ],
  },
  whenGlideFits: {
    heading: 'When Glide MCP shines with Claude Code, Cursor & Codex',
    intro:
      'Use Glide MCP whenever pointing at an element on screen is ten times clearer than describing it in prose.',
    points: [
      'Pinning 4–5 visual bugs across breakpoints with `C`, then asking Claude Code or Cursor to resolve every open pin in one pass.',
      'Giving coding agents deterministic `capture_screenshot` visual feedback without installing Playwright or Puppeteer.',
      'Enforcing clean Tailwind v3/v4 token usage, intact `md:`/`hover:` variants, and `Ctrl Z` undo across human + agent edits.',
      'Teaching agents repository-specific canvas conventions automatically with the 3 bundled skills (`glide`, `glide-component-segregator`, `glide-setup`).',
    ],
  },
  fanOut: [
    {
      id: 'how-claude-sees-localhost',
      question: 'How does Claude Code see what I selected on localhost?',
      summary:
        'Register the stdio MCP bridge once with npx -y @srivarsank/glide mcp install --agent all. When your dev server is running, select an element in Glide at http://127.0.0.1:5173/__glide/ (or press C to pin a request). Claude Code calls get_selection, get_requests, inspect_element, and capture_screenshot over localhost with a user-only 0600 bearer token.',
      bullets: [
        'One command writes .mcp.json (Claude Code), .cursor/mcp.json (Cursor), and .vscode/mcp.json (VS Code) without overwriting existing MCP servers.',
        'For OpenAI Codex CLI, run: codex mcp add glide -- npx -y @srivarsank/glide mcp.',
        'Published in the Official MCP Registry (io.github.SrivarsanK/glide) and listed on Glama; even when Glide is stopped, the stdio bridge answers initialize and tools/list cleanly.',
        'Read-only glide mcp status [--project <dir>] [--json] inspects agent configs (including JSONC .vscode/mcp.json) and pings the live server without writing files or exposing bearer tokens.',
      ],
      codeBlock: {
        filename: 'Live MCP turn · get_selection -> update_styles -> capture_screenshot',
        lines: [
          { kind: 'ctx', text: '1. get_selection() -> { source: "src/Hero.tsx:32:9", tag: "h1" }' },
          { kind: 'ctx', text: '2. get_source({ source: "src/Hero.tsx:32:9" }) -> expectedDigest: "sha256:9f2a..."' },
          { kind: 'del', text: '- update_styles: text-slate-900' },
          { kind: 'add', text: '+ update_styles: text-sky-400  // atomic rename · joins Ctrl Z stack' },
          { kind: 'ctx', text: '3. capture_screenshot({ source: "src/Hero.tsx:32:9" }) -> 1568px PNG verified' },
        ],
      },
    },
    {
      id: 'eighteen-tools-breakdown',
      question: 'What can the 18 Glide MCP tools read and edit?',
      summary:
        'The 18 tools split cleanly into 8 read/inspection tools, 5 style/content/request edit tools, and 5 structural AST tools—every write carrying optional expectedDigest concurrency checks.',
      bullets: [
        'Read & inspect (8): get_guide, get_project_info, get_selection, capture_screenshot, inspect_element, get_requests, get_tree, get_source.',
        'Style, copy & pins (5): update_styles (with optional breakpoint and state), set_text, set_attribute (allowlisted attributes only), retag, resolve_request.',
        'Structural AST (5): insert_markup, duplicate_element, move_element, extract_component, delete_element.',
      ],
    },
    {
      id: 'bundled-skills-registry',
      question: 'What do the 3 bundled skills and glide-components.json add on top of MCP?',
      summary:
        'Running npx -y @srivarsank/glide install-skills --agent all installs glide, glide-component-segregator, and glide-setup into .agents/skills/ (Antigravity, Codex, Cursor, Windsurf), .claude/skills/ (Claude Code), and .cursor/rules/glide.mdc. Together with glide-components.json, agents find components in milliseconds and keep source markup canvas-editable.',
      bullets: [
        'glide teaches agents to preserve pasteboard drafts ({false && ...}), CSS animations, and static classes while explaining refusal codes.',
        'glide-component-segregator queries glide-components.json via query-components.mjs instead of grepping the file tree.',
        'glide-setup installs Glide, runs verify-setup.mjs, and diagnoses loopback or Next.js disconnects.',
      ],
    },
  ],
  faqs: [
    {
      id: 'mcp-which-clients',
      q: 'Which AI coding agents work with Glide MCP?',
      a: 'Any MCP-compatible client works over stdio (npx -y @srivarsank/glide mcp). Built-in installers configure Claude Code (.mcp.json), Cursor (.cursor/mcp.json), and VS Code (.vscode/mcp.json) in one command, Codex CLI uses codex mcp add, and Antigravity and Windsurf read the bundled .agents/skills/ directory plus the same stdio server.',
      cmd: 'npx -y @srivarsank/glide mcp install --agent all',
    },
    {
      id: 'mcp-when-stopped',
      q: 'Will registering Glide MCP break Claude Code or Cursor when my dev server is stopped?',
      a: 'No. The stdio bridge answers MCP initialize and tools/list cleanly even when Glide is not running, so your agent boots without startup errors and connects automatically once you start npm run dev.',
    },
    {
      id: 'mcp-security',
      q: 'Can a webpage or third-party script call Glide’s MCP endpoint?',
      a: 'No. The local /__glide/mcp HTTP endpoint binds to loopback, requires a bearer token stored in a user-only 0600 file, validates workspace boundaries, and rejects any request carrying a browser Origin header.',
      link: { href: '/faq#mcp-auth', label: 'Read MCP security details' },
    },
    {
      id: 'mcp-undo',
      q: 'Can I undo edits that Claude Code or Cursor made through Glide MCP?',
      a: 'Yes. Every MCP write passes through Glide’s local transaction server with SHA-256 digest verification and joins the canvas undo stack. Press Ctrl Z in Glide or inspect the History panel (Ctrl Alt H) to roll back single-file or multi-file agent edits.',
      link: { href: '/docs/agents#mcp-server', label: 'Browse all 18 MCP tool parameters' },
    },
  ],
  relatedLinks: [
    { href: '/docs/agents', label: 'Full 18-tool MCP reference', note: 'Complete parameters and behavior table' },
    { href: '/install#agent-setup', label: 'Install skills & MCP', note: 'One-click commands and AI setup prompts' },
    { href: '/vs/ai-builders', label: 'Glide vs v0 / Lovable / Bolt', note: 'Why AST + MCP beats prompt rewrites' },
    { href: '/vs', label: 'All comparisons', note: 'Compare Glide vs Onlook, Figma, and AI builders' },
  ],
};

export const MCP_INSTALL_STEPS = [
  {
    step: '01',
    label: 'Install Glide as a devDependency',
    cmd: 'npm install -D @srivarsank/glide',
    tag: 'npm (or pnpm / yarn / bun)',
  },
  {
    step: '02',
    label: 'Install all 3 bundled agent skills',
    cmd: 'npx -y @srivarsank/glide install-skills --agent all',
    tag: '.agents + .claude + Cursor',
  },
  {
    step: '03',
    label: 'Register 18-tool MCP config (Claude Code, Cursor, VS Code)',
    cmd: 'npx -y @srivarsank/glide mcp install --agent all',
    tag: '.mcp.json + Cursor + VS Code',
  },
  {
    step: '04',
    label: 'Register for OpenAI Codex CLI (optional)',
    cmd: 'codex mcp add glide -- npx -y @srivarsank/glide mcp',
    tag: 'Codex CLI',
  },
  {
    step: '05',
    label: 'Verify plugin, skills, and MCP readiness',
    cmd: 'node .agents/skills/glide/scripts/verify-setup.mjs',
    tag: 'Preflight check',
  },
] as const;

export const MCP_TOOL_GROUPS = [
  {
    group: 'Inspect & Read (8)',
    tone: 'neutral' as const,
    tools: [
      { name: 'get_guide', note: 'Canvas-editable source conventions' },
      { name: 'get_project_info', note: 'Framework, Tailwind version, routes' },
      { name: 'get_selection', note: 'Active canvas selection + computed styles' },
      { name: 'capture_screenshot', note: 'Resting-state PNG (1568px cap)' },
      { name: 'inspect_element', note: 'Live box, classes, styles, child count' },
      { name: 'get_requests', note: 'Open user pins + detached status' },
      { name: 'get_tree', note: 'Element tree of one relative file' },
      { name: 'get_source', note: 'Exact span + SHA-256 expectedDigest' },
    ],
  },
  {
    group: 'Edit & Resolve (5)',
    tone: 'emerald' as const,
    tools: [
      { name: 'update_styles', note: 'Tailwind or inline CSS + breakpoint/state' },
      { name: 'set_text', note: 'Replace literal text safely' },
      { name: 'set_attribute', note: 'Allowlisted attributes (href, aria-*, popover)' },
      { name: 'retag', note: 'Change tag name with HTML validation' },
      { name: 'resolve_request', note: 'Close pinned request with 1-line note' },
    ],
  },
  {
    group: 'Structure AST (5)',
    tone: 'coral' as const,
    tools: [
      { name: 'insert_markup', note: 'Insert static JSX before/after sibling or last' },
      { name: 'duplicate_element', note: 'Clone JSX node immediately after itself' },
      { name: 'move_element', note: 'Reparent element inside the same file' },
      { name: 'extract_component', note: 'Extract JSX subtree to PascalCase component' },
      { name: 'delete_element', note: 'Undoable deletion of element + children' },
    ],
  },
] as const;
