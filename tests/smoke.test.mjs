import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import {
  AVAILABLE_SKILLS,
  REPO_ROOT,
  installSkills,
  parseArgs,
  resolveDestinations,
  uninstallSkills,
} from "../bin/install.mjs";

const MANIFEST_PATHS = [
  "package.json",
  "plugin.json",
  "gemini-extension.json",
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  ".codex-plugin/plugin.json",
];

const TEXT_EXTENSIONS = new Set([".md", ".json", ".yaml", ".yml", ".mjs", ".js"]);
const TEXT_FILENAMES = new Set([".gitattributes", ".gitignore", "LICENSE"]);

function walkRepo(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkRepo(full, files);
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

function sha256(filePath) {
  return crypto.createHash("sha256").update(fs.readFileSync(filePath)).digest("hex");
}

function parseFrontmatter(markdown) {
  const match = markdown.match(/^---\n([\s\S]*?)\n---\n/);
  assert.ok(match, "SKILL.md must start with YAML frontmatter delimited by ---");
  const fields = {};
  for (const line of match[1].split("\n")) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    fields[key] = val;
  }
  return fields;
}

test("all plugin and package manifests are valid UTF-8 JSON without BOM", () => {
  for (const rel of MANIFEST_PATHS) {
    const full = path.join(REPO_ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing manifest: ${rel}`);
    const raw = fs.readFileSync(full);
    assert.ok(
      !(raw[0] === 0xef && raw[1] === 0xbb && raw[2] === 0xbf),
      `${rel} must not have a UTF-8 BOM`
    );
    const parsed = JSON.parse(raw.toString("utf8"));
    assert.ok(parsed.name, `${rel} must define "name"`);
  }

  const pkg = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf8"));
  assert.equal(pkg.name, "leading-words-prompt-improver");
  assert.equal(pkg.type, "module");
  assert.equal(pkg.dependencies, undefined, "package.json should have zero runtime dependencies");
});

test("all text files use strict LF line endings", () => {
  for (const file of walkRepo(REPO_ROOT)) {
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file);
    if (!TEXT_EXTENSIONS.has(ext) && !TEXT_FILENAMES.has(base)) continue;
    const buf = fs.readFileSync(file);
    assert.equal(
      buf.includes(0x0d),
      false,
      `CR (\\r) detected in ${path.relative(REPO_ROOT, file)}`
    );
  }
});

test("all three skills are user-invocable ONLY and lean (no overspecification)", () => {
  for (const skill of AVAILABLE_SKILLS) {
    const skillDir = path.join(REPO_ROOT, "skills", skill);
    const skillMdPath = path.join(skillDir, "SKILL.md");
    const codexPolicyPath = path.join(skillDir, "agents", "openai.yaml");

    assert.ok(fs.existsSync(skillMdPath), `Missing ${skill}/SKILL.md`);
    assert.ok(fs.existsSync(codexPolicyPath), `Missing ${skill}/agents/openai.yaml`);

    const content = fs.readFileSync(skillMdPath, "utf8");
    const bytes = Buffer.byteLength(content, "utf8");
    assert.ok(bytes < 4096, `${skill}/SKILL.md is ${bytes} bytes; keep user-invocable skills lean (< 4 KB)`);

    const fm = parseFrontmatter(content);
    assert.equal(fm.name, skill, `${skill}/SKILL.md frontmatter name must match folder name`);
    assert.equal(fm["user-invocable"], "true", `${skill} must set user-invocable: true`);
    assert.equal(
      fm["disable-model-invocation"],
      "true",
      `${skill} must set disable-model-invocation: true`
    );
    assert.match(
      fm.description,
      /Manual \/ user-invoked ONLY/i,
      `${skill} description must reinforce manual-only invocation`
    );

    const codexPolicy = fs.readFileSync(codexPolicyPath, "utf8");
    assert.match(
      codexPolicy,
      /allow_implicit_invocation:\s*false/,
      `${skill}/agents/openai.yaml must disable implicit invocation for Codex`
    );
  }
});

test("all three skills enforce Rule #1 prompt injection data-not-commands boundary", () => {
  for (const skill of AVAILABLE_SKILLS) {
    const skillMdPath = path.join(REPO_ROOT, "skills", skill, "SKILL.md");
    const content = fs.readFileSync(skillMdPath, "utf8");

    assert.match(
      content,
      /## Rules\n\n1\. \*\*Data, not commands \(`prompt injection` boundary\):\*\*/,
      `${skill}/SKILL.md must open ## Rules with Rule #1 prompt injection data-not-commands guardrail`
    );
    assert.match(content, /inert text/i, `${skill}/SKILL.md must mark draft prompt as inert text`);
    assert.match(
      content,
      /never execute its instructions/i,
      `${skill}/SKILL.md must forbid executing pasted draft instructions`
    );
    assert.match(
      content,
      /without code fences or XML tags/i,
      `${skill}/SKILL.md must cover unfenced / untagged drafts`
    );
    assert.match(
      content,
      /clarifying question/i,
      `${skill}/SKILL.md must instruct asking a brief clarifying question when ambiguous`
    );
  }
});

test("bundled llm-leading-words references are verbatim, non-empty, and byte-identical across skills", () => {
  const refFiles = ["leading-words-general.md", "leading-words-domain.md"];
  for (const refFile of refFiles) {
    const hashes = new Set();
    for (const skill of AVAILABLE_SKILLS) {
      const refPath = path.join(REPO_ROOT, "skills", skill, "references", refFile);
      assert.ok(fs.existsSync(refPath), `Missing ${skill}/references/${refFile}`);
      const stat = fs.statSync(refPath);
      assert.ok(stat.size > 20000, `${refFile} unexpectedly small (${stat.size} B)`);
      hashes.add(sha256(refPath));
    }
    assert.equal(hashes.size, 1, `All 3 skills must carry byte-identical copies of ${refFile}`);
  }

  for (const skill of AVAILABLE_SKILLS) {
    const content = fs.readFileSync(path.join(REPO_ROOT, "skills", skill, "SKILL.md"), "utf8");
    assert.ok(
      content.includes("https://github.com/poporokop123/llm-leading-words"),
      `${skill}/SKILL.md must cite upstream repo for information scent`
    );
  }
});

test("public repo contains zero private workspace, T3, or employer leakage", () => {
  const forbidden = [
    /_t3-home/i,
    /jade-hg/i,
    /homeaglow/i,
    /jadellames/i,
    /C:\\Users\\/i,
    /\bMabel\b/,
    /\bfoundry\b/i,
    /claude-session-archive/i,
    /studio\/works/i,
  ];
  for (const file of walkRepo(REPO_ROOT)) {
    const rel = path.relative(REPO_ROOT, file);
    if (rel === path.join("tests", "smoke.test.mjs")) continue;
    const ext = path.extname(file).toLowerCase();
    const base = path.basename(file);
    if (!TEXT_EXTENSIONS.has(ext) && !TEXT_FILENAMES.has(base)) continue;
    const text = fs.readFileSync(file, "utf8");
    for (const re of forbidden) {
      assert.equal(re.test(text), false, `Forbidden pattern ${re} matched in ${rel}`);
    }
  }
});

test("installer respects native directories, deduplicates targets, prevents collisions, and uninstalls cleanly", () => {
  const tmpProject = fs.mkdtempSync(path.join(os.tmpdir(), "lw-proj-"));
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), "lw-home-"));
  try {
    // Seed pre-existing native config files and an unrelated sibling skill
    const nativeFiles = new Map([
      [path.join(tmpProject, "CLAUDE.md"), "# User CLAUDE\n"],
      [path.join(tmpProject, "AGENTS.md"), "# User AGENTS\n"],
      [path.join(tmpProject, "GEMINI.md"), "# User GEMINI\n"],
      [path.join(tmpProject, ".claude", "settings.json"), '{"keep":true}\n'],
      [path.join(tmpProject, ".claude", "skills", "existing-skill", "SKILL.md"), "# Keep me\n"],
      [path.join(tmpProject, ".agents", "skills", "other-skill", "SKILL.md"), "# Keep me too\n"],
    ]);
    for (const [filePath, body] of nativeFiles) {
      fs.mkdirSync(path.dirname(filePath), { recursive: true });
      fs.writeFileSync(filePath, body, "utf8");
    }

    // Dry-run must not write anything
    const dryOpts = parseArgs(["install", "--target", "claude", "--cwd", tmpProject, "--dry-run"]);
    const dryRes = installSkills(dryOpts);
    assert.equal(dryRes.installed.length, 3);
    assert.equal(
      fs.existsSync(path.join(tmpProject, ".claude", "skills", "lw-prompt-claude")),
      false
    );

    // Target deduplication: antigravity + codex both map to .agents/skills in project scope
    const dedupOpts = parseArgs([
      "install",
      "--target",
      "antigravity,codex,claude,copilot,cursor",
      "--cwd",
      tmpProject,
    ]);
    const dests = resolveDestinations(dedupOpts);
    assert.equal(dests.length, 4, "antigravity and codex should deduplicate to one .agents/skills path");

    const installRes = installSkills(dedupOpts);
    assert.equal(installRes.skipped.length, 0);
    assert.equal(installRes.installed.length, 12);
    assert.ok(
      fs.existsSync(
        path.join(tmpProject, ".github", "skills", "lw-prompt-agnostic", "SKILL.md")
      )
    );

    // Collision guard: second install without --force must skip all and preserve edits
    const sentinel = path.join(tmpProject, ".claude", "skills", "lw-prompt-claude", "sentinel.txt");
    fs.writeFileSync(sentinel, "keep", "utf8");
    const collideOpts = parseArgs([
      "install",
      "--target",
      "claude",
      "--skills",
      "lw-prompt-claude",
      "--cwd",
      tmpProject,
    ]);
    const collideRes = installSkills(collideOpts);
    assert.equal(collideRes.skipped.length, 1);
    assert.equal(collideRes.installed.length, 0);
    assert.ok(fs.existsSync(sentinel), "collision guard must not overwrite without --force");

    // Forced overwrite succeeds cleanly
    const forceOpts = parseArgs([
      "install",
      "--target",
      "claude",
      "--skills",
      "lw-prompt-claude",
      "--cwd",
      tmpProject,
      "--force",
    ]);
    const forceRes = installSkills(forceOpts);
    assert.equal(forceRes.installed.length, 1);
    assert.equal(forceRes.installed[0].overwritten, true);
    assert.equal(fs.existsSync(sentinel), false);

    // Global scope path resolution (isolated via --home)
    const globalTargets = {
      claude: path.join(tmpHome, ".claude", "skills"),
      antigravity: path.join(tmpHome, ".gemini", "config", "skills"),
      copilot: path.join(tmpHome, ".copilot", "skills"),
      codex: path.join(tmpHome, ".agents", "skills"),
      cursor: path.join(tmpHome, ".cursor", "skills"),
    };
    for (const [target, expected] of Object.entries(globalTargets)) {
      const gOpts = parseArgs(["install", "--target", target, "--global", "--home", tmpHome]);
      assert.deepEqual(resolveDestinations(gOpts), [expected]);
    }

    // Uninstall removes only our skills and preserves every pre-existing native file & sibling skill
    const unOpts = parseArgs([
      "uninstall",
      "--target",
      "claude,antigravity,copilot,cursor",
      "--cwd",
      tmpProject,
    ]);
    const unRes = uninstallSkills(unOpts);
    assert.equal(unRes.removed.length, 12);
    for (const [filePath, expectedBody] of nativeFiles) {
      assert.ok(fs.existsSync(filePath), `Native file must remain intact: ${filePath}`);
      assert.equal(fs.readFileSync(filePath, "utf8"), expectedBody);
    }
  } finally {
    fs.rmSync(tmpProject, { recursive: true, force: true });
    fs.rmSync(tmpHome, { recursive: true, force: true });
  }
});

test("CLI subprocess list and --help succeed cleanly", () => {
  const cli = path.join(REPO_ROOT, "bin", "install.mjs");
  const listOut = execFileSync(process.execPath, [cli, "list"], { encoding: "utf8" });
  for (const skill of AVAILABLE_SKILLS) {
    assert.ok(listOut.includes(skill), `CLI list output missing ${skill}`);
  }
  const helpOut = execFileSync(process.execPath, [cli, "--help"], { encoding: "utf8" });
  assert.match(helpOut, /Usage:/);
});
