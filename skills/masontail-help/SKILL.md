---
name: masontail-help
description: >
  Quick-reference card for all masontail modes, skills, and commands.
  One-shot display, not a persistent mode. Trigger: /masontail-help,
  "masontail help", "what masontail commands", "how do I use masontail".
---

# Masontail Help

Display this reference card when invoked. One-shot, do NOT change mode,
write flag files, or persist anything.

## Levels

| Level | Trigger | What change |
|-------|---------|-------------|
| **Lite** | `/masontail lite` | Build what's asked, name the lazier alternative in one line. |
| **Full** | `/masontail` | The ladder enforced: YAGNI → stdlib → native → one line → minimum. Default. |
| **Ultra** | `/masontail ultra` | YAGNI extremist. Deletion before addition. Challenges requirements before building. |

Level sticks until changed or session end.

## Skills

| Skill | Trigger | What it does |
|-------|---------|--------------|
| **masontail** | `/masontail` | Lazy mode itself. Simplest solution that works. |
| **masontail-review** | `/masontail-review` | Over-engineering review: `L42: yagni: factory, one product. Inline.` |
| **masontail-audit** | `/masontail-audit` | Whole-repo over-engineering audit: ranked list of what to delete. |
| **masontail-debt** | `/masontail-debt` | Harvest `masontail:` shortcut comments into a tracked ledger. |
| **masontail-gain** | `/masontail-gain` | Measured-impact scoreboard: less code, less cost, more speed. |
| **masontail-help** | `/masontail-help` | This card. |

Codex uses `@masontail`, `@masontail-review`, and `@masontail-help`; Claude Code
and OpenCode use the slash-command forms above (OpenCode ships all six as
slash commands).

## Deactivate

Say "stop masontail" or "normal mode". Resume anytime with `/masontail`.
`/masontail off` also works.

## Configure Default Mode

Default mode = `full`, auto-active every session. Change it:

**Environment variable** (highest priority):
```bash
export MASONTail_DEFAULT_MODE=ultra
```

**Config file** (`~/.config/masontail/config.json`, Windows: `%APPDATA%\masontail\config.json`):
```json
{ "defaultMode": "lite" }
```

Set `"off"` to disable auto-activation on session start, activate manually
with `/masontail` when wanted.

Resolution: env var > config file > `full`.

## Update

Enable auto-update once: open `/plugin`, go to Marketplaces, pick masontail, Enable auto-update. Claude Code then pulls new versions at startup (run `/reload-plugins` when it prompts). Manual refresh: `/plugin marketplace update masontail` then `/reload-plugins`.

If `/plugin` is not recognized, your Claude Code is out of date. Update it (`npm install -g @anthropic-ai/claude-code@latest`, or `brew upgrade claude-code`) and restart. Other hosts use their own update flow.

## More

Full docs + examples: https://github.com/DietrichGebert/masontail
