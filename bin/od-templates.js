#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");

// ── Paths ────────────────────────────────────────────────────────────────────
const TEMPLATE_DIR = path.resolve(__dirname, "..");
const REGISTRY_PATH = path.resolve(TEMPLATE_DIR, "registry.json");
const DESIGN_SYSTEMS_DIR = path.resolve(TEMPLATE_DIR, "design-systems");
const SKILLS_DIR = path.resolve(TEMPLATE_DIR, "skills");
const TEMPLATES_DIR = path.resolve(TEMPLATE_DIR, "templates");
const MANIFEST_PATH = path.resolve(TEMPLATE_DIR, "manifest.json");

// ── Registry (generated from manifest on prepublish) ─────────────────────────
let registry = null;

function loadRegistry() {
  if (registry) return registry;
  try {
    registry = JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8"));
  } catch {
    registry = buildRegistryFromFS();
  }
  return registry;
}

function buildRegistryFromFS() {
  const reg = { designSystems: {}, skills: {}, templates: {} };

  if (fs.existsSync(DESIGN_SYSTEMS_DIR)) {
    fs.readdirSync(DESIGN_SYSTEMS_DIR).forEach(name => {
      const dir = path.join(DESIGN_SYSTEMS_DIR, name);
      if (fs.statSync(dir).isDirectory()) {
        reg.designSystems[name] = dir;
      }
    });
  }

  if (fs.existsSync(SKILLS_DIR)) {
    fs.readdirSync(SKILLS_DIR).forEach(name => {
      const dir = path.join(SKILLS_DIR, name);
      if (fs.statSync(dir).isDirectory()) {
        reg.skills[name] = dir;
      }
    });
  }

  if (fs.existsSync(TEMPLATES_DIR)) {
    fs.readdirSync(TEMPLATES_DIR).forEach(name => {
      const dir = path.join(TEMPLATES_DIR, name);
      if (fs.statSync(dir).isDirectory()) {
        reg.templates[name] = dir;
      }
    });
  }

  return reg;
}

// ── Install helpers ───────────────────────────────────────────────────────────
function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return 0;
  fs.mkdirSync(dest, { recursive: true });
  let count = 0;
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      count += copyRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      count++;
    }
  }
  return count;
}

function installDesignSystem(name) {
  const src = path.join(DESIGN_SYSTEMS_DIR, name);
  const dest = findOpenDesignDir("design-systems", name);
  if (!dest) {
    console.warn(`⚠️  Could not auto-detect Open Design directory. Skipping design-system/${name}.`);
    console.warn(`   Manually copy ${src} to your Open Design design-systems/ folder.`);
    return 0;
  }
  const n = copyRecursive(src, dest);
  console.log(`✅ Design system '${name}' installed → ${dest} (${n} files)`);
  return n;
}

function installSkill(name) {
  const src = path.join(SKILLS_DIR, name);
  const dest = findOpenDesignDir("skills", name);
  if (!dest) {
    console.warn(`⚠️  Could not auto-detect Open Design directory. Skipping skill/${name}.`);
    console.warn(`   Manually copy ${src} to your Open Design skills/ folder.`);
    return 0;
  }
  const n = copyRecursive(src, dest);
  console.log(`✅ Skill '${name}' installed → ${dest} (${n} files)`);
  return n;
}

function installTemplate(name) {
  const src = path.join(TEMPLATES_DIR, name);
  const dest = path.join(process.cwd(), name);
  if (!fs.existsSync(src)) {
    console.warn(`⚠️  Template '${name}' not found.`);
    return 0;
  }
  const n = copyRecursive(src, dest);
  console.log(`✅ Template '${name}' installed → ${dest} (${n} files)`);
  return n;
}

function findOpenDesignDir(type, name) {
  // Look for open-design installation in common locations
  const candidates = [
    path.join(os.homedir(), "open-design", type),
    path.join(os.homedir(), "open-design", "design-systems"),
    path.join(os.homedir(), "open-design", "skills"),
    path.join(process.cwd(), "open-design", type),
    path.join(process.cwd(), "design-systems"),
    path.join(process.cwd(), "skills"),
  ];

  // Also check OD_HOME env var
  const odHome = process.env.OD_HOME;
  if (odHome) {
    candidates.unshift(path.join(odHome, type));
  }

  for (const dir of candidates) {
    if (fs.existsSync(dir)) {
      const target = path.join(dir, name);
      if (!fs.existsSync(target)) {
        return dir; // dir exists, we'll copy into it
      }
      // already exists — ask user
      return dir;
    }
  }
  return null;
}

function listComponents(reg) {
  console.log("\n📦 Available Design Systems:");
  const dsKeys = Object.keys(reg.designSystems);
  if (dsKeys.length === 0) {
    console.log("   (none found)");
  } else {
    dsKeys.forEach(k => {
      const meta = readComponentMeta(reg.designSystems[k], "design-system");
      console.log(`   • ${k}${meta ? `: ${meta}` : ""}`);
    });
  }

  console.log("\n🎨 Available Skills:");
  const skKeys = Object.keys(reg.skills);
  if (skKeys.length === 0) {
    console.log("   (none found)");
  } else {
    skKeys.forEach(k => {
      const meta = readComponentMeta(reg.skills[k], "skill");
      console.log(`   • ${k}${meta ? `: ${meta}` : ""}`);
    });
  }

  console.log("\n📁 Available Templates:");
  const tmKeys = Object.keys(reg.templates);
  if (tmKeys.length === 0) {
    console.log("   (none found)");
  } else {
    tmKeys.forEach(k => console.log(`   • ${k}`));
  }
  console.log();
}

function readComponentMeta(dir, type) {
  const mdPath = path.join(dir, "DESIGN.md") || path.join(dir, "SKILL.md");
  // design systems use DESIGN.md, skills use SKILL.md
  const file = type === "design-system"
    ? path.join(dir, "DESIGN.md")
    : path.join(dir, "SKILL.md");
  try {
    const content = fs.readFileSync(file, "utf8");
    const m = content.match(/^#\s+(.+)/m);
    return m ? m[1].trim() : null;
  } catch {
    return null;
  }
}

// ── Interactive mode ──────────────────────────────────────────────────────────
async function interactive() {
  const readline = require("readline");
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

  function ask(q) {
    return new Promise(res => rl.question(q, a => res(a)));
  }

  console.log("\n🚀 Open Design Templates Installer\n");
  console.log("This tool installs design systems, skills, and templates into your Open Design setup.\n");

  const reg = loadRegistry();
  listComponents(reg);

  console.log("What would you like to install?\n");
  console.log("  [1] Install ALL design systems");
  console.log("  [2] Install ALL skills");
  console.log("  [3] Install ALL of the above");
  console.log("  [4] Choose specific design systems");
  console.log("  [5] Choose specific skills");
  console.log("  [6] List only (no install)\n");

  const choice = await ask("Enter choice (1-6): ");
  let installed = 0;

  if (choice === "1") {
    Object.keys(reg.designSystems).forEach(k => { installed += installDesignSystem(k); });
  } else if (choice === "2") {
    Object.keys(reg.skills).forEach(k => { installed += installSkill(k); });
  } else if (choice === "3") {
    Object.keys(reg.designSystems).forEach(k => { installed += installDesignSystem(k); });
    Object.keys(reg.skills).forEach(k => { installed += installSkill(k); });
  } else if (choice === "4") {
    const names = Object.keys(reg.designSystems);
    console.log("\nAvailable:", names.join(", "));
    const input = await ask("Enter names (comma-separated): ");
    input.split(",").map(s => s.trim()).filter(Boolean).forEach(k => { installed += installDesignSystem(k); });
  } else if (choice === "5") {
    const names = Object.keys(reg.skills);
    console.log("\nAvailable:", names.join(", "));
    const input = await ask("Enter names (comma-separated): ");
    input.split(",").map(s => s.trim()).filter(Boolean).forEach(k => { installed += installSkill(k); });
  } else if (choice === "6") {
    listComponents(reg);
  } else {
    console.log("Invalid choice.");
  }

  rl.close();
  if (installed > 0) {
    console.log(`\n✨ Done. ${installed} file(s) installed. Restart Open Design to see new components.`);
  } else {
    console.log("\n👋 Nothing installed.");
  }
}

// ── CLI args ──────────────────────────────────────────────────────────────────
const args = process.argv.slice(2);

function getFlagvals(flag) {
  const out = [];
  let skip = false;
  for (let i = 0; i < args.length; i++) {
    if (skip) { skip = false; continue; }
    if (args[i] === flag && args[i + 1] && !args[i + 1].startsWith("--")) {
      out.push(args[i + 1]);
      skip = true;
    } else if (args[i].startsWith(flag + "=")) {
      out.push(args[i].slice(flag.length + 1));
    }
  }
  return out;
}

const hasFlag = f => args.includes(f);
const hasAll = () => hasFlag("--all") || hasFlag("-a");
const hasList = () => hasFlag("--list") || hasFlag("-l");
const hasHelp = () => args.includes("--help") || args.includes("-h");
const hasBuildRegistry = () => args.includes("--build-registry");
const dsFlags = getFlagvals("--design-system");
const skillFlags = getFlagvals("--skill");
const templateFlags = getFlagvals("--template");

// ── Main ─────────────────────────────────────────────────────────────────────
function main() {
  // --build-registry: generate registry.json from filesystem (called by prepublish)
  if (hasBuildRegistry()) {
    const r = buildRegistryFromFS();
    fs.writeFileSync(REGISTRY_PATH, JSON.stringify(r, null, 2));
    console.log(`✅ Registry built: ${Object.keys(r.designSystems).length} design systems, ${Object.keys(r.skills).length} skills`);
    return;
  }

  // --help
  if (hasHelp()) {
    console.log(` Usage: od-templates [options]
 Options:
   --all                    Install ALL design systems and skills
   --design-system <name>   Install a specific design system (can repeat)
   --skill <name>           Install a specific skill (can repeat)
   --template <name>        Install a specific project template
   --list, -l               List all available components
   --yes, -y                Skip confirmation prompts
   --help, -h               Show this help
   --build-registry          (internal) Build registry.json
`);
    return;
  }

  // --list
  if (hasList()) {
    listComponents(loadRegistry());
    return;
  }

  // No args → interactive
  if (args.length === 0 || hasAll()) {
    interactive();
    return;
  }

  // Specific installs
  const reg = loadRegistry();
  const yesFlag = hasFlag("--yes") || hasFlag("-y");
  let installed = 0;

  if (!yesFlag && (dsFlags.length || skillFlags.length || templateFlags.length)) {
    console.log("⚠️  This will write files to your Open Design directories.");
    console.log("   Use --yes to skip this warning.\n");
  }

  dsFlags.forEach(n => { installed += installDesignSystem(n); });
  skillFlags.forEach(n => { installed += installSkill(n); });
  templateFlags.forEach(n => { installed += installTemplate(n); });

  if (installed > 0) {
    console.log(`\n✨ ${installed} file(s) installed. Restart Open Design to see new components.`);
  }
}

main();