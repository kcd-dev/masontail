#!/usr/bin/env node

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');

const root = path.join(__dirname, '..');

function run(script, env, input = '') {
  return spawnSync(process.execPath, [path.join(root, 'hooks', script)], {
    env: { ...process.env, ...env },
    input,
    encoding: 'utf8',
  });
}

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'masontail-hooks-'));
const home = path.join(temp, 'home');
const pluginData = path.join(temp, 'plugin-data');
fs.mkdirSync(home, { recursive: true });

// USERPROFILE alongside HOME: os.homedir() reads USERPROFILE on Windows, HOME on POSIX.
const codexEnv = {
  HOME: home,
  USERPROFILE: home,
  PLUGIN_DATA: pluginData,
  MASONTail_DEFAULT_MODE: 'ultra',
};
const codexState = path.join(pluginData, '.masontail-active');

let result = run('masontail-activate.js', codexEnv);
assert.equal(result.status, 0, result.stderr);
assert.equal(fs.readFileSync(codexState, 'utf8'), 'ultra');
let output = JSON.parse(result.stdout);
assert.equal(output.systemMessage, 'MASONTail:ULTRA');
assert.match(
  output.hookSpecificOutput.additionalContext,
  /MASONTail MODE ACTIVE — level: ultra/,
);

result = run(
  'masontail-mode-tracker.js',
  codexEnv,
  JSON.stringify({ prompt: '@masontail lite' }),
);
assert.equal(result.status, 0, result.stderr);
assert.equal(fs.readFileSync(codexState, 'utf8'), 'lite');
output = JSON.parse(result.stdout);
assert.equal(output.systemMessage, 'MASONTail:LITE');

result = run(
  'masontail-mode-tracker.js',
  codexEnv,
  JSON.stringify({ prompt: 'normal mode' }),
);
assert.equal(result.status, 0, result.stderr);
assert.equal(fs.existsSync(codexState), false);
output = JSON.parse(result.stdout);
assert.equal(output.systemMessage, 'MASONTail:OFF');

const claudeEnv = {
  HOME: home,
  USERPROFILE: home,
  MASONTail_DEFAULT_MODE: 'full',
};
delete claudeEnv.PLUGIN_DATA;

result = run('masontail-activate.js', claudeEnv);
assert.equal(result.status, 0, result.stderr);
assert.equal(
  fs.readFileSync(path.join(home, '.claude', '.masontail-active'), 'utf8'),
  'full',
);

fs.rmSync(temp, { recursive: true, force: true });
console.log('hook compatibility checks passed');
