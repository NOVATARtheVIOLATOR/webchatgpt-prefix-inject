# REQUIREMENTS

## Project Name
webchatgpt-prefix-inject

## Summary
This project is a Chrome extension for ChatGPT web tabs that prepends a user-controlled prefix string to outgoing prompts at submission time. It must inject a prefix input field above the main ChatGPT input area, provide a simple extension control surface for enable/disable and tab management, and track the extra tokens introduced by the injected prefix. The extension must auto-detect relevant ChatGPT tabs, including tabs that already have an open chat session and tabs that load one later.

## Goals
- Provide an easy-to-load Chrome extension workflow.
- Inject a visible prefix text field above the main ChatGPT prompt input.
- Prepend the configured prefix string to the outgoing prompt when the prompt is submitted.
- Support enable/disable control from a simple extension control surface.
- Support rescanning existing tabs so already-open ChatGPT tabs can be brought under control.
- Show per-tab status for tabs currently using the extension.
- Show overall/global extension status.
- Auto-detect ChatGPT tabs and tabs that later load an open chat session.
- Provide prefix-field display modes including `hidden`, `1-line`, and `larger`.
- Track extra injected tokens using `tiktoken`.

## Non-Goals
- Full prompt-template management beyond a single prepend-prefix behavior.
- Arbitrary page automation outside ChatGPT web tabs.
- Broader browser support than Chrome in this initial run.
- Complex enterprise deployment, synchronization, or remote telemetry.
- A SurrealDB-backed subsystem mode for this project.

## Users and Roles
- Primary user: Commander Denis operating the extension in Chrome.
- No additional user-role model is currently required.

## Environment
- Platform: Chrome extension
- Browser target: Google Chrome
- Runtime context: ChatGPT web pages in Chrome tabs
- Local project root: `D:\CODEX\repos\prompt-work\webchatgpt-prefix-inject`
- Track source directory: `src/`
- Track build-output directory: `dist/`
- Track build-tooling directory: `tools/`

## Known Constraints
- Complexity model is fixed to `Tier 1`, but every pipeline step must still be performed, even if minimally.
- Do not use SurrealDB for this project; keep project/dev artifacts file-backed.
- The extension must work against ChatGPT web tabs and detect existing/open sessions.
- Token accounting must use `tiktoken`.
- The control surface must remain simple.

## Existing Context
- This is a new track-local Chrome extension project under the shared `prompt-work` repository.
- A minimal Manifest V3 scaffold already exists under `src/`.
- The track already has canonical directories for source (`src/`), build output (`dist/`), and build tooling (`tools/`).

## Success Criteria
- The extension can be loaded into Chrome with a straightforward unpacked-extension workflow.
- The extension exposes a simple control surface that can enable/disable behavior, rescan existing tabs, show which tabs are currently using the extension, and show overall status.
- On eligible ChatGPT tabs, the extension detects the tab/session state and injects a prefix text field above the main chat input.
- The user can switch the prefix field among `hidden`, `1-line`, and `larger` display modes.
- When enabled, submitted prompts are prefixed with the configured string.
- The extension tracks the total extra injected tokens using `tiktoken`.

## Open Questions
- Should the prefix-size control use an explicit mode switch, a scroll/snap interaction, or both?
- What exactly is the "simple tab" control surface: extension popup, options page, or dedicated extension page?
- Should token totals be shown per tab, globally, or both?
- How should a ChatGPT session be identified for token-accounting continuity across reloads or navigation?
