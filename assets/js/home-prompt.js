/**
 * Home prompt card — Parallel-style tabs + mild type completion.
 * Cream palette only. Respects prefers-reduced-motion.
 */
(function () {
  const root = document.querySelector("[data-prompt-stage]");
  if (!root) {
    return;
  }

  const PROMPTS = {
    halo: {
      text: "Halo post-training competition: lessons and post-mortem",
      href: "pages/halo-competition.html",
      hint: "Ministral-3-8B LoRA entry; did not place. Results self-reported",
      tabId: "tab-halo",
    },
    laguna: {
      text: "py-bug-trace sweep explorer: Laguna-XS.2 12th of 29 models",
      href: "demos/laguna-py-bug-trace/?view=explorer.html",
      hint: "2nd on the hardest level. Heatmap and Pareto view",
      tabId: "tab-laguna",
    },
    digitaltwins: {
      text: "Digital Twins: Reality Check robotics hackathon entry",
      href: "pages/digital-twins-reality-check.html",
      hint: "Best simulation score 79.40, team-reported. No final rank claimed",
      tabId: "tab-digitaltwins",
    },
    agentvetter: {
      text: "AgentVetter dashboard: security scan for AI skills and MCP servers",
      href: "demos/agentvetter-dashboard/",
      hint: "Built at the Frontline hackathon in London",
      tabId: "tab-agentvetter",
    },
    extract: {
      text: "Charity doc-extract playground: 209 scored runs",
      href: "demos/playgroup-202602-docextract/",
      hint: "Best models about 0.95 F1. Latest snapshot plus history",
      tabId: "tab-extract",
    },
    hubs: {
      text: "Learning hubs: Superlinked SIE, Doubleword, Modal and AgentVetter security",
      href: "demos/superlinked-sie-learning-hub/",
      hint: "Dated, version-pinned docs reads with cost calculators",
      tabId: "tab-hubs",
    },
    github: {
      text: "awesome-ai-ml-dl: curated AI and ML resources on GitHub",
      href: "https://github.com/neomatrix369/awesome-ai-ml-dl",
      hint: "Also RagCheck, awesome-ai-ml-dl, and more",
      tabId: "tab-github",
    },
  };

  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const typedEl = root.querySelector("[data-prompt-typed]");
  const caretEl = root.querySelector("[data-prompt-caret]");
  const runEl = root.querySelector("[data-prompt-run]");
  const hintEl = root.querySelector("[data-prompt-hint]");
  const panel = root.querySelector('[role="tabpanel"]');
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let typeTimer = null;
  let holdTimer = null;
  let focusHeld = false;
  let hoverHeld = false;

  root.addEventListener("focusin", function () {
    focusHeld = true;
  });
  root.addEventListener("focusout", function (event) {
    if (!root.contains(event.relatedTarget)) {
      focusHeld = false;
    }
  });
  window.addEventListener("blur", function () {
    focusHeld = false;
  });
  if (panel) {
    panel.addEventListener("pointerenter", function (event) {
      if (event.pointerType === "mouse") {
        hoverHeld = true;
      }
    });
    panel.addEventListener("pointerleave", function () {
      hoverHeld = false;
    });
  }

  function clearTimers() {
    if (typeTimer) {
      window.clearTimeout(typeTimer);
    }
    if (holdTimer) {
      window.clearTimeout(holdTimer);
    }
    typeTimer = null;
    holdTimer = null;
  }

  function setMeta(key) {
    const prompt = PROMPTS[key];
    if (!prompt) {
      return;
    }
    if (runEl) {
      runEl.setAttribute("href", prompt.href);
    }
    if (hintEl) {
      hintEl.textContent = prompt.hint;
    }
    if (panel) {
      panel.setAttribute("aria-labelledby", prompt.tabId);
    }
  }

  function typePrompt(key) {
    const prompt = PROMPTS[key];
    if (!prompt || !typedEl) {
      return;
    }
    clearTimers();
    setMeta(key);
    if (caretEl) {
      caretEl.classList.remove("is-done");
    }

    if (reduceMotion) {
      typedEl.textContent = prompt.text;
      if (caretEl) {
        caretEl.classList.add("is-done");
      }
      return;
    }

    typedEl.textContent = "";
    let i = 0;
    const stepMs = 38;

    function tick() {
      i += 1;
      typedEl.textContent = prompt.text.slice(0, i);
      if (i < prompt.text.length) {
        typeTimer = window.setTimeout(tick, stepMs);
        return;
      }
      if (caretEl) {
        caretEl.classList.add("is-done");
      }
      scheduleNext(key);
    }

    tick();
  }

  function scheduleNext(key) {
    holdTimer = window.setTimeout(function () {
      if (focusHeld || hoverHeld) {
        scheduleNext(key);
        return;
      }
      const keys = Object.keys(PROMPTS);
      const next = keys[(keys.indexOf(key) + 1) % keys.length];
      activate(next, true);
    }, 4200);
  }

  function activate(key, fromAuto) {
    if (!PROMPTS[key]) {
      return;
    }
    tabs.forEach(function (t) {
      const on = t.getAttribute("data-prompt-key") === key;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });
    if (!fromAuto) {
      clearTimers();
    }
    typePrompt(key);
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activate(tab.getAttribute("data-prompt-key"), false);
    });
    tab.addEventListener("keydown", function (event) {
      if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) {
        return;
      }
      let target = null;
      if (event.key === "ArrowRight") {
        target = tabs[(index + 1) % tabs.length];
      } else if (event.key === "ArrowLeft") {
        target = tabs[(index - 1 + tabs.length) % tabs.length];
      } else if (event.key === "Home") {
        target = tabs[0];
      } else if (event.key === "End") {
        target = tabs[tabs.length - 1];
      }
      if (!target) {
        return;
      }
      event.preventDefault();
      target.focus();
      activate(target.getAttribute("data-prompt-key"), false);
    });
  });

  activate("halo", false);
})();
