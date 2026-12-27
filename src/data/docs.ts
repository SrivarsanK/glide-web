export interface DocsNavGroup {
  group: string;
  /** Page that holds every item in this group; items link to `${href}#${id}`. */
  href: string;
  blurb: string;
  /** PixelTileName, cast where rendered (mirrors FRAMEWORK_SETUPS ids). */
  tile: string;
  items: { id: string; label: string }[];
}

export const DOCS_NAV: DocsNavGroup[] = [
  {
    group: 'Install',
    href: '/install',
    blurb: 'Every install command, framework snippet, agent skill and MCP setup on one page.',
    tile: 'glide',
    items: [
      { id: 'quick-start', label: 'Quick start' },
      { id: 'frameworks', label: 'Framework & Next.js setup' },
      { id: 'agent-setup', label: 'Agent skills & MCP setup' },
      { id: 'ai-prompts', label: 'AI setup prompts' },
      { id: 'other-methods', label: 'Standalone & GitHub Packages' },
    ],
  },
  {
    group: 'Visual workspace',
    href: '/docs/workspace',
    blurb: '40px topbar, 42px 8-bit rail, frozen artboards, Live Preview, Design/Code/Tokens tabs, WATCH AST drawer, Changelog & shortcuts.',
    tile: 'target',
    items: [
      { id: 'canvas-artboards', label: 'Studio Chrome, Artboards & Live Preview' },
      { id: 'canvas-tools', label: 'Inspector Tabs, WATCH AST, Assets & Updater' },
      { id: 'shortcuts', label: 'Keyboard shortcuts' },
    ],
  },
  {
    group: 'Editing & safety',
    href: '/docs/editing',
    blurb: 'How a canvas edit becomes an atomic source write, and when Glide refuses one.',
    tile: 'shield',
    items: [
      { id: 'write-loop', label: 'Architecture & write loop' },
      { id: 'adapters', label: 'Framework adapters' },
      { id: 'tailwind', label: 'Tailwind rewriting' },
      { id: 'staged-edits', label: 'Staged edits & drag' },
    ],
  },
  {
    group: 'AI agents & MCP',
    href: '/docs/agents',
    blurb: 'Bundled agent skills, the 18 MCP tools and the component registry.',
    tile: 'mcp',
    items: [
      { id: 'skills', label: 'Agent skills' },
      { id: 'mcp-server', label: 'MCP server & 18 tools' },
      { id: 'registry', label: 'Component registry' },
    ],
  },
  {
    group: 'Configuration',
    href: '/docs/configuration',
    blurb: 'glide.config options, remote access allowlists and plugin settings.',
    tile: 'braces',
    items: [{ id: 'configuration', label: 'glide.config & remote access' }],
  },
  {
    group: 'Troubleshooting',
    href: '/docs/troubleshooting',
    blurb: 'Every error code Glide returns, what caused it and how to fix it.',
    tile: 'splice',
    items: [{ id: 'troubleshooting', label: 'Error codes & fixes' }],
  },
];

export interface StarterGuideLink {
  id: string;
  label: string;
  href: string;
  summary: string;
  tile: 'react' | 'nextjs' | 'vue' | 'svelte' | 'astro' | 'html' | 'tailwind' | 'mcp' | 'spark' | 'shield';
}

export const STARTER_GUIDES: StarterGuideLink[] = [
  {
    id: 'react',
    label: 'React + Vite + Tailwind v4 starter guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/react-vite-starter.md',
    summary: 'Wire glideSourceStamping() beside react(), make static and cn() JSX edits, edit @theme tokens, and check JSX boundaries.',
    tile: 'react',
  },
  {
    id: 'nextjs',
    label: 'Next.js + Tailwind v4 quick-test guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/nextjs-tailwind-v4.md',
    summary: 'Plugin-free App Router attach mode, @theme token edits, source-map checks, and UNMAPPED_SOURCE boundaries.',
    tile: 'nextjs',
  },
  {
    id: 'vue',
    label: 'Vue 3 + Vite starter guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/vue-starter.md',
    summary: 'Use glideSourceStamping() beside vue() in vite.config.ts, run a first SFC diff, and inspect template limits.',
    tile: 'vue',
  },
  {
    id: 'svelte',
    label: 'Svelte 5 & SvelteKit starter guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/svelte-starter.md',
    summary: 'Svelte 5 and SvelteKit sveltekit() setup, automatic +page.svelte route discovery, and template boundaries.',
    tile: 'svelte',
  },
  {
    id: 'astro',
    label: 'Astro starter guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/astro-starter.md',
    summary: 'Configure glideSourceStamping() under vite.plugins in astro.config.mjs with src/pages discovery.',
    tile: 'astro',
  },
  {
    id: 'html',
    label: 'Plain HTML + Vite starter guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/html-starter.md',
    summary: 'Framework-free Vite setup with static HTML editing, WATCH AST diffs, and template adapter guardrails.',
    tile: 'html',
  },
  {
    id: 'tailwind-v3',
    label: 'Tailwind CSS v3 starter guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/tailwind-v3-starter.md',
    summary: 'Configure tailwind.config.* custom theme tokens, run first Tailwind v3 WATCH AST diffs, and check v3 vs. v4 boundaries.',
    tile: 'tailwind',
  },
  {
    id: 'mcp',
    label: 'MCP agent workflows guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/mcp-workflows.md',
    summary: 'Connect Claude Code, Cursor, Codex CLI, and Windsurf over stdio MCP and verify shared canvas undo.',
    tile: 'mcp',
  },
  {
    id: 'animations',
    label: 'CSS animations & Live Preview guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/animations.md',
    summary: 'See the seven presets and three triggers, add a first animation in five steps, and fix one that is not moving.',
    tile: 'spark',
  },
  {
    id: 'remote-access',
    label: 'Remote access, Docker, WSL2 & LAN guide',
    href: 'https://github.com/SrivarsanK/Glide/blob/main/docs/guides/remote-access.md',
    summary: 'Set remoteAccess hosts and origins for containers, WSL2, LAN devices, and local HTTPS, and fix 403 errors.',
    tile: 'shield',
  },
];

export const PACKAGE_MANAGERS = [
  { id: 'npm', label: 'npm', cmd: 'npm install -D @srivarsank/glide' },
  { id: 'pnpm', label: 'pnpm', cmd: 'pnpm add -D @srivarsank/glide' },
  { id: 'yarn', label: 'yarn', cmd: 'yarn add -D @srivarsank/glide' },
  { id: 'bun', label: 'bun', cmd: 'bun add -d @srivarsank/glide' },
];

export const GLIDE_CONFIG_EXAMPLE = `{
  "port": 7777,
  "targetPort": 5173,
  "historyLimit": 100,
  "snapThresholdPx": 4,
  "defaultViewport": {
    "width": 1440,
    "height": 1024
  }
}`;

export const REMOTE_ACCESS_EXAMPLE = `{
  "remoteAccess": {
    "bindAddress": "0.0.0.0",
    "allowedHosts": ["dev.internal:5173"],
    "allowedOrigins": ["http://dev.internal:5173"]
  }
}`;

export const GITHUB_PACKAGES_NPMRC = `@srivarsank:registry=https://npm.pkg.github.com`;

export const PLUGIN_OPTIONS_EXAMPLE = `import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';

// Keep source stamping active while serving the editor via standalone \`npx @srivarsank/glide\`
export default defineConfig({
  plugins: [react(), glideSourceStamping({ editor: false })],
});`;

export const REGISTRY_EXAMPLE = `{
  "framework": "react",
  "buckets": [
    {
      "name": "Card",
      "file": "/src/components/Card.tsx",
      "exportType": "named",
      "line": 12,
      "elements": [
        { "id": "src/Card.tsx:13:4", "tagName": "div", "isRoot": true, "classNames": ["card"] },
        { "id": "src/Card.tsx:14:6", "tagName": "h2", "isRoot": false }
      ],
      "cssFiles": ["/src/components/Card.module.css"]
    }
  ]
}`;

export const ARCHITECTURE_PARTS = [
  {
    part: 'Vite plugin',
    role: 'Stamps elements with data-gl-source, injects bridge, serves editor at /__glide/',
    location: 'packages/vite-plugin',
  },
  {
    part: 'Bridge',
    role: 'Freezes settled artboards in Design mode, reports selection/styles, and resolves React owner stacks when unstamped',
    location: 'packages/core',
  },
  {
    part: 'Editor',
    role: 'Hybrid Studio UI (40px topbar with 55 Figma presets & Light/Dark toggle, 42px 8-bit icon rail with 24x24 pixel-stepped SVGs, artboards, Live Preview, Layers, Assets, Design/Code/Tokens tabs, WATCH AST drawer, Changelog & npm Updater) on 127.0.0.1',
    location: 'packages/overlay',
  },
  {
    part: 'Server',
    role: 'Authenticated WebSocket hub, file watcher, atomic transactions, multi-file undo, asset preview/upload, and 18-tool MCP server',
    location: 'packages/server',
  },
  {
    part: 'Writers',
    role: 'AST and exact-position source writers for JSX, Vue, Svelte, Astro, HTML, theme tokens, and CSS animations',
    location: 'packages/ast-writer, packages/adapters/*',
  },
];

export const ADAPTER_SPECS = [
  {
    framework: 'React / JSX / TSX (Vite & Next.js)',
    engine: 'recast + @babel/parser',
    supported:
      'Static className, cn/clsx/local or cross-file cva/template literals (plus opt-in shared cva base scope), inline style, literal text, literal attributes, retag, CSS animations, effects, SVG shapes/pen, clipboard paste, plus insert, delete, duplicate, move, group, ungroup, arrange, extract, pasteboard.',
    refused:
      'className from {...spread} or trailing cva spreads, conditional or runtime cva classes that override the edit, out-of-root/node_modules cva definitions, moves across lexical scopes, Next.js component call sites (UNMAPPED_SOURCE).',
  },
  {
    framework: 'Vue SFC (.vue)',
    engine: '@vue/compiler-sfc',
    supported:
      'Static class, static style, single literal text segment, static attributes, retag, plus insert, delete, and move, plus automatic Nuxt file-based pages/ route discovery. Leaves <script> and <style> untouched.',
    refused: ':class, :style, v-bind, v-text/v-html, template preprocessors (Pug), moves across v-for/v-slot, group, duplicate, paste, pasteboard.',
  },
  {
    framework: 'Svelte (.svelte)',
    engine: 'svelte/compiler (re-parsed after every edit)',
    supported:
      'Static class, static style, single literal text segment, static attributes, retag, plus insert, delete, and move, with first-class SvelteKit detection and automatic src/routes/**/+page.svelte and +page@*.svelte route discovery.',
    refused: 'Dynamic class="a {b}", {...spread}, styling component tags (<Card>), moves across {#each}/{#await}, group, duplicate, paste, pasteboard.',
  },
  {
    framework: 'Astro (.astro)',
    engine: 'Exact-position opening tag scanner',
    supported: 'Static class, static style, pure literal text, static attributes, retag, plus insert, delete, and move, with automatic src/pages discovery for .astro, .md, .mdx, and .html pages. Frontmatter, <script>, and <style> stay intact.',
    refused: 'class:list, class={...}, style={{...}}, set:html, {...spread}, Astro expressions, styling components, group, duplicate, paste, pasteboard.',
  },
  {
    framework: 'Plain HTML (.html)',
    engine: 'Exact-position opening tag scanner',
    supported: 'Static class, static style, pure literal text, static attributes, retag, plus insert, delete, and move inside <body> (framework-free projects only).',
    refused: '<html>/<head>/<body> tags, children inside void elements (<img>) or <textarea>/<title>, group, duplicate, paste, pasteboard.',
  },
];

export const TAILWIND_PREFIXES = [
  { prop: 'Background', prefix: 'bg-', oldToken: 'bg-white', nextToken: 'bg-slate-900' },
  { prop: 'Text color', prefix: 'text-', oldToken: 'text-gray-800', nextToken: 'text-sky-400' },
  { prop: 'Typography (Family, Weight, Leading, Tracking)', prefix: 'font-, leading-, tracking-', oldToken: 'font-sans font-light leading-6', nextToken: 'font-mono font-bold leading-[1.4] tracking-tight' },
  { prop: 'Width / Height', prefix: 'w-, h-', oldToken: 'w-full', nextToken: 'w-[360px]' },
  { prop: 'Padding', prefix: 'p-, px-, py-', oldToken: 'p-4', nextToken: 'p-6' },
  { prop: 'Margin', prefix: 'm-, mx-, my-', oldToken: 'mb-2', nextToken: 'mx-auto mb-4' },
  { prop: 'Gap', prefix: 'gap-, gap-x-, gap-y-', oldToken: 'gap-2', nextToken: 'gap-x-4 gap-y-2' },
  { prop: 'Layout (Flex Wrap, Overflow, Z-index)', prefix: 'flex-, overflow-, z-', oldToken: 'flex-nowrap z-10', nextToken: 'flex-wrap overflow-hidden z-30' },
  { prop: 'Radius', prefix: 'rounded-', oldToken: 'rounded-md', nextToken: 'rounded-xl' },
  { prop: 'Inside / Outside Stroke', prefix: 'border-, outline-', oldToken: 'border-gray-200', nextToken: 'outline-2 outline-sky-400' },
  { prop: 'Shadow, Blur & Rotate', prefix: 'shadow-, blur-, backdrop-blur-, rotate-', oldToken: 'shadow-sm', nextToken: 'shadow-2xl backdrop-blur-md' },
  { prop: 'CSS Animation', prefix: 'motion-safe:animate-', oldToken: '—', nextToken: 'motion-safe:animate-glide-fade' },
];

export const SHORTCUT_GROUPS = [
  {
    title: 'Tools',
    rows: [
      ['V', 'Select'],
      ['H', 'Hand / Pan'],
      ['F or A', 'Frame'],
      ['R', 'Rectangle'],
      ['O', 'Ellipse'],
      ['T', 'Text'],
      ['L / Shift L', 'Line / Arrow'],
      ['P', 'Pen (straight path)'],
      ['C', 'Comment / Agent request'],
      ['E', 'Reactions (1–8)'],
    ],
  },
  {
    title: 'Editing',
    rows: [
      ['Ctrl Z', 'Undo'],
      ['Ctrl Shift Z / Ctrl Y', 'Redo'],
      ['Ctrl C / Ctrl V', 'Copy / paste (JSX, SVG, images)'],
      ['Ctrl D', 'Duplicate'],
      ['Delete / Backspace', 'Delete'],
      ['Ctrl G / Ctrl Shift G', 'Group / ungroup'],
      ['] / [', 'Front / back (selected)'],
      ['Ctrl ] / Ctrl [', 'Forward / backward'],
      ['Arrows (+ Shift)', 'Nudge 1 px (10 px)'],
      ['Ctrl + click', 'Select behind stacked layers'],
    ],
  },
  {
    title: 'View & panels',
    rows: [
      ['Ctrl 0 / Shift 1', 'Fit frame to screen'],
      ['Shift 2', 'Fit selection'],
      ['Ctrl 1', 'Zoom to 100%'],
      ['[ / ]', 'Toggle left / right panel'],
      ['\\', 'Toggle both panels'],
      ['D', 'Toggle WATCH AST diff drawer'],
      ['Shift G', 'Toggle grid overlay'],
      ['Ctrl ;', 'Toggle rulers & guides'],
      ['Ctrl Alt H', 'History panel'],
      ['Ctrl Alt A', 'Asset board'],
      ['Ctrl Alt C', 'Read-only Code panel'],
      ['Ctrl E', 'Export PNG / JPG'],
      ['?', 'Keyboard shortcuts dialog'],
      ['Esc', 'Cancel or deselect'],
    ],
  },
];

export const BUNDLED_SKILLS = [
  {
    name: 'glide',
    purpose: 'Find stamped elements, edit source without breaking canvas editability, preserve pasteboard drafts and CSS animations, and explain refused edits.',
  },
  {
    name: 'glide-component-segregator',
    purpose: 'Look up components by name, file, or substring in glide-components.json via query-components.mjs (--list, --name, --search, --file, --json).',
  },
  {
    name: 'glide-setup',
    purpose: 'Install @srivarsank/glide for Vite, Astro, or Next.js, verify Node >= 22.22.0, configs, Next.js attach mode, and .gitignore with verify-setup.mjs (--cwd, --json, --help), and troubleshoot disconnects.',
  },
];

export interface McpToolDoc {
  name: string;
  kind: 'Read' | 'Edit' | 'Structure';
  params: string;
  summary: string;
}

export const MCP_TOOL_CATALOG: McpToolDoc[] = [
  { name: 'get_guide', kind: 'Read', params: '—', summary: 'Returns Glide authoring conventions to keep markup canvas-editable. Call once per session.' },
  { name: 'get_project_info', kind: 'Read', params: '—', summary: 'Framework, meta-framework, Tailwind version, entry file, and routes of the active project.' },
  { name: 'get_selection', kind: 'Read', params: '—', summary: 'Currently selected canvas elements with source refs (file:line:col) and computed styles.' },
  { name: 'capture_screenshot', kind: 'Read', params: 'source?, scale?', summary: 'Captures a resting-state PNG (max 1568 px) of one element or the visible page from Design mode.' },
  { name: 'inspect_element', kind: 'Read', params: 'source', summary: 'Returns live tag, classes, bounding box in page pixels, computed styles, and child count.' },
  { name: 'get_requests', kind: 'Read', params: '—', summary: 'Lists open user requests pinned to elements on the canvas (including detached status if removed).' },
  { name: 'resolve_request', kind: 'Edit', params: 'id, note?', summary: 'Marks a pinned canvas request complete and displays your one-line note on its pin.' },
  { name: 'get_tree', kind: 'Read', params: 'file', summary: 'Element tree of one relative source file with each element reference.' },
  { name: 'get_source', kind: 'Read', params: 'source', summary: 'Exact element source (or 20-line template excerpt) and SHA-256 expectedDigest for safe writes.' },
  { name: 'update_styles', kind: 'Edit', params: 'source, styles, breakpoint?, state?, expectedDigest?', summary: 'Write camelCase CSS properties as Tailwind tokens or inline styles while preserving variants.' },
  { name: 'set_text', kind: 'Edit', params: 'source, text, expectedDigest?', summary: 'Replace literal text of one element.' },
  { name: 'set_attribute', kind: 'Edit', params: 'source, name, value, expectedDigest?', summary: 'Set or remove literal HTML attributes (href, target, rel, id, popover, aria-*, etc.).' },
  { name: 'retag', kind: 'Edit', params: 'source, tag, attributes?, expectedDigest?', summary: 'Change HTML tag (e.g. div -> a with href or button with popoverTarget) with HTML validation.' },
  { name: 'insert_markup', kind: 'Structure', params: 'source, markup, sibling?, position?, expectedDigest?', summary: 'Insert a static JSX element tree inside source (before/after sibling or last).' },
  { name: 'duplicate_element', kind: 'Structure', params: 'source, expectedDigest?', summary: 'Duplicate one JSX element right after itself.' },
  { name: 'move_element', kind: 'Structure', params: 'source, parent, sibling?, position?, expectedDigest?', summary: 'Move one element into a parent in the same file.' },
  { name: 'extract_component', kind: 'Structure', params: 'source, name, expectedDigest?', summary: 'Extract a self-contained JSX subtree into a PascalCase component above the caller.' },
  { name: 'delete_element', kind: 'Structure', params: 'source, expectedDigest?', summary: 'Delete one element and its children from source (undoable on canvas).' },
];

export const TROUBLESHOOTING_ROWS = [
  {
    id: 'stale-digest',
    code: 'STALE_DIGEST',
    cause: 'The file changed on disk (via IDE or agent) after the element was selected.',
    fix: 'Re-select the element on the canvas, or call get_source again before the next MCP write.',
  },
  {
    id: 'stale-node',
    code: 'STALE_NODE',
    cause: 'The JSX element content hash no longer matches the stamped node.',
    fix: 'Let HMR settle and re-select the target element.',
  },
  {
    id: 'unmapped-source',
    code: 'UNMAPPED_SOURCE',
    cause: 'In Next.js owner-stack mode, the target is a component call site (like <Card>) or the dev source map is stale.',
    fix: 'Edit inside the component’s own source file, or re-select after HMR finishes.',
  },
  {
    id: 'unsupported-operation',
    code: 'UNSUPPORTED_OPERATION',
    cause: 'Target uses computed classes (:class, class:list, {...spread}), expressions, a JS animation library (Framer Motion, GSAP), or a JSX-only edit in a template file.',
    fix: 'Edit that binding directly in source; keep static classes and CSS animations literal where canvas editing is desired.',
  },
  {
    id: 'animations-paused',
    code: 'Animations look paused on canvas',
    cause: 'Design mode intentionally freezes settled artboards (entrances finish at opacity: 1; loops and timers pause) for crisp selection and screenshots.',
    fix: 'Click Live in the 40px topbar (or Pop out, or Play in the Animation section) to watch live motion, scroll parallax, and interactions.',
  },
  {
    id: 'no-editor-line',
    code: 'No [Glide] Editor: line',
    cause: 'glideSourceStamping() is missing from the active Vite/Astro config or imported as { glide }.',
    fix: "Import { glideSourceStamping } from '@srivarsank/glide/vite-plugin', append it to plugins, and restart dev server.",
  },
  {
    id: 'properties-disabled',
    code: 'Select works, properties disabled',
    cause: 'Dev server was not restarted after adding the plugin, or a Next.js page is running a production build without owner stacks.',
    fix: 'Restart npm run dev and reload http://127.0.0.1:5173/__glide/ (or attach npx @srivarsank/glide 3000 to Next.js dev).',
  },
  {
    id: 'disconnected',
    code: 'Editor says Disconnected',
    cause: 'Opened from an untrusted host or origin rather than the printed loopback URL.',
    fix: 'Open the printed http://127.0.0.1:<port>/__glide/ URL, or configure remoteAccess in glide.config.json.',
  },
];
