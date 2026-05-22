# webchatgpt-prefix-inject

## Purpose

`webchatgpt-prefix-inject/` is the canonical home directory for the `webchatgpt-prefix-inject` track.

This track exists for a Chrome extension that adds a prompt-prefix input field to the ChatGPT web composer and prepends the configured prefix before prompt submission.

## Official Directories

- `src/`
  - official source-code directory for the extension implementation
- `dist/`
  - official build-output directory for the loadable extension artifact
- `tools/`
  - official directory for build scripts, build configuration, and other build-tooling support files

## Current Focus

- Manifest V3 scaffold now housed under `src/`.
- Inline prefix field injected into the ChatGPT composer area.
- Prefix persistence through `chrome.storage.sync`.

## Track Rule

When work is described as being done on the `webchatgpt-prefix-inject` track without an explicit path override, treat this directory as the default work root.

Within this track home:
- put extension source files under `src/`
- put generated build artifacts under `dist/`
- put build-tooling files under `tools/`

## Load In Chrome

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Choose Load unpacked.
4. Select the built extension output directory when it exists: `D:\CODEX\repos\prompt-work\webchatgpt-prefix-inject\dist`
