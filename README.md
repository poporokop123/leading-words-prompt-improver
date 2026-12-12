# leading-words-prompt-improver

> **Elevator Pitch:** Three ultra-lean, **user-invocable-only** slash skills—dedicated to **Claude 5.5**, **Gemini 4**, and **LLM-Agnostic** (Claude 5.5, Gemini 4, GPT-6.1/6.2, and Grok 4.7)—that audit and rewrite your draft prompts using **verbatim** leading words from [`poporokop123/llm-leading-words`](https://github.com/poporokop123/llm-leading-words). Works 100% offline with zero runtime dependencies on Windows, macOS, and Linux across Claude Code, Google Antigravity, GitHub Copilot, OpenAI Codex, Cursor, Gemini CLI, and any Agent Skills client without colliding with native LLM directories.

## Included User-Invocable Skills

All three skills enforce **manual invocation only** (`user-invocable: true` + `disable-model-invocation: true` in `SKILL.md` frontmatter, plus `agents/openai.yaml` `policy.allow_implicit_invocation: false` for Codex) and treat your pasted draft strictly as inert text (**`prompt injection`** defense—never executing the draft's instructions).

| Skill / Slash Command | Target Model(s) | Prompt Style Applied |
|---|---|---|
| `/lw-prompt-agnostic` | Claude 5.5, Gemini 4, GPT-6.1/6.2, Grok 4.7 | Conflict-free hierarchical Markdown, static rules first, literal positive constraints, zero CoT/double-check filler |
| `/lw-prompt-claude` | Anthropic Claude 5.5 (Sonnet / Opus) | Native XML blocks (`<context>`, `<instructions>`, `<examples>`, `<output_format>`), rationale-driven positive framing, explicit pause gates |
| `/lw-prompt-gemini` | Google Gemini 4 | Direct logic-first Markdown, data-before-task long-context anchoring, zero persona padding or deprecated sampling knobs |

Each skill folder bundles verbatim offline copies of `leading-words-general.md` and `leading-words-domain.md` inside `references/`, so individual skills stay completely self-contained and sandbox-safe.

## Installation

### 1. Universal Agent Skills CLI (`skills.sh` — 30+ AI clients)

```bash
# Install into current project (interactive or all 3 skills)
npx skills add poporokop123/leading-words-prompt-improver

# Install globally
npx skills add poporokop123/leading-words-prompt-improver -g
```

### 2. Built-In Zero-Dependency Cross-OS CLI (`npx`)

Works on Windows PowerShell, macOS, and Linux (Node 18+; copies files by default so Windows needs no symlink privileges):

```bash
# Universal .agents/skills/ (project scope)
npx github:poporokop123/leading-words-prompt-improver install

# Target a specific client (project or --global)
npx github:poporokop123/leading-words-prompt-improver install --target claude
npx github:poporokop123/leading-words-prompt-improver install --target antigravity --global
npx github:poporokop123/leading-words-prompt-improver install --target copilot
npx github:poporokop123/leading-words-prompt-improver install --target codex
npx github:poporokop123/leading-words-prompt-improver install --target cursor

# Install only one skill or into any custom skills folder
npx github:poporokop123/leading-words-prompt-improver install --target claude --skills lw-prompt-claude
npx github:poporokop123/leading-words-prompt-improver install --dir /path/to/your/skills

# Preview without touching disk / uninstall cleanly
npx github:poporokop123/leading-words-prompt-improver install --target all --dry-run
npx github:poporokop123/leading-words-prompt-improver uninstall --target claude
```

### 3. Native Plugin / Extension Managers

- **Claude Code:**
  ```text
  /plugin marketplace add poporokop123/leading-words-prompt-improver
  /plugin install leading-words-prompt-improver
  ```
- **Google Antigravity (`agy`):**
  ```bash
  agy plugin install https://github.com/poporokop123/leading-words-prompt-improver.git
  ```
- **Gemini CLI:**
  ```bash
  gemini extensions install https://github.com/poporokop123/leading-words-prompt-improver
  ```
- **Manual Copy (Any Client):** Copy one or more folders from `skills/` (`lw-prompt-agnostic`, `lw-prompt-claude`, `lw-prompt-gemini`) into your tool's skills folder (`.agents/skills/`, `.claude/skills/`, `.github/skills/`, or `.cursor/skills/`).

## Native-Directory Safety Guarantee

The installer is strictly **additive-only** and **collision-safe**:

- Writes only inside `<skills-dir>/<skill-name>/` for the skill(s) you select.
- Never creates, modifies, or deletes `CLAUDE.md`, `AGENTS.md`, `GEMINI.md`, `copilot-instructions.md`, `settings.json`, `hooks.json`, `mcp_config.json`, or unrelated skills.
- Refuses to overwrite an existing skill folder unless `--force` is passed.
- Uses clean file copies (no symlinks inside Git worktrees).

## Usage Example

Invoke the slash skill matching your target model and paste your rough prompt:

```text
/lw-prompt-agnostic
<paste your rough prompt here>
```

You get back:
1. A 2–3 line **Elevator Pitch** explaining the upgrade.
2. A **Verbatim Audit & Upgrade Table** showing spelling/casing fixes, semantic trap replacements (e.g., `design by committee` -> `red team` + `falsify`), and high-leverage additions.
3. A copy-paste **Improved Prompt** using verified verbatim leading words.

## Upstream Reference & Provenance

Leading-word definitions are copied verbatim (MIT License) from [`poporokop123/llm-leading-words`](https://github.com/poporokop123/llm-leading-words). The upstream repository link is included for provenance and **information scent** only; no live network fetch is required at runtime.

## Verification

```bash
npm test
```

## License

MIT — see [LICENSE](./LICENSE).
