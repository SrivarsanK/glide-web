import { FAQ_ITEMS } from './frameworks';

// Every answer below is drawn from the docs data, the docs pages, or the Glide release
// and security notes; keep it that way when adding questions.
export interface FaqEntry {
  id: string;
  q: string;
  a: string;
  cmd?: string;
  link?: { href: string; label: string };
}

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqEntry[];
}

// The home-page FAQ items are reused verbatim so both pages stay in step.
const home = (id: string): FaqEntry => {
  const item = FAQ_ITEMS.find((f) => f.id === id);
  if (!item) throw new Error(`Unknown home FAQ id: ${id}`);
  return { id: item.id, q: item.question, a: item.answer, cmd: item.codeHint };
};

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'basics',
    title: 'The basics',
    items: [
      {
        id: 'what-is-glide',
        q: 'What is Glide?',
        a: 'Glide is a free, open-source visual editor that runs on top of your own app while it is in development. You click, drag and restyle elements on a canvas, and every change is written straight into your source files as a small, exact edit. There is no separate design file to keep in sync.',
        link: { href: '/about', label: 'Read the story' },
      },
      {
        id: 'who-is-it-for',
        q: 'Who is Glide for?',
        a: 'Frontend developers and UI designers working on React, Vue, Svelte, Astro, HTML or Next.js projects who want to adjust layout and styling visually while the codebase stays the source of truth.',
      },
      {
        id: 'vs-design-tools',
        q: 'How is Glide different from a design tool like Figma?',
        a: 'Design tools keep their own copy of your product, and someone later rebuilds it in code. Glide has no copy: it edits the code you already ship, so the canvas shows your real app and nothing has to be handed off or translated.',
        link: { href: '/vs/figma', label: 'Compare Glide vs Figma handoff' },
      },
      {
        id: 'vs-onlook',
        q: 'How is Glide different from Onlook?',
        a: 'Glide runs as a zero-account Apache-2.0 devDependency hosted inside your own Vite 6–8 server at /__glide/ (or plugin-free on Next.js), supports five Vite frameworks (React, Vue, Svelte, Astro, HTML) plus Next.js, uses splice-only AST diffs with SHA-256 STALE_DIGEST guards, and connects your own coding agent via 18 stdio MCP tools rather than a built-in AI chat studio.',
        link: { href: '/vs/onlook', label: 'Read Glide vs Onlook' },
      },
      {
        id: 'vs-ai-builders',
        q: 'How is Glide different from v0, Lovable, or Bolt?',
        a: 'Prompt-first AI builders scaffold 0-to-1 prototypes by regenerating code from chat prompts. Glide edits existing local Vite and Next.js repositories deterministically with zero LLM tokens: dragging, resizing, or swapping a color splices only the targeted token while preserving formatting, comments, and Tailwind variants.',
        link: { href: '/vs/ai-builders', label: 'Compare Glide vs v0, Lovable & Bolt' },
      },
      {
        id: 'need-ai',
        q: 'Do I need an AI assistant to use Glide?',
        a: 'No. Glide is a complete visual editor on its own. AI agents are optional: if you use Claude Code, Cursor, Codex or Antigravity, you can connect them over MCP so they can see and edit what you select.',
      },
      home('open-source'),
    ],
  },
  {
    id: 'setup',
    title: 'Setup & compatibility',
    items: [
      {
        id: 'requirements',
        q: 'What do I need to run Glide?',
        a: 'Node.js 22.22 or newer, and either a Vite 6, 7 or 8 project or a Next.js dev server. Glide runs on Windows, macOS and Linux.',
      },
      {
        id: 'how-to-install',
        q: 'How do I install it?',
        a: 'Add it as a devDependency with npm, pnpm, yarn or bun, append glideSourceStamping() to your Vite or Astro plugins, start your dev server and open the /__glide/ URL it prints. Next.js needs no plugin. Every command is on the Install page.',
        cmd: 'npm install -D @srivarsank/glide',
        link: { href: '/install', label: 'Open the Install page' },
      },
      home('frameworks'),
      {
        id: 'nextjs',
        q: 'How does Glide work with Next.js?',
        a: 'Run the standalone command next to your Next.js dev server. Glide finds the source of each element through React owner stacks and dev source maps, so no Vite plugin is needed. It edits elements inside a component’s own file; selecting a component call site such as <Card> returns UNMAPPED_SOURCE.',
        cmd: 'npx @srivarsank/glide 3000',
      },
      {
        id: 'sveltekit',
        q: 'Does it work with SvelteKit?',
        a: 'Yes. SvelteKit is detected as a first-class meta-framework on Vite: add glideSourceStamping() beside sveltekit() from @sveltejs/kit/vite in vite.config, and Glide automatically discovers src/routes/**/+page.svelte routes.',
      },
      {
        id: 'webpack',
        q: 'What about Create React App or a plain webpack setup?',
        a: 'Plain webpack projects are not supported. Glide needs either Vite, which stamps each element with its source location, or a Next.js dev server, which exposes React owner stacks.',
      },
      {
        id: 'tailwind',
        q: 'Do I need Tailwind CSS?',
        a: 'No. With Tailwind v3 or v4, Glide writes utility classes and keeps your variants and theme tokens. Without Tailwind, style edits are written as inline styles. Glide does not rewrite rules inside CSS Modules or CSS-in-JS.',
      },
      {
        id: 'tailwind-v4-shadcn-cva',
        q: 'Does Glide work with Tailwind v4 @theme, shadcn/ui CSS variables, cn(), and cva()?',
        a: 'Yes. In JSX, Glide edits classes natively inside cn(...), clsx(...), local or cross-file cva(...) variants, and static template literals, letting you choose single usage, component definition, a specific cva variant, or an explicit opt-in shared cva base (while keeping node_modules definitions read-only). The right inspector Tokens tab edits Tailwind v3/v4 @theme tokens, font families, and shadcn CSS variables directly on disk.',
        link: { href: '/docs/editing#tailwind', label: 'Read Tailwind rewriting rules' },
      },
      {
        id: 'custom-port',
        q: 'My app does not run on port 5173. How do I point Glide at it?',
        a: 'Pass the port to the standalone command, for example 4321, or set targetPort in glide.config.json.',
        cmd: 'npx @srivarsank/glide 4321',
        link: { href: '/docs/configuration#configuration', label: 'Configuration options' },
      },
      {
        id: 'remote',
        q: 'Can I run Glide on a remote machine, VM or container?',
        a: 'Yes. By default Glide only accepts its loopback address. Add a remoteAccess block to glide.config.json with the bind address and the hosts and origins you trust.',
        link: { href: '/docs/configuration#configuration', label: 'remoteAccess example' },
      },
      home('prod-bundle'),
      {
        id: 'uninstall',
        q: 'How do I remove Glide?',
        a: 'Delete the glideSourceStamping() line from your config, uninstall the package and delete glide-components.json. If you parked elements on the pasteboard, remove those {false && …} drafts too. Glide never ships to production, so there is nothing else to clean up.',
      },
    ],
  },
  {
    id: 'editing',
    title: 'Editing & your code',
    items: [
      {
        id: 'what-happens-on-edit',
        q: 'What exactly happens when I change something on the canvas?',
        a: 'Glide sends one transaction with the element’s file, line and column plus a SHA-256 fingerprint of the file. The server checks the fingerprint, changes only the targeted token in memory, writes a temp file, checks again and swaps it in atomically. Your dev server’s hot reload then updates the canvas.',
        link: { href: '/docs/editing#write-loop', label: 'The write loop, step by step' },
      },
      home('formatting'),
      {
        id: 'staged-vs-instant',
        q: 'Does every change save to disk immediately?',
        a: 'Your choice. Staged mode, the default on a fresh install, collects changes with a Before / After toggle until you click Apply, then writes them as one all-or-nothing batch. Instant mode saves each change after a short settle delay.',
        link: { href: '/docs/editing#staged-edits', label: 'Staged and Instant modes' },
      },
      {
        id: 'ide-at-same-time',
        q: 'Can I keep editing in my code editor while Glide is open?',
        a: 'Yes. Glide watches your files and updates the canvas when they change. If a file changed after you selected an element, Glide refuses the write with STALE_DIGEST instead of overwriting your work; re-select the element and carry on.',
      },
      {
        id: 'undo',
        q: 'Can I undo a change?',
        a: 'Yes. Ctrl Z and Ctrl Shift Z undo and redo, including edits that touched several files, and the History panel (Ctrl Alt H) lists recent writes.',
      },
      home('refusals'),
      {
        id: 'data-gl-source',
        q: 'What is the data-gl-source attribute in my dev build?',
        a: 'In development, glideSourceStamping() tags each rendered element with the file, line and column it came from, so Glide knows exactly what to edit. It exists only in development; production builds contain none.',
      },
      home('pasteboard'),
      {
        id: 'components-json',
        q: 'What is glide-components.json, and should I commit it?',
        a: 'It is an index of every component in your repo that Glide refreshes within 300 ms of a change, so agents can look components up without scanning the whole project. It is generated, so add it to .gitignore.',
        cmd: 'glide-components.json',
      },
      {
        id: 'git-pr',
        q: 'Can I commit or open a pull request from Glide?',
        a: 'Yes. Branch mode can commit, push and open a pull request without leaving the editor.',
      },
    ],
  },
  {
    id: 'workspace',
    title: 'Canvas & design',
    items: [
      home('frozen-live-preview'),
      {
        id: 'responsive',
        q: 'Can I design for tablet and mobile?',
        a: 'Yes. Turn on Breakpoints to edit desktop, tablet and mobile side by side. Edits made on a breakpoint go into that breakpoint’s Tailwind scope, such as md:, so the other sizes keep their styles.',
      },
      {
        id: 'multiple-pages',
        q: 'Can I see more than one page at once?',
        a: 'Yes. Open Pages from the 42px 8-bit icon rail (or use the route switcher in the 40px topbar) to add any route as its own artboard, each with its own preset size and light or dark color scheme. The arrangement is remembered per project and never written to your source.',
      },
      {
        id: 'states',
        q: 'Can I style hover, focus and pressed states?',
        a: 'Yes. The Interactions panel covers hover, focus and pressed states, transitions, links and popovers.',
      },
      {
        id: 'animations',
        q: 'Can I add animations?',
        a: 'Yes. The Animation section adds fade, slide, scale and blur presets that play on enter, when scrolled into view, or on loop. They are written as CSS keyframes into Tailwind v4 @theme, tailwind.config or plain CSS, always with a reduced-motion guard. Animations driven by JavaScript libraries such as Framer Motion or GSAP are detected and left read-only.',
      },
      {
        id: 'theme',
        q: 'Can I change design tokens?',
        a: 'Yes. Switch to the Tokens tab in the right inspector (Design | Code | Tokens) to edit Tailwind v3 and v4 @theme values, fonts, and shadcn CSS variables.',
      },
      {
        id: 'assets',
        q: 'How do I add images and icons?',
        a: 'Open the Assets board from the 42px 8-bit rail (or Ctrl Alt A) to browse public/, static/ and src/assets/, check Used-In badges, upload files, and insert, replace or drag an image onto any artboard. You can also paste images, SVG and JSX straight from your clipboard.',
      },
      {
        id: 'see-code',
        q: 'Can I see the code for what I selected?',
        a: 'Yes. Switch to the Code tab in the inspector (Ctrl Alt C or the Code icon on the left rail) to view the selected element’s exact source span, read-only, with Copy and Open in editor, or press D to toggle the WATCH AST diff drawer.',
      },
      {
        id: 'export',
        q: 'Can I export a design as an image?',
        a: 'Yes. Ctrl E opens export to PNG or JPG.',
      },
      {
        id: 'shortcuts',
        q: 'Are there keyboard shortcuts?',
        a: 'Plenty. V selects, H pans, F draws a frame, T adds text, P draws a pen path, D toggles the WATCH AST diff drawer, arrows nudge by 1 px (10 px with Shift), Ctrl G groups, Ctrl 0 fits the canvas to the screen, and ? opens the shortcuts dialog.',
        link: { href: '/docs/workspace#shortcuts', label: 'Every shortcut' },
      },
    ],
  },
  {
    id: 'agents',
    title: 'AI agents & MCP',
    items: [
      home('agents-mcp'),
      {
        id: 'built-in-ai',
        q: 'Does Glide have its own AI, or need an API key?',
        a: 'No. Glide has no built-in AI and needs no API key. It gives the agent you already use a precise view of your canvas through MCP.',
      },
      {
        id: 'which-agents',
        q: 'Which agents work with Glide?',
        a: 'Any agent that speaks MCP. One command configures Claude Code, Cursor and VS Code; Codex uses codex mcp add. The setup prompts also work in Antigravity, Windsurf and Copilot.',
        cmd: 'codex mcp add glide -- npx -y @srivarsank/glide mcp',
        link: { href: '/install#agent-setup', label: 'Agent setup commands' },
      },
      {
        id: 'pin-requests',
        q: 'How do I ask my agent about a specific element?',
        a: 'Press C and pin a request to the element on the canvas. Your agent reads open requests with get_requests, makes the change, and marks the pin done with resolve_request.',
      },
      {
        id: 'agent-safety',
        q: 'Are agent edits as safe as my own?',
        a: 'Yes. Agent edits made through Glide go through the same transaction server as canvas edits: the file fingerprint is checked, unsafe edits are refused, and every write joins the canvas undo history.',
      },
      {
        id: 'claude-code-mcp-workflow',
        q: 'How does Claude Code or Cursor see what I selected in Glide on localhost?',
        a: 'Run npx -y @srivarsank/glide mcp install --agent all from your project root to register the 18-tool stdio MCP server. Select an element on a frozen artboard or press C to pin a request; your agent calls get_selection, get_requests, inspect_element, and capture_screenshot (1568px resting-state PNG), then writes SHA-256 verified edits that join your canvas Ctrl Z undo stack.',
        cmd: 'npx -y @srivarsank/glide mcp install --agent all',
        link: { href: '/for/claude-code-mcp', label: 'Open the Claude Code & MCP guide' },
      },
      {
        id: 'skills',
        q: 'What do the bundled agent skills do?',
        a: 'glide teaches agents to find stamped elements and edit without breaking canvas editability, glide-component-segregator looks components up by name in glide-components.json, and glide-setup installs Glide, verifies the setup and troubleshoots disconnects. They are opt-in.',
        cmd: 'npx -y @srivarsank/glide install-skills --agent all',
        link: { href: '/docs/agents#skills', label: 'Skills and all 18 MCP tools' },
      },
    ],
  },
  {
    id: 'security',
    title: 'Security & privacy',
    items: [
      {
        id: 'privacy',
        q: 'Does Glide send my code anywhere?',
        a: 'No. Glide runs on your machine inside your own dev server. There are no accounts, no cloud sync and no telemetry.',
      },
      home('loopback'),
      {
        id: 'page-scripts',
        q: 'Could a script in my app trigger writes to disk?',
        a: 'No. Your app runs on a different origin from the editor, so its scripts cannot reach the editor session. Edits that start inside the page, such as inline text or a drag, are always staged for you to approve, even in Instant mode.',
      },
      {
        id: 'write-scope',
        q: 'Can Glide write outside my project?',
        a: 'No. Every write is checked against the session token and your workspace boundary before anything touches disk.',
      },
      {
        id: 'mcp-auth',
        q: 'Is the MCP endpoint protected?',
        a: 'Yes. It requires a bearer token stored in a file only your user can read, and it refuses requests that carry a browser Origin header.',
      },
    ],
  },
  {
    id: 'troubleshooting',
    title: 'Troubleshooting',
    items: [
      {
        id: 'no-editor-line',
        q: 'My dev server does not print a [Glide] Editor: line.',
        a: 'glideSourceStamping() is missing from the active Vite or Astro config, or it was imported as { glide }. Import { glideSourceStamping } from @srivarsank/glide/vite-plugin, add it to plugins and restart the dev server.',
      },
      {
        id: 'properties-disabled',
        q: 'I can select elements but the properties are disabled.',
        a: 'The dev server was not restarted after adding the plugin, or a Next.js page is running a production build without owner stacks. Restart npm run dev and reload the /__glide/ URL, or attach the standalone command to your Next.js dev server.',
      },
      {
        id: 'disconnected',
        q: 'The editor says Disconnected.',
        a: 'It was opened from a host or origin Glide does not trust. Open the printed http://127.0.0.1:<port>/__glide/ URL, or configure remoteAccess in glide.config.json.',
      },
      {
        id: 'error-codes',
        q: 'Where can I look up an error code?',
        a: 'Every code Glide returns, with its cause and fix, is listed in the troubleshooting docs.',
        link: { href: '/docs/troubleshooting', label: 'Error codes & fixes' },
      },
    ],
  },
  {
    id: 'project',
    title: 'The project',
    items: [
      {
        id: 'who-makes-it',
        q: 'Who makes Glide?',
        a: 'Glide is designed and built by Srivarsan Kannan.',
        link: { href: '/about', label: 'How it started' },
      },
      {
        id: 'maintained',
        q: 'Is Glide actively maintained?',
        a: 'Yes. v3.2.1 shipped on 18 December 2026; main passes 108 Vitest suites (1,715 tests) plus Chromium acceptance checks across 23 contributors, and every release publishes to npm with Sigstore provenance and the Official MCP Registry.',
      },
      {
        id: 'commercial-use',
        q: 'Can I use Glide at work or on commercial projects?',
        a: 'Yes. The Apache 2.0 license allows commercial use, and Glide only runs during development, so none of it ships to your users.',
      },
      {
        id: 'contribute',
        q: 'How do I report a bug or contribute?',
        a: 'Open an issue or pull request on GitHub, join the Glide Discord community (https://discord.gg/P46f5ugPxv), or pick one of the open good first issues on /contributors; CONTRIBUTING.md explains the setup. You can also reach out from the Contact page.',
        link: { href: '/contributors', label: 'Contributors & good first issues' },
      },
      {
        id: 'changelog',
        q: 'Where can I see what changed between versions?',
        a: 'Each version has release notes on GitHub Releases, the repository keeps a CHANGELOG.md, and the editor footer includes a filterable Release Changelog dialog plus an npm Updater.',
        link: { href: 'https://github.com/SrivarsanK/Glide/releases', label: 'GitHub Releases' },
      },
    ],
  },
];
