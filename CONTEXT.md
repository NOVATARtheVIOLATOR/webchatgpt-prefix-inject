# webchatgpt-prefix-inject - CONTEXT

Last updated: 2026-05-22

## Project Identity
- Project path: `D:\CODEX\repos\prompt-work\webchatgpt-prefix-inject`
- SurrealDB namespace: intentionally unused for this project
- SurrealDB database: intentionally unused for this project
- Complexity model: `Tier 1`
- Artifact side channel path: `D:\CODEX\repos\prompt-work\webchatgpt-prefix-inject\ARTIFACT_SIDECHANNEL.md`

## Process State
- Latest completed mainline chain: 1
- Current active mainline step: 2 - Specifications
- Temporary excursion: none
- Return target after excursion: none
- Current step DB canonicalization status: intentionally disabled for this project; file-backed dev artifacts only

## Touched Steps Outside Mainline
- none

## Recent Process Journal
- 2026-05-22: Confirmed `Tier 1` and required that every pipeline step be performed, even if minimally.
- 2026-05-22: Confirmed that SurrealDB is not to be used for this project; subsystem state should remain file-backed in the track directory.
- 2026-05-22: Began Step 1 Requirements drafting from the already-specified extension behavior, control-surface needs, and token-accounting requirements.
- 2026-05-22: Step 1 Requirements was approved.
- 2026-05-22: Began Step 2 Specifications and resolved that the v1 control surface is an options page in a browser tab with an on/off switch and a readonly log console.

## Stage 1 Output - Requirements (compressed)
- approved requirements captured in `REQUIREMENTS.md`

## Stage 2 Output - Specs + Security/Perf (compressed)
- draft in progress

## Stage 3 Output - Architecture (compressed)
- not started

## Stage 4 Output - Coding Plan (compressed)
- not started

## Active Decisions Log
- 2026-05-22: Do not use SurrealDB for this project. Keep dev-subsystem state and project artifacts file-backed in the track directory.

## Open Items
- Whether the prefix-size control should be an explicit mode switch, a scroll/snap interaction, or both.
- Whether token totals should be tracked per tab only, globally only, or both.
- How a ChatGPT "session" should be identified for injected-token accounting when tabs navigate or reload.
- Exact status vocabulary for "tab currently using the extension" and overall/global status.

## DB Canonicalization Notes
- Structured DB canonicalization is intentionally disabled for this project because no Surreal-backed mode is implemented and the user explicitly directed file-backed handling instead.
