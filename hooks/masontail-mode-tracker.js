#!/usr/bin/env node
// masontail — UserPromptSubmit hook to track which masontail mode is active
// Inspects user input for /masontail commands and writes mode to flag file

const fs = require('fs');
const path = require('path');
const os = require('os');
const { getDefaultMode } = require('./masontail-config');

const flagPath = path.join(os.homedir(), '.claude', '.masontail-active');

let input = '';
process.stdin.on('data', chunk => { input += chunk; });
process.stdin.on('end', () => {
  try {
    // Strip UTF-8 BOM some shells prepend when piping (breaks JSON.parse)
    const data = JSON.parse(input.replace(/^\uFEFF/, ''));
    const prompt = (data.prompt || '').trim().toLowerCase();

    // Match /masontail commands
    if (prompt.startsWith('/masontail')) {
      const parts = prompt.split(/\s+/);
      const cmd = parts[0]; // /masontail, /masontail-review, /masontail:masontail, etc.
      const arg = parts[1] || '';

      let mode = null;

      if (cmd === '/masontail-review' || cmd === '/masontail:masontail-review') {
        mode = 'review';
      } else if (cmd === '/masontail' || cmd === '/masontail:masontail') {
        if (arg === 'lite') mode = 'lite';
        else if (arg === 'full') mode = 'full';
        else if (arg === 'ultra') mode = 'ultra';
        else if (arg === 'off') mode = 'off';
        else mode = getDefaultMode();
      }

      if (mode && mode !== 'off') {
        fs.mkdirSync(path.dirname(flagPath), { recursive: true });
        fs.writeFileSync(flagPath, mode);
      } else if (mode === 'off') {
        try { fs.unlinkSync(flagPath); } catch (e) {}
      }
    }

    // Detect deactivation
    if (/\b(stop masontail|normal mode)\b/i.test(prompt)) {
      try { fs.unlinkSync(flagPath); } catch (e) {}
    }
  } catch (e) {
    // Silent fail
  }
});
