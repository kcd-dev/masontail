#!/usr/bin/env node
// masontail — Claude Code SubagentStart hook
//
// SessionStart context is parent-thread only and never reaches subagents, so
// without this every Task-spawned agent runs masontail-unaware (issue #252).
// When masontail mode is active, inject the same ruleset into each subagent.

const { getMasontailInstructions } = require('./masontail-instructions');
const { readMode, writeHookOutput } = require('./masontail-runtime');

const mode = readMode();

// Absent flag or off → masontail isn't active; inject nothing.
if (!mode || mode === 'off') {
  process.exit(0);
}

try {
  writeHookOutput('SubagentStart', mode, getMasontailInstructions(mode));
} catch (e) {
  // Silent fail — a stdout error at hook exit must not surface as a hook failure.
}
