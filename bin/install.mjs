#!/usr/bin/env node
/**
 * Cross-OS, zero-dependency, additive-only skill installer for
 * leading-words-prompt-improver.
 *
 * Copies only the selected skill folder(s) into each client's official skills
 * directory. Never touches CLAUDE.md, AGENTS.md, GEMINI.md, settings.json,
 * hooks.json, mcp_config.json, or existing user skills.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
export const REPO_ROOT = path.resolve(__dirname, "..");
export const SKILLS_ROOT = path.join(REPO_ROOT, "skills");

export const AVAILABLE_SKILLS = [
  "lw-prompt-agnostic",
  "lw-prompt-claude",
  "lw-prompt-gemini",
];

export const TARGET_MAP = {
  claude: {
    project: [".claude", "skills"],
    global: [".claude", "skills"],
  },
  antigravity: {
    project: [".agents", "skills"],
    global: [".gemini", "config", "skills"],
  },
  copilot: {
    project: [".github", "skills"],
    global: [".copilot", "skills"],
  },
  codex: {
    project: [".agents", "skills"],
    global: [".agents", "skills"],
  },
  cursor: {
    project: [".cursor", "skills"],
    global: [".cursor", "skills"],
  },
  universal: {
    project: [".agents", "skills"],
    global: [".agents", "skills"],
  },
};

export function printHelp() {
  const text = [
    "leading-words-prompt-improver — cross-OS user-invocable skill installer",
    "",
    "Usage:",
    "  leading-words-prompt-improver <install|uninstall|list|help> [options]",
    "",
    "Options:",
    "  --target <list>   Target client(s): universal (default), claude, antigravity,",
    "                    copilot, codex, cursor, or all (comma-separated or repeatable)",
    "  --dir <path>      Custom skills directory (repeatable; works for any AI tool)",
    "  --scope <mode>    project (default) or global",
    "  -g, --global      Shorthand for --scope global",
    "  --skills <list>   all (default) or subset of:",
    `                    ${AVAILABLE_SKILLS.join(", ")}`,
    "  --cwd <path>      Project root for --scope project (default: current directory)",
    "  --force           Overwrite existing skill folders with the same name",
    "  --dry-run         Preview planned operations without modifying disk",
    "  -h, --help        Show this help message",
    "",
    "Examples:",
    "  npx github:poporokop123/leading-words-prompt-improver install --target claude",
    "  npx github:poporokop123/leading-words-prompt-improver install --target antigravity --global",
    "  npx github:poporokop123/leading-words-prompt-improver install --target copilot --skills lw-prompt-agnostic",
    "  npx github:poporokop123/leading-words-prompt-improver uninstall --target claude",
  ].join("\n");
  console.log(text);
}

export function parseArgs(argv) {
  const opts = {
    command: "help",
    targets: [],
    dirs: [],
    scope: "project",
    skills: [],
    cwd: process.cwd(),
    home: os.homedir(),
    force: false,
    dryRun: false,
  };

  const args = [...argv];
  if (args.length > 0 && !args[0].startsWith("-")) {
    opts.command = args.shift();
  }

  const nextValue = (flag) => {
    if (args.length === 0) {
      throw new Error(`Missing value for ${flag}`);
    }
    return args.shift();
  };

  while (args.length > 0) {
    const arg = args.shift();
    if (arg === "-h" || arg === "--help") {
      opts.command = "help";
    } else if (arg === "-g" || arg === "--global") {
      opts.scope = "global";
    } else if (arg === "--force") {
      opts.force = true;
    } else if (arg === "--dry-run") {
      opts.dryRun = true;
    } else if (arg === "--scope") {
      opts.scope = nextValue(arg);
    } else if (arg === "--cwd") {
      opts.cwd = path.resolve(nextValue(arg));
    } else if (arg === "--home") {
      opts.home = path.resolve(nextValue(arg));
    } else if (arg === "--dir") {
      opts.dirs.push(path.resolve(nextValue(arg)));
    } else if (arg === "--target" || arg === "--targets") {
      const raw = nextValue(arg);
      for (const item of raw.split(",").map((s) => s.trim()).filter(Boolean)) {
        opts.targets.push(item);
      }
    } else if (arg === "--skill" || arg === "--skills") {
      const raw = nextValue(arg);
      for (const item of raw.split(",").map((s) => s.trim()).filter(Boolean)) {
        opts.skills.push(item);
      }
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }

  if (!["install", "uninstall", "list", "help"].includes(opts.command)) {
    throw new Error(`Unknown command: ${opts.command}`);
  }
  if (!["project", "global"].includes(opts.scope)) {
    throw new Error(`Invalid --scope "${opts.scope}" (expected "project" or "global")`);
  }

  if (opts.skills.length === 0 || opts.skills.includes("all")) {
    opts.skills = [...AVAILABLE_SKILLS];
  } else {
    for (const s of opts.skills) {
      if (!AVAILABLE_SKILLS.includes(s)) {
        throw new Error(
          `Unknown skill "${s}". Available skills: ${AVAILABLE_SKILLS.join(", ")}`
        );
      }
    }
    opts.skills = [...new Set(opts.skills)];
  }

  if (opts.targets.length === 0 && opts.dirs.length === 0) {
    opts.targets = ["universal"];
  }
  if (opts.targets.includes("all")) {
    opts.targets = Object.keys(TARGET_MAP);
  }
  for (const t of opts.targets) {
    if (!Object.prototype.hasOwnProperty.call(TARGET_MAP, t)) {
      throw new Error(
        `Unknown target "${t}". Valid targets: ${Object.keys(TARGET_MAP).join(", ")}, all`
      );
    }
  }

  return opts;
}

export function resolveDestinations(opts) {
  const base = opts.scope === "global" ? opts.home : opts.cwd;
  const resolved = [];
  const seen = new Set();

  for (const t of opts.targets) {
    const segs = TARGET_MAP[t][opts.scope];
    const dest = path.resolve(base, ...segs);
    const key = process.platform === "win32" ? dest.toLowerCase() : dest;
    if (!seen.has(key)) {
      seen.add(key);
      resolved.push(dest);
    }
  }

  for (const dir of opts.dirs) {
    const dest = path.resolve(dir);
    const key = process.platform === "win32" ? dest.toLowerCase() : dest;
    if (!seen.has(key)) {
      seen.add(key);
      resolved.push(dest);
    }
  }

  return resolved;
}

export function installSkills(opts) {
  const destinations = resolveDestinations(opts);
  const results = { installed: [], skipped: [], dryRun: opts.dryRun };

  for (const destRoot of destinations) {
    for (const skill of opts.skills) {
      const srcDir = path.join(SKILLS_ROOT, skill);
      const destDir = path.join(destRoot, skill);
      const exists = fs.existsSync(destDir);

      if (exists && !opts.force) {
        results.skipped.push({ skill, destDir, reason: "already exists" });
        continue;
      }

      if (!opts.dryRun) {
        fs.mkdirSync(destRoot, { recursive: true });
        if (exists) {
          fs.rmSync(destDir, { recursive: true, force: true });
        }
        fs.cpSync(srcDir, destDir, { recursive: true });
      }
      results.installed.push({ skill, destDir, overwritten: exists });
    }
  }

  return results;
}

export function uninstallSkills(opts) {
  const destinations = resolveDestinations(opts);
  const results = { removed: [], missing: [], dryRun: opts.dryRun };

  for (const destRoot of destinations) {
    for (const skill of opts.skills) {
      if (!AVAILABLE_SKILLS.includes(skill)) {
        continue;
      }
      const destDir = path.join(destRoot, skill);
      if (!fs.existsSync(destDir)) {
        results.missing.push({ skill, destDir });
        continue;
      }
      if (!opts.dryRun) {
        fs.rmSync(destDir, { recursive: true, force: true });
      }
      results.removed.push({ skill, destDir });
    }
  }

  return results;
}

function isDirectInvocation() {
  if (!process.argv[1]) return false;
  try {
    const selfPath = fs.realpathSync(__filename);
    const entryPath = fs.realpathSync(process.argv[1]);
    return process.platform === "win32"
      ? selfPath.toLowerCase() === entryPath.toLowerCase()
      : selfPath === entryPath;
  } catch {
    return false;
  }
}

function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (err) {
    console.error(`Error: ${err.message}`);
    console.error('Run with "--help" for usage.');
    process.exit(2);
  }

  if (opts.command === "help") {
    printHelp();
    process.exit(0);
  }

  if (opts.command === "list") {
    console.log("Available user-invocable skills:");
    for (const s of AVAILABLE_SKILLS) {
      console.log(`  - ${s}`);
    }
    console.log(`\nSupported targets: ${Object.keys(TARGET_MAP).join(", ")}, all (or --dir <path>)`);
    process.exit(0);
  }

  if (opts.command === "install") {
    const res = installSkills(opts);
    const prefix = res.dryRun ? "[dry-run] " : "";
    for (const item of res.installed) {
      const tag = item.overwritten ? "OVERWRITE" : "INSTALL";
      console.log(`${prefix}${tag} ${item.skill} -> ${item.destDir}`);
    }
    for (const item of res.skipped) {
      console.warn(
        `${prefix}SKIP ${item.skill} -> ${item.destDir} (${item.reason}; pass --force to overwrite)`
      );
    }
    process.exit(res.skipped.length > 0 ? 1 : 0);
  }

  if (opts.command === "uninstall") {
    const res = uninstallSkills(opts);
    const prefix = res.dryRun ? "[dry-run] " : "";
    for (const item of res.removed) {
      console.log(`${prefix}REMOVE ${item.skill} <- ${item.destDir}`);
    }
    for (const item of res.missing) {
      console.log(`${prefix}ABSENT ${item.skill} (${item.destDir})`);
    }
    process.exit(0);
  }
}

if (isDirectInvocation()) {
  main();
}
