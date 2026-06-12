<p align="center">
  <img src="assets/logo.png" width="220" alt="Masontail — the lazy senior dev">
</p>

<h1 align="center">Masontail</h1>

<p align="center">
  <em>A skill that makes your AI agent think like the laziest senior dev in the room —<br>
  because the best code is the code you never wrote.</em>
</p>

---

## The Problem

AI coding agents are overenthusiastic by default. Give them a simple task and they will:

- Write 200 lines where 5 would work
- Build custom implementations when the standard library already has it
- Add dependencies when a native feature exists
- Generate boilerplate nobody asked for
- Abstract everything, over-engineer everything

**Masontail fixes this.**

## What Masontail Is

Masontail is an AI agent skill. When it's active, the agent channels the energy of that one senior dev everyone knows: long masontail, oval glasses, seen it all, says nothing — then writes one line where you wrote fifty.

Before writing any code, the agent walks this ladder and stops at the first rung that holds:

```
1. Does this need to be built at all?          → YAGNI
2. Does the standard library already do this?  → use it
3. Does a native platform feature cover this?  → use it
4. Does an existing package solve this?        → use it
5. Can this be done in one line?               → do it
6. Only then: write the minimum code that works
```

Intentional simplifications are marked with a `masontail:` comment, so simple reads as deliberate — not naive.

## Examples

| Task | Without Masontail | With Masontail |
|---|---|---|
| [Email validation](examples/email-validation.md) | 27-line validator class | `"@" in email` — or let the confirmation mail reject it |
| [Date picker](examples/date-picker.md) | flatpickr + wrapper component | `<input type="date">` |
| [Sorting](examples/sorting.md) | hand-rolled quicksort | `arr.sort((a, b) => a - b)` |
| [Caching](examples/caching.md) | 120-line TTL cache class | `@lru_cache` — or nothing until you measure |
| [API endpoint](examples/api-endpoint.md) | 5 files of layers | 5 lines |

Full before/after in [examples/](examples/).

## Install

**Claude Code — plugin (full integration)**

```
/plugin marketplace add DietrichGebert/masontail
/plugin install masontail@masontail
```

Auto-activation every session, `/masontail` levels, `/masontail-review`, `/masontail-help`, `[MASONTail]` statusline badge. Restart Claude Code after install.

**Claude Code — skill only**

```bash
git clone https://github.com/DietrichGebert/masontail.git
cp -r masontail/skills/masontail ~/.claude/skills/   # personal, all projects
# or: cp -r masontail/skills/masontail .claude/skills/   # this project only
```

**Cursor** — copy [`.cursor/rules/masontail.mdc`](.cursor/rules/masontail.mdc) into your project.

**Windsurf** — copy [`.windsurf/rules/masontail.md`](.windsurf/rules/masontail.md).

**Cline** — copy [`.clinerules/masontail.md`](.clinerules/masontail.md).

**Aider** — `aider --read AGENTS.md` with [`AGENTS.md`](AGENTS.md) in the repo root.

**GitHub Copilot** — copy [`.github/copilot-instructions.md`](.github/copilot-instructions.md).

## Levels

| Level | Trigger | What changes |
|---|---|---|
| **lite** | `/masontail lite` | Builds what's asked, names the lazier alternative in one line. |
| **full** | `/masontail` | The ladder enforced. Questions necessity, stdlib first, shortest diff. Default. |
| **ultra** | `/masontail ultra` | YAGNI extremist. Deletion before addition. Challenges the requirement before building. |

Deactivate: say "stop masontail" / "normal mode", or `/masontail off`.

## Commands

| Command | What it does |
|---|---|
| `/masontail [lite\|full\|ultra\|off]` | Switch level |
| `/masontail-review` | Over-engineering review — `L42: yagni: factory, one product. Inline.` |
| `/masontail-help` | Reference card |

## Configure

The plugin auto-activates at `full` every session. Change the default:

```bash
export MASONTail_DEFAULT_MODE=ultra   # env var, highest priority
```

or `~/.config/masontail/config.json` (Windows: `%APPDATA%\masontail\config.json`):

```json
{ "defaultMode": "off" }
```

`off` = no auto-activation, `/masontail` still works on demand. Statusline badge (`[MASONTail]`, `[MASONTail:ULTRA]`) offers to configure itself if no statusline is set.

## Trigger Words

With Claude Code the skill activates on its own when you say any of:

`masontail` · `be lazy` · `lazy mode` · `simplest solution` · `minimal solution` · `yagni` · `do less` · `shortest path`

— or when you complain about over-engineering. Other tools apply rules files unconditionally.

## Token Savings

Masontail saves tokens on two levels at once:

1. **Shorter output** — less code written, fewer output tokens.
2. **Fewer follow-ups** — over-engineered code generates bug reports, refactor requests, and tests for logic that never needed to exist. Masontail prevents the complexity instead of compressing its description.

Measured (5 coding tasks, fresh agent per run, same model):

| Config | Agent tokens | Time | Code written |
|---|---|---|---|
| No skill | 161,955 | 479s | ~293 lines |
| Caveman | 138,410 | 136s | ~117 lines |
| **Masontail** | **135,709** | **127s** | **~47 lines** |

The no-skill baseline produced a 190-line countdown "dashboard" where masontail shipped 13 lines. Full data: [benchmarks/](benchmarks/).

## Comparison to Caveman

| | Caveman | Masontail |
|---|---|---|
| Core idea | Answer short | Solve minimal |
| Target | Response verbosity | Code complexity |
| Token savings | Output shorter | Output shorter **+ fewer follow-ups** |
| Character | Primitive caveman | Tired senior dev |

Same category — a character skill with a measurable effect — different problem. They stack nicely.

## License

[MIT](LICENSE). Masontail would have chosen the shortest license anyway.
