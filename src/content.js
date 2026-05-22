const ROOT_ID = "codex-prefix-inject-root";
const STORAGE_KEY = "promptPrefix";
const RESUBMIT_FLAG = "__codexPrefixResubmit";

function getComposerTextarea() {
  return document.getElementById("prompt-textarea");
}

function getComposerForm() {
  const textarea = getComposerTextarea();
  return textarea ? textarea.closest("form") : null;
}

function getPrefixValue(textarea) {
  if (!textarea) {
    return "";
  }
  return textarea.value;
}

function setNativeValue(element, value) {
  const descriptor = Object.getOwnPropertyDescriptor(
    window.HTMLTextAreaElement.prototype,
    "value"
  );

  descriptor.set.call(element, value);
  element.dispatchEvent(new Event("input", { bubbles: true }));
}

function buildUi() {
  const root = document.createElement("div");
  root.id = ROOT_ID;

  const card = document.createElement("div");
  card.className = "codex-prefix-card";

  const header = document.createElement("div");
  header.className = "codex-prefix-header";

  const title = document.createElement("span");
  title.textContent = "Prompt Prefix";

  const status = document.createElement("span");
  status.className = "codex-prefix-status";
  status.textContent = "Saved automatically";

  header.append(title, status);

  const input = document.createElement("textarea");
  input.className = "codex-prefix-textarea";
  input.placeholder =
    "Add text here that should be prepended to every ChatGPT prompt.";

  const help = document.createElement("div");
  help.className = "codex-prefix-help";
  help.textContent =
    "The saved prefix is inserted above the current prompt right before submission.";

  input.addEventListener("input", () => {
    chrome.storage.sync.set({ [STORAGE_KEY]: input.value });
  });

  chrome.storage.sync.get([STORAGE_KEY], (result) => {
    input.value = typeof result[STORAGE_KEY] === "string" ? result[STORAGE_KEY] : "";
  });

  card.append(header, input, help);
  root.append(card);
  return root;
}

function ensureUi() {
  const textarea = getComposerTextarea();
  if (!textarea) {
    return;
  }

  const existing = document.getElementById(ROOT_ID);
  if (existing) {
    const parent = textarea.closest("form") || textarea.parentElement;
    if (parent && existing.parentElement !== parent) {
      existing.remove();
    } else {
      return;
    }
  }

  const host = textarea.closest("form") || textarea.parentElement;
  if (!host) {
    return;
  }

  host.insertBefore(buildUi(), host.firstChild);
}

function applyPrefixBeforeSubmit(form) {
  const composer = getComposerTextarea();
  const prefixInput = document.querySelector(`#${ROOT_ID} .codex-prefix-textarea`);
  if (!composer || !prefixInput) {
    return false;
  }

  const prefix = getPrefixValue(prefixInput);
  const prompt = composer.value;
  if (!prefix.trim() || !prompt.trim()) {
    return false;
  }

  const prefixedPrompt = `${prefix}\n\n${prompt}`;
  if (prompt.startsWith(`${prefix}\n\n`)) {
    return false;
  }

  setNativeValue(composer, prefixedPrompt);
  form[RESUBMIT_FLAG] = true;
  requestAnimationFrame(() => {
    form.requestSubmit();
    form[RESUBMIT_FLAG] = false;
  });
  return true;
}

document.addEventListener(
  "submit",
  (event) => {
    const form = getComposerForm();
    if (!form || event.target !== form) {
      return;
    }

    if (form[RESUBMIT_FLAG]) {
      return;
    }

    if (applyPrefixBeforeSubmit(form)) {
      event.preventDefault();
      event.stopPropagation();
    }
  },
  true
);

const observer = new MutationObserver(() => {
  ensureUi();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});

ensureUi();
