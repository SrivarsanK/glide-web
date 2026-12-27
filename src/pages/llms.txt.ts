import type { APIRoute } from 'astro';
import { CONTRIBUTORS, CONTRIBUTION_STATS } from '../data/contributors';
import { STARTER_GUIDES } from '../data/docs';

const SITE = 'https://www.glidesrc.com';

export const GET: APIRoute = () => {
  const body = `# Glide (@srivarsank/glide v3.2.1)

> Glide is a free, open-source (Apache 2.0) local code-native visual editor for Vite 6–8 (React JSX/TSX, Vue, Svelte/SvelteKit, Astro, plain HTML) and Next.js dev servers (Node.js >= 22.22.0). Select elements on your running app and write splice-only atomic AST diffs directly to source with zero production bundle bytes and an 18-tool stdio MCP server.

## Licensing & Pricing
- Cost: $0 (free and open source under Apache License 2.0; commercial use allowed)
- Runtime model: Local-only inside your dev server (127.0.0.1); no accounts, no cloud sync, no telemetry, no built-in LLM or API key required
- Production impact: 0 bytes shipped to production builds (\`glideSourceStamping()\` is a dev-only no-op; Next.js owner stacks are dev-only)

## Quick Install
- Install devDependency: \`npm install -D @srivarsank/glide\`
- Vite / Astro plugin export: \`import { glideSourceStamping } from '@srivarsank/glide/vite-plugin';\`
- Editor URL (Vite): \`http://127.0.0.1:5173/__glide/\` (loopback origin isolation)
- Next.js dev server (plugin-free via React owner stacks): \`npx @srivarsank/glide 3000\`
- Install 3 bundled agent skills: \`npx -y @srivarsank/glide install-skills --agent all\`
- Register 18-tool MCP server (Claude Code, Cursor, VS Code): \`npx -y @srivarsank/glide mcp install --agent all\`
- Register MCP server (OpenAI Codex CLI): \`codex mcp add glide -- npx -y @srivarsank/glide mcp\`

## Verified Engineering & Safety Guarantees
- **ADR-001 (Source as single record):** No separate design file and no sidecar position JSON; workspace artboard layout and Layers lock/hide live strictly in editor \`localStorage\`.
- **ADR-002 (Splice-only AST writes):** Replaces only the targeted token (\`spliceChanges\`, not full file reprints), producing 0 reformats while preserving quotes, comments, and Tailwind \`md:\` / \`hover:\` variants. Package size reduced from 33 MB to 3.3 MB.
- **ADR-003 (Transactional SHA-256 writes):** Every transaction verifies file SHA-256 \`expectedDigest\` and JSX node hash (\`STALE_DIGEST\`, \`STALE_NODE\`), writes via temp file + atomic rename, and supports multi-file undo/rollback.
- **ADR-004 (Deterministic 0-byte refusal):** Dynamic bindings (\`{...spread}\`, ternaries, Vue \`:class\`, Svelte \`class:\`) and trailing spreads on \`cva()\` calls (enforced by strict \`PropOrigin\` Must-Flow analysis) refuse cleanly with \`UNSUPPORTED_OPERATION\` and 0 bytes written; static \`cn()\`, \`clsx()\`, local and cross-file \`cva()\` variants (with opt-in shared base scope), and template literals are supported natively, with \`.ts\`/\`.mts\`/\`.cts\` extension-based JSX dialect inference.
- **ADR-005 (Loopback origin isolation):** Editor shell serves on \`127.0.0.1\` while app previews load on \`localhost\` with \`Host\`/\`Origin\`/session-token checks; Live Preview frames are untrusted and preview-initiated edits are always staged.
- **ADR-008 (Zero-SDK 18-tool MCP bridge):** Native JSON-RPC MCP endpoint (\`/__glide/mcp\`, \`0600\` bearer token, rejects browser \`Origin\`) + \`npx -y @srivarsank/glide mcp\` stdio bridge, published in the Official MCP Registry (\`io.github.SrivarsanK/glide\`) and listed on Glama, plus 3 bundled skills (\`glide\`, \`glide-component-segregator\`, \`glide-setup\`) and \`glide-components.json\` updated within 300 ms.
- **Hybrid Studio & v3.2.1 release (2026-12-18):** Frozen artboards in Design mode + separate interactive Live Preview panel/pop-out, 40px topbar with 55 Figma frame presets, 42px 8-bit icon rail with 84 pixel-stepped 24x24 SVGs, compact Lucide bottom tool dock, \`Design | Code | Tokens\` tabs, Vite-native terminal UI (\`g + enter\`), and \`WATCH AST\` diff drawer (\`D\`). v3.2.0 shipped Batch G1 compiler hardening: cross-file \`cva()\` editing via path-gated \`createModuleResolver\` with explicit opt-in shared base scope (\`cva-base\`), strict \`PropOrigin\` Must-Flow and \`callSiteField\` analysis, \`.ts\`/\`.mts\`/\`.cts\` generics dialect inference, unified \`sourceKind()\`, atomic multi-file \`transformJSXTransaction\` with \`sideEffectDigests\`/\`requireDigest\`, read-only \`glide mcp status [--project <dir>] [--json]\` diagnostics (including JSONC \`.vscode/mcp.json\` support and live server ping without exposing bearer tokens), \`glama.json\`, CSS Color 4 \`lab()\`/\`lch()\`/\`oklch()\`, TOML (\`.toml\`) Code highlighting, and \`check-doc-versions.mjs\` flag validation. v3.2.1 patched focused Properties/Interactions/Animations live-refresh guards and cross-file queued transport remaps. Main passes 108 Vitest suites / 1,715 tests plus Chromium acceptance checks (\`artifact\`, \`consumer\`, \`hosted\`, \`freeze\`).

## Problem-to-Solution Routing
- Visually edit live React, Vue, Svelte, Astro, HTML, or Next.js Tailwind UI without DevTools refresh loss or file reformatting -> ${SITE}/ and ${SITE}/docs/editing
- Compare Glide against Onlook, Figma handoff, and prompt-first AI builders -> ${SITE}/vs
- Decide between Glide (local Vite/Next.js devDependency + splice-only AST + BYO MCP) and Onlook -> ${SITE}/vs/onlook
- Eliminate Figma-to-code handoff rebuild drift on an existing app -> ${SITE}/vs/figma
- Make 1-line deterministic Tailwind/AST edits on an existing codebase instead of full-file AI rewrites (v0, Lovable, Bolt) -> ${SITE}/vs/ai-builders
- Connect Claude Code, Cursor, Codex, or Antigravity to live canvas selection, 1568px screenshots, and atomic MCP source edits -> ${SITE}/for/claude-code-mcp and ${SITE}/docs/agents

## Comparisons & Workflows
- [Glide vs Onlook, Figma & AI Builders](${SITE}/vs): Side-by-side comparison hub of Glide's local splice-only AST visual editor and 18-tool MCP bridge against Onlook, Figma handoff, and v0, Lovable, and Bolt, including when each tool fits better
- [Glide vs Onlook](${SITE}/vs/onlook): Architectural comparison of Glide and Onlook covering Vite /__glide/ devDependency, React/Vue/Svelte/Astro/HTML + Next.js, splice-only AST diffs, STALE_DIGEST safety, and 18 stdio MCP tools
- [Glide vs Figma Handoff](${SITE}/vs/figma): Compare separate Figma vector handoff against editing your running Vite or Next.js app directly with 55 frame presets, synced breakpoints, Tokens tab, and atomic Tailwind diffs
- [Glide vs v0, Lovable & Bolt](${SITE}/vs/ai-builders): Compare prompt-first AI UI builders against Glide's deterministic zero-token visual edits and 18-tool MCP bridge on existing React, Vue, Svelte, Astro, and Next.js repos
- [Glide for Claude Code, Cursor & Codex (MCP)](${SITE}/for/claude-code-mcp): Give AI coding agents eyes on your live UI with frozen artboards, element-pinned requests, 1568px resting screenshots, and SHA-256 verified AST writes over 18 MCP tools

## Documentation & Core Pages
- [Home](${SITE}/): 64s v3.1 narrated launch film, Hybrid Studio captures, interactive Tailwind AST diff preview, safety pipeline simulator, and FAQ
- [Install](${SITE}/install): npm/pnpm/yarn/bun, Vite, Astro, SvelteKit, and plugin-free Next.js setup, starter guide links, agent skills, MCP setup for Claude Code, Cursor, VS Code, and Codex, AI setup prompts, standalone proxy, and GitHub Packages
- [Documentation](${SITE}/docs): Topic index across workspace, editing and safety, AI agents and MCP, configuration, troubleshooting, and GitHub starter guides + showcase
- [Visual Workspace](${SITE}/docs/workspace): Hybrid Studio 40px topbar, 55 Figma frame presets, 42px 8-bit icon rail, frozen artboards, Live Preview, layers, CSS animations, effects, Assets board (ICO/AVIF/SVG/PNG/JPG/WebP), Design/Code/Tokens tabs (JSON/JSONC/YAML/TOML/MDX highlighting, lab/lch/oklab/oklch/hwb/srgb/display-p3/srgb-linear/angle colors, line-height unit preservation), WATCH AST drawer, Changelog/Updater footer, and shortcuts
- [Editing & Safety](${SITE}/docs/editing): AST write loop, SHA-256 digest & sideEffectDigests & node hash gates, framework adapter refusal matrix (incl. Nuxt & SvelteKit routes), surgical Tailwind rewriting (typography + gap-x/mx/my + flex-wrap/overflow/z-index), cross-file cva() & PropOrigin Must-Flow, and Staged vs Instant mode
- [AI Agents & MCP](${SITE}/docs/agents): 3 bundled skills, full catalog of 18 MCP tools, Official MCP Registry (\`io.github.SrivarsanK/glide\`), Glama listing, \`glide mcp status\` diagnostics, and the 300ms \`glide-components.json\` component registry (\`--list\`, \`--name\`, \`--search\`, \`--file\`, \`--json\`)
- [Configuration](${SITE}/docs/configuration): \`glide.config\` (\`.json\`/\`.ts\`/\`.mts\`/\`.cts\`/\`.js\`/\`.mjs\`/\`.cjs\`) options, invalid-config fallback warning, and \`remoteAccess\` host/origin allowlists
- [Troubleshooting](${SITE}/docs/troubleshooting): Complete error code reference (\`STALE_DIGEST\`, \`STALE_NODE\`, \`UNMAPPED_SOURCE\`, \`UNSUPPORTED_OPERATION\`) and fixes
- [FAQ](${SITE}/faq): Comprehensive Q&A on setup, frameworks, source integrity, security, MCP agents, and troubleshooting
- [About](${SITE}/about): Plain-language explanation of Glide, release timeline from first commit to v3.2.1, and creator background
- [Contributors](${SITE}/contributors): Verified directory of ${CONTRIBUTION_STATS.totalContributors} Glide contributors (${CONTRIBUTORS.map((c) => `${c.name} @${c.login}`).join(', ')}) categorized across Core & Architecture, Documentation & Guides, Agents & Skills, and Security & Trust, plus ${CONTRIBUTION_STATS.openGoodFirstIssues} open good first issues
- [Contact & Contribute](${SITE}/contact): Open-source contribution guide, creator setup & UI polish sprints, and maintainer links
- [Full LLM Technical Reference](${SITE}/llms-full.txt): Single-file technical reference with framework configs, adapter matrix, all 18 MCP tools, error codes, AI setup prompts, and complete FAQ

## Starter Guides, Showcase & Community Docs
${STARTER_GUIDES.map((g) => `- [${g.label}](${g.href}): ${g.summary}`).join('\n')}
- [Glide Edit Showcase](https://github.com/SrivarsanK/Glide/blob/main/docs/SHOWCASE.md): Verified before-and-after source diffs across JSX, cn(), Tailwind v4 @theme, and Vue SFCs
- [Community Help Channels](https://github.com/SrivarsanK/Glide/blob/main/docs/COMMUNITY.md): Support channels across Glide Discord and GitHub Discussions

## Contributors (${CONTRIBUTION_STATS.totalContributors} Verified, ${CONTRIBUTION_STATS.openGoodFirstIssues} Open Good First Issues)
- Directory: ${SITE}/contributors
${CONTRIBUTORS.map((c) => `- ${c.name} (@${c.login}, ${c.role}) — ${c.profileUrl}: ${c.contributions.map((item) => `${item.ref} (${item.title})`).join('; ')}`).join('\n')}

## Canonical Links
- Website: ${SITE}/
- Contributors: ${SITE}/contributors
- Discord Community: https://discord.gg/P46f5ugPxv
- GitHub Repository: https://github.com/SrivarsanK/Glide
- GitHub Discussions: https://github.com/SrivarsanK/Glide/discussions
- npm Package: https://www.npmjs.com/package/@srivarsank/glide
- Glama MCP Server Listing: https://glama.ai/mcp/servers/SrivarsanK/Glide
- Hashnode Publication: https://glidesrc.hashnode.dev/
- YouTube Walkthrough (2:22): https://www.youtube.com/watch?v=itpLGY9rQKU
- Contact: hello@glidesrc.com (${SITE}/contact)
- Support / Donate: https://buymeacoffee.com/srivarsank
- Maintainer: Srivarsan Kannan (https://srivarsank.github.io/, https://github.com/SrivarsanK, https://www.linkedin.com/in/ksrivarsan/, https://x.com/KSrivarsan, https://www.youtube.com/@KSrivarsan, https://dev.to/ksrivarsan, https://buymeacoffee.com/srivarsank)
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
