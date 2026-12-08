import { mkdirSync, writeFileSync } from "node:fs";

// One-Shot TypeScript Prompt Formula: a reusable, paste-ready prompt a
// developer hands to an AI coding agent to ship a clean, zero-bug
// TypeScript app in a single pass.
const ENTRY =
  "ROLE: senior TypeScript engineer building [APP] for [USER] with [STACK]. RULES: strict mode on; no `any`, `as`, @ts-ignore, or non-null assertions; every function typed, every error handled with Result or try-catch, no silent catch. BUILD: tests first - one failing test per feature, then minimal code to pass. VERIFY before calling it done: run `npm run build && npm run lint && npm test` until green, paste the full output, and list every file changed with one line each on what it does. If any gate fails, fix and re-run - never ship a red gate. VARIANTS: swap [APP]/[STACK] per project; keep the gates identical.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
