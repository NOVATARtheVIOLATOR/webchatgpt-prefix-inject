# SPECIFICATIONS

## Functional Requirements
- `REQ-1`: The system must provide a Chrome extension options page that opens as a browser tab.
- `REQ-2`: The options page must include an on/off switch that controls whether prompt-prefix injection behavior is enabled.
- `REQ-3`: The options page must include a readonly output console positioned below the on/off switch and occupying the rest of the tab's available content area.
- `REQ-4`: The output console must use a grey visual treatment and must not be directly editable by the user.
- `REQ-5`: The output console must append log lines as significant, relevant, or important events occur, and as meaningful actions are taken by the extension.
- `REQ-6`: The system must implement a logging subsystem that emits entries for debugging and runtime inspection.
- `REQ-7`: The logging subsystem must record every significant, relevant, or important event or action taken across the extension's runtime surfaces.
- `REQ-8`: The output console must automatically follow new appended lines only when the console was already scrolled to the bottom before those new lines appeared.
- `REQ-9`: If the output console is not at the bottom when new lines appear, the system must append the new lines without forcing the user's scroll position to the bottom.
- `REQ-10`: The extension must detect ChatGPT tabs, including tabs that already have an open chat session and tabs that later load one.
- `REQ-11`: When enabled, the extension must inject a prefix text field above the main ChatGPT input field on eligible ChatGPT pages.
- `REQ-12`: The extension must prepend the configured prefix string to the outgoing prompt at submit time.
- `REQ-13`: The prefix field must support three display modes: `hidden`, `1-line`, and `larger`.
- `REQ-14`: The extension must provide a way to rescan existing tabs so already-open ChatGPT tabs can be brought under management.
- `REQ-15`: The extension must show status information for tabs currently using the extension.
- `REQ-16`: The extension must show overall/global extension status.
- `REQ-17`: The extension must track the total extra injected tokens using `tiktoken`.

## Non-Functional Requirements
- `NFR-1`: The extension must be easy to load into Chrome through an unpacked-extension workflow during development.
- `NFR-2`: The control surface must remain simple and operator-oriented rather than feature-dense.
- `NFR-3`: Logging must be useful for debugging real runtime behavior rather than only high-level milestones.
- `NFR-4`: The console-follow behavior must preserve readability by avoiding forced scroll jumps when the user is reviewing older log output.

## Interface Specifications
- The primary operator control surface is the extension options page in a browser tab.
- The options page layout for v1 is:
  - top: on/off switch
  - below: readonly grey output console filling the remaining area
- The injected ChatGPT-page interface is a prefix text field above the main prompt input.
- The prefix field mode control still exists, but the specific interaction mechanism remains unresolved.

## Data Specifications
- The system must persist at least:
  - enabled/disabled state
  - prefix text value
  - prefix display mode
  - log entries or the active log window needed for the output console
  - token totals used for injected-prefix accounting
- The exact persistence boundaries for per-tab versus global token totals remain unresolved.

## Security Requirements
- No SurrealDB usage is permitted for this project.
- The extension must limit its active behavior to relevant ChatGPT tabs and its own extension surfaces.
- The debug log must avoid turning into an unbounded uncontrolled dump of irrelevant noise.

## Constraints
- Complexity model is `Tier 1`, but all pipeline steps are still required.
- This run is file-backed for project/dev artifacts; do not introduce SurrealDB.
- The project uses the official track directories:
  - `src/` for source
  - `dist/` for build output
  - `tools/` for build tooling

## Out of Scope
- Support for browsers other than Chrome in v1.
- Rich multi-pane dashboard UI in the initial control surface.
- Full prompt-template management beyond prepend-prefix behavior.
- Arbitrary automation outside ChatGPT web tabs.

## Open Items
- How the prefix display mode is changed: explicit buttons, scroll/snap, or hybrid.
- Whether token totals are shown per tab, globally, or both.
- How a ChatGPT session is identified for token-accounting continuity across reloads or navigation.
- Exact status vocabulary for "tab currently using the extension" and overall/global status.
