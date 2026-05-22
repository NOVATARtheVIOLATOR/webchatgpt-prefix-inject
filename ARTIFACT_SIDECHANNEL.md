# webchatgpt-prefix-inject - ARTIFACT SIDE CHANNEL

Last updated: 2026-05-22

## Purpose
Preserve unsettled UI/control details and later-stage implementation concerns without polluting the current requirements artifact.

## Deferred Items By Target Step

### Requirements
- None yet.

### Specs
- Decide whether the prefix-size control uses explicit buttons, scroll/snap, or a hybrid interaction.
- Define the precise tab-status vocabulary and overall-status rules.

### Architecture
- Define how injected-token accounting is keyed across tab reloads, URL changes, and ChatGPT session changes.
- Decide where `tiktoken` runs and how token counting is bridged into the extension runtime.

### Coding Plan
- Break implementation into UI injection, tab orchestration/status, token accounting, and control-surface work items.

### Coding
- None yet.

### Code Review
- None yet.

### QA
- Need later validation against already-open ChatGPT tabs, newly opened tabs, and tabs that navigate into an existing chat session after load.

## Arbitrary Carry-Forward Content
- Official track directories are:
  - `src/` for source code
  - `dist/` for build output
  - `tools/` for build tooling
- The current source scaffold is already in `src/`.

## Structured Link Hints
- Track frontier: `D:\CODEX\repos\prompt-work\notes\checkpoints\current-frontier-webchatgpt-prefix-inject.md`
- Track owned surfaces: `D:\CODEX\repos\prompt-work\notes\checkpoints\webchatgpt-prefix-inject-owned-surfaces.md`

## Resolved Or Incorporated
- SurrealDB is intentionally not used for this project; file-backed handling is part of the active run constraints.
- The primary simple control surface for v1 is the extension options page opened in a browser tab, with an on/off switch and a readonly grey output console below it.
- The output console auto-follows only when already at the bottom before new log lines arrive.
- A logging subsystem is required, and significant/relevant/important events and actions must be written to the log.
