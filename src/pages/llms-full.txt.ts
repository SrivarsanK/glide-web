import type { APIRoute } from 'astro';
import {
  FRAMEWORK_SETUPS,
  GLIDE_INSTALL_PROMPT,
  GLIDE_SKILLS_PROMPT,
} from '../data/frameworks';
import {
  ARCHITECTURE_PARTS,
  ADAPTER_SPECS,
  TAILWIND_PREFIXES,
  BUNDLED_SKILLS,
  MCP_TOOL_CATALOG,
  STARTER_GUIDES,
  TROUBLESHOOTING_ROWS,
} from '../data/docs';
import { FAQ_GROUPS } from '../data/faq';
import {
  CONTRIBUTORS,
  CONTRIBUTOR_CATEGORIES,
  CONTRIBUTION_STATS,
  OPEN_STARTER_ISSUES,
} from '../data/contributors';

const SITE = 'https://www.glidesrc.com';

export const GET: APIRoute = () => {
  const sections: string[] = [
    '# Glide (@srivarsank/glide v3.2.1): Complete Technical Reference',
    '',
    '> Glide is a free, open-source (Apache 2.0) local code-native visual editor for Vite 6–8 (React JSX/TSX, Vue, Svelte/SvelteKit, Astro, plain HTML) and Next.js dev servers (Node.js >= 22.22.0). Select elements on your running app and write splice-only atomic AST diffs directly to source with zero production bundle bytes and an 18-tool stdio MCP server.',
    '',
    '## Licensing, Cost & Deployment Model',
    '- License: Apache License 2.0 (commercial use permitted; adapted third-party notices in THIRD_PARTY_NOTICES.md).',
    '- Price: $0 free, no paid tiers, no accounts, no cloud sync, no telemetry, no built-in LLM, no API key required.',
    '- Runtime: Local-only inside your dev server (Node.js >= 22.22.0; Windows, macOS, Linux).',
    '- Production bundle impact: 0 bytes (`glideSourceStamping()` is a dev-only no-op; Next.js React owner stacks are dev-only).',
    '- Canonical URLs:',
    `  - Website: ${SITE}/`,
    `  - Contributors: ${SITE}/contributors`,
    '  - GitHub: https://github.com/SrivarsanK/Glide',
    '  - Discussions: https://github.com/SrivarsanK/Glide/discussions',
    '  - Discord Community: https://discord.gg/P46f5ugPxv',
    '  - npm: https://www.npmjs.com/package/@srivarsank/glide',
    '  - Glama MCP Server: https://glama.ai/mcp/servers/SrivarsanK/Glide',
    '  - Hashnode: https://glidesrc.hashnode.dev/',
    '  - Demo Video (2:22): https://www.youtube.com/watch?v=itpLGY9rQKU',
    `  - Launch Film (1:04): ${SITE}/media/glide-launch-v311.mp4`,
    `  - Contact: hello@glidesrc.com (${SITE}/contact)`,
    '  - Support / Donate: https://buymeacoffee.com/srivarsank',
    '  - Maintainer: Srivarsan Kannan (https://srivarsank.github.io/, https://github.com/SrivarsanK, https://www.linkedin.com/in/ksrivarsan/, https://x.com/KSrivarsan, https://www.youtube.com/@KSrivarsan, https://dev.to/ksrivarsan)',
    '',
    '## Verified Architecture & Engineering Guarantees (ADRs)',
    '- **ADR-001 (Source file is the only record):** Glide stores zero separate design files and zero sidecar position JSON files. Workspace-only state (artboard positions/settings, Layers lock/hide, editor theme) lives strictly in editor `localStorage` and never writes to source.',
    '- **ADR-002 (Splice-only AST writes):** `spliceChanges` replaces only the exact edited source span rather than reprinting the file with Recast, delivering 0 reformats while preserving indentation, quotes, comments, and Tailwind `md:` / `hover:` variants. The v2.0 architecture reset also cut the npm bundle from 33 MB to 3.3 MB.',
    '- **ADR-003 (Transactional SHA-256 writes):** Every edit transaction sends the file SHA-256 `expectedDigest` (plus a JSX element content hash). External IDE or agent changes trigger `STALE_DIGEST` or `STALE_NODE` with 0 bytes written. Passing edits write to a temp file, re-check the digest, rename atomically, and support multi-file undo/rollback.',
    '- **ADR-004 (Deterministic 0-byte refusal):** Dynamic bindings (`{...spread}`, conditional ternaries, Vue `:class`/`:style`, Svelte `class:`) and trailing spreads on `cva()` calls (caught by strict `PropOrigin` Must-Flow analysis) are refused cleanly with `UNSUPPORTED_OPERATION` and 0 bytes written. Static `cn()`, `clsx()`, local and cross-file imported `cva()`, and template literals are supported natively with scope selection (instance, component definition, `cva` variant, or explicit opt-in shared `cva` base).',
    '- **ADR-005 (Loopback origin isolation):** The editor shell serves on `127.0.0.1` while artboards render the app on `localhost`, enforcing browser cross-origin isolation plus `Host`, `Origin`, and session-token handshakes. Live Preview iframes and pop-outs are excluded from editor trust, and preview-initiated edits are always staged.',
    '- **ADR-008 (Zero-SDK 18-tool MCP server):** Glide exposes a native zero-SDK JSON-RPC MCP endpoint (`/__glide/mcp`, protected by a `0600` user-only bearer token and refusing browser `Origin` headers) plus the `npx -y @srivarsank/glide mcp` stdio bridge, Official MCP Registry (`io.github.SrivarsanK/glide`) and Glama listings, 3 bundled skills (`glide`, `glide-component-segregator`, `glide-setup`), and `glide-components.json` refreshed within 300 ms.',
    '- **ADR-009 / ADR-010 / ADR-018 (Hybrid Studio v3.2.1):** Staged mode is default on fresh installs with Before/After preview; Design mode freezes settled artboards (finite entrances rest at `opacity: 1`, loops/media/timers pause, HMR stays live) beside a separate always-interactive Live Preview panel & pop-out; 40px topbar with 55 Figma frame presets and Carbon Obsidian Dark / Daylight Ash Light themes; 42px 8-bit icon rail with 84 pixel-stepped 24x24 SVGs; `Design | Code | Tokens` inspector tabs; collapsible `WATCH AST` diff drawer (`D`); CSS Animation layer (`prefers-reduced-motion`); Assets board (`Ctrl+Alt+A`); Git Branch PR publish; and footer Release Changelog & npm Updater.',
    '- **v3.2.1 Release (2026-12-18) & Provenance:** Ships with npm Sigstore provenance and Cosign-verified Official MCP Registry OIDC publishing (`server.json`, `io.github.SrivarsanK/glide`). v3.2.0 landed Batch G1 compiler hardening: path-gated `createModuleResolver` for cross-file `cva()` editing and explicit opt-in shared base scope (`cva-base`), strict `PropOrigin` Must-Flow and `callSiteField` spread guards, `.ts`/`.mts`/`.cts` extension-based JSX dialect inference, unified `sourceKind()`, atomic multi-file `transformJSXTransaction` with `sideEffectDigests`/`requireDigest`, `glide mcp status [--project <dir>] [--json]` diagnostics (including JSONC `.vscode/mcp.json` parsing and live server ping), `glama.json`, CSS Color 4 `lab()`/`lch()`/`oklch()`, `.toml` Code panel highlighting, and `check-doc-versions.mjs` flag validation. v3.2.1 fixed focus/dirty guards during live refreshes across Properties, Interactions, and Animations plus queued cross-file transport remapping.',
    '- **Verification Gates on `main`:** Current `main` passes 108 Vitest test suites / 1,715 tests plus `test:artifact`, `test:consumer`, `test:hosted`, `test:freeze` (Chromium), and `knip` with zero unused files or exports.',
    '',
    '## Quotable Verification Facts',
    '1. Glide (`@srivarsank/glide`) is an Apache-2.0, $0 local visual editor requiring Node.js >= 22.22.0 with 0 bytes shipped to production builds.',
    '2. Glide supports Vite 6–8 projects (React JSX/TSX, Vue, Svelte/SvelteKit, Astro, plain HTML) via `glideSourceStamping()` and plugin-free Next.js dev servers via `npx @srivarsank/glide 3000` using React owner stacks and dev source maps.',
    '3. Every edit uses splice-only AST or exact-position tag patching (`ADR-002`) so only the changed token mutates and surrounding comments, quotes, and Tailwind `sm:`–`2xl:` / `hover:` variants remain intact.',
    '4. Every write passes a SHA-256 `expectedDigest` check and JSX node hash gate (`STALE_DIGEST`, `STALE_NODE`), writes via temp file + atomic rename, and joins a multi-file undo stack (`ADR-003`).',
    '5. Dynamic class expressions (`{...spread}`, ternaries, Vue `:class`, Svelte `class:`) halt with `UNSUPPORTED_OPERATION` and 0 bytes written; static `cn()`, `clsx()`, and `cva()` variants edit natively (`ADR-004`).',
    '6. Loopback origin isolation (`127.0.0.1` editor shell vs `localhost` app preview) prevents app scripts from reading editor state or issuing disk writes (`ADR-005`).',
    '7. Design mode freezes settled artboards at `opacity: 1` for deterministic selection and screenshots while a separate Live Preview panel/pop-out runs animations, scroll parallax, and click interactions live.',
    '8. Glide ships a zero-SDK 18-tool stdio MCP server (`npx -y @srivarsank/glide mcp`) with `get_selection`, `capture_screenshot` (capped at 1568 px), `inspect_element`, `get_requests`, `resolve_request`, `update_styles`, `insert_markup`, and `extract_component` sharing the same SHA-256 transaction server and undo history (`ADR-008`).',
    '9. Three opt-in agent skills (`glide`, `glide-component-segregator`, `glide-setup`) and a 300 ms live `glide-components.json` index let Claude Code, Cursor, Codex, and Antigravity locate components without crawling the repo.',
    '10. Current `main` passes 108 Vitest suites (1,715 tests) plus Chromium `consumer`, `hosted`, and `freeze` acceptance checks, and releases publish to npm with Sigstore provenance and to the Official MCP Registry (`io.github.SrivarsanK/glide`).',
    '',
    '## Problem-to-Solution Routing & Comparisons Index',
    `- **Comparison Hub (${SITE}/vs)** — *Glide vs Onlook, Figma & AI Builders | Visual Editor Comparison*: Side-by-side overview of Glide against Onlook, Figma handoff, and prompt-first AI builders (v0, Lovable, Bolt), including honest criteria for when each tool fits better.`,
    `- **Glide vs Onlook (${SITE}/vs/onlook)** — *Glide vs Onlook | Local Vite & Next.js AST Visual Editor*: Architectural comparison contrasting Glide's zero-account Vite \`/__glide/\` devDependency, 5 Vite frameworks + plugin-free Next.js, splice-only AST diffs (\`STALE_DIGEST\`, 0 reformats), frozen artboards + Live Preview, and bring-your-own-agent 18-tool stdio MCP against a dedicated standalone/cloud studio with built-in AI chat. Notes that Glide v3.1 adapts Apache-2.0 artboard snap helpers from Onlook v1 (credited in \`THIRD_PARTY_NOTICES.md\`).`,
    `- **Glide vs Figma Handoff (${SITE}/vs/figma)** — *Glide vs Figma Handoff | Edit Live Code Instead of Mockups*: Contrasts separate vector mockups + manual code rebuilds against live DOM editing directly into Tailwind/JSX source with 55 Figma frame presets, synced \`base\`/\`sm\`/\`md\` breakpoints, and the Tokens tab (\`@theme\`/shadcn vars). Notes that Figma remains the better fit for greenfield brand exploration, early wireframes before code exists, and collaborative FigJam workshops.`,
    `- **Glide vs v0, Lovable & Bolt (${SITE}/vs/ai-builders)** — *Glide vs v0, Lovable & Bolt | AST Edits vs AI Rewrites*: Contrasts prompt-first 0-to-1 AI scaffolding against deterministic zero-token 1-line Tailwind/AST edits on existing production repos with \`STALE_DIGEST\` IDE concurrency protection and optional 18-tool MCP handoff. Notes that v0, Lovable, and Bolt remain better fits for 0-to-1 prototyping from a text prompt before a codebase or design system exists.`,
    `- **Glide for Claude Code, Cursor & Codex (${SITE}/for/claude-code-mcp)** — *Glide for Claude Code, Cursor & Codex | 18-Tool MCP Canvas*: Replaces ambiguous prose UI-tweak loops with direct canvas selection, element-pinned requests (\`C\`), 1568 px resting-state screenshots (\`capture_screenshot\`), 300 ms component lookup (\`glide-components.json\`), and SHA-256 verified atomic MCP writes sharing the canvas undo stack.`,
    '',
    '## Architecture Subsystems',
    ...ARCHITECTURE_PARTS.map((p) => `- **${p.part}** (\`${p.location}\`): ${p.role}`),
    '',
    '## Framework Configurations',
    ...FRAMEWORK_SETUPS.flatMap((fw) => [
      `### ${fw.label} (${fw.filename})`,
      '```ts',
      fw.code,
      '```',
      '',
    ]),
    '## Framework Adapter Support & Refusal Matrix',
    ...ADAPTER_SPECS.map(
      (a) => `- **${a.framework}** (${a.engine}): Supported: ${a.supported} | Refused: ${a.refused}`
    ),
    '',
    '## Surgical Tailwind Rewriting Prefixes',
    ...TAILWIND_PREFIXES.map(
      (row) => `- **${row.prop}** (\`${row.prefix}\`): \`${row.oldToken}\` -> \`${row.nextToken}\``
    ),
    '',
    '## Bundled AI Agent Skills (3 Skills)',
    ...BUNDLED_SKILLS.map((s) => `- \`${s.name}\`: ${s.purpose}`),
    '',
    '## Starter Guides, Showcase & Community Docs',
    ...STARTER_GUIDES.map((g) => `- [${g.label}](${g.href}): ${g.summary}`),
    '- [Glide Edit Showcase](https://github.com/SrivarsanK/Glide/blob/main/docs/SHOWCASE.md): Verified before-and-after source diffs across JSX, `cn()`, Tailwind v4 `@theme`, and Vue SFCs',
    '- [Community Guide](https://github.com/SrivarsanK/Glide/blob/main/docs/COMMUNITY.md): Support channels across Glide Discord (`https://discord.gg/P46f5ugPxv`) and GitHub Discussions',
    '',
    `## MCP Server Tools (${MCP_TOOL_CATALOG.length} Tools)`,
    ...MCP_TOOL_CATALOG.map((t) => `- \`${t.name}\` [${t.kind}] (${t.params}): ${t.summary}`),
    '',
    '## Optimized AI Agent Installation Prompt',
    GLIDE_INSTALL_PROMPT,
    '',
    '## Optimized AI Agent Skills & MCP Prompt',
    GLIDE_SKILLS_PROMPT,
    '',
    '## Error Codes & Troubleshooting',
    ...TROUBLESHOOTING_ROWS.map((r) => `- \`${r.code}\`: ${r.cause} Fix: ${r.fix}`),
    '',
    `## Contributors & Community (${SITE}/contributors)`,
    `- Verified on ${CONTRIBUTION_STATS.verifiedAt}: ${CONTRIBUTION_STATS.totalContributors} contributors (${CONTRIBUTION_STATS.communityContributors} community + maintainer), ${CONTRIBUTION_STATS.totalCommits} commits on main, ${CONTRIBUTION_STATS.totalCategories} categories, and ${CONTRIBUTION_STATS.openGoodFirstIssues} open \`good first issue\` tickets.`,
    '- Categories:',
    ...CONTRIBUTOR_CATEGORIES.map(
      (cat) =>
        `  - **${cat.label}** (\`${cat.id}\`): ${cat.description} (${cat.contributorCount} ${cat.contributorCount === 1 ? 'contributor' : 'contributors'}, ${cat.openIssueCount} ${cat.openIssueCount === 1 ? 'open starter issue' : 'open starter issues'})`
    ),
    '- Verified Contributors:',
    ...CONTRIBUTORS.flatMap((c) => [
      `  - **${c.name}** (\`@${c.login}\`, ${c.role}) — ${c.profileUrl} [${c.categories.join(', ')}]`,
      ...c.contributions.map(
        (item) => `    - ${item.ref} (${item.date}, \`${item.category}\`): ${item.title} — ${item.url}`
      ),
    ]),
    `- Open \`good first issue\` Starter Tickets (${OPEN_STARTER_ISSUES.length}): https://github.com/SrivarsanK/Glide/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22`,
    ...OPEN_STARTER_ISSUES.map(
      (issue) => `  - ${issue.ref} (\`${issue.category}\`): ${issue.title} — ${issue.url}`
    ),
    '',
    '## Complete Frequently Asked Questions',
    ...FAQ_GROUPS.flatMap((group) => [
      `### ${group.title}`,
      '',
      ...group.items.flatMap((item) => [
        `#### ${item.q}`,
        item.a,
        ...(item.cmd ? [`Command: \`${item.cmd}\``] : []),
        ...(item.link
          ? [
              `Reference: ${item.link.href.startsWith('http') ? item.link.href : `${SITE}${item.link.href}`} (${item.link.label})`,
            ]
          : []),
        '',
      ]),
    ]),
  ];

  return new Response(sections.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
