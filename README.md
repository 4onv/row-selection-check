# Row Selection Check

**The table says “1 selected.” Which record will the bulk action use?**

Row Selection Check is a skill for Codex and Claude Code. It teaches agents to test selection by stable record ID across sorting, filtering, and pagination, including the IDs passed to the action.

## Install

[Download the skill ZIP](https://github.com/4onv/row-selection-check/releases/latest). Extract it and copy the entire `row-selection-check/` folder into your project's skills directory.

| Agent | Directory | Invoke |
| --- | --- | --- |
| Codex | `.agents/skills/` | `$row-selection-check` |
| Claude Code | `.claude/skills/` | `/row-selection-check` |

Keep `SKILL.md` and `references/` together. Try asking, “Sorting this grid moves a checked row to the wrong record. Reproduce it with stable IDs and verify the exact bulk-action targets before and after the fix.” [Codex skill docs](https://learn.chatgpt.com/docs/build-skills) · [Claude Code skill docs](https://code.claude.com/docs/en/skills)

## Run the demo

From a clone with Node.js 22+:

```sh
npm ci
npx playwright install chromium
npm run demo
npm test
```

Use `npx playwright install --with-deps chromium` if Linux browser libraries are missing. Run `npm run demo -- --json` for the browser trace.

The synthetic grid selects `doc-101`. After sorting, the broken version still displays “1 selected” but targets `doc-205`. In the fixed version, the checkmark and preview stay with `doc-101`. The filter case uses two records named Northwind to show why checking names alone can miss a regression. Browser tests also verify selection across two pages and explicit clearing from an empty view.

The demo's bulk preview lists IDs. It performs no writes. The fixture uses explicit per-record selection and synthetic data. Server-driven “select all matching” and live model performance are outside the demonstration. [Selection test recipe](skills/row-selection-check/references/selection-cases.md) · [November 27 research](docs/research-2026-11-27.md)

MIT licensed.
