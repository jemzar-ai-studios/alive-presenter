"use strict";

// Hardened: a missing workbench piece (tablist, tab, or a referenced panel)
// must never abort the whole script — every lookup is guarded, and a
// workbench that cannot be understood is left as plain markup.

for (const workbench of document.querySelectorAll("[data-workbench]")) {
  try {
    const tablist = workbench.querySelector("[data-view-tabs]");
    if (!tablist) continue;
    const tabs = [...tablist.querySelectorAll("[data-view]")];
    const panels = tabs.map(tab => (tab.dataset.view ? document.getElementById(tab.dataset.view) : null));
    if (tabs.length === 0 || panels.some(panel => panel === null)) continue;

    tablist.setAttribute("role", "tablist");
    tabs.forEach((tab, index) => {
      const panel = panels[index];
      if (!panel) return;
      tab.id = panel.id + "-tab";
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      tab.addEventListener("click", () => selectView(index));
      tab.addEventListener("keydown", event => {
        let destination;
        switch (event.key) {
          case "ArrowLeft": destination = (index + tabs.length - 1) % tabs.length; break;
          case "ArrowRight": destination = (index + 1) % tabs.length; break;
          case "Home": destination = 0; break;
          case "End": destination = tabs.length - 1; break;
          default: return;
        }
        event.preventDefault();
        selectView(destination);
        tabs[destination]?.focus();
      });
    });

    function selectView(selected) {
      tabs.forEach((tab, index) => {
        const active = index === selected;
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        const panel = panels[index];
        if (panel) {
          panel.hidden = !active;
          panel.toggleAttribute("data-current", active);
        }
      });
    }

    selectView(0);
    tablist.hidden = false;
  } catch (error) {
    console.warn("[launch] workbench skipped:", error);
  }
}

const story = document.querySelector("[data-story-scroll]");
if (story && "IntersectionObserver" in window) {
  try {
    const links = story.querySelectorAll(".story-nav a");
    const chapters = story.querySelectorAll("[data-chapter]");
    const observer = new IntersectionObserver(entries => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-entered", "");
        for (const link of links) {
          if (link.hash === "#" + target.id) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        }
      }
    }, { rootMargin: "-14% 0px -38%", threshold: .15 });
    chapters.forEach(chapter => observer.observe(chapter));
  } catch (error) {
    console.warn("[launch] story tracking skipped:", error);
  }
}

const dialog = document.querySelector(".launch-dialog");
if (typeof dialog?.showModal === "function") {
  try {
    const canvas = dialog.querySelector("[data-dialog-image]");
    const title = dialog.querySelector("h2");
    const rawFile = dialog.querySelector("[data-dialog-file]");
    let opener;

    for (const link of document.querySelectorAll("[data-screen-file]")) {
      link.addEventListener("click", event => {
        try {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          const panel = link.closest("figure");
          const preview = panel?.querySelector("img");
          if (!panel || !preview || !canvas || !rawFile) return;
          const image = new Image(Number(preview.getAttribute("width")), Number(preview.getAttribute("height")));
          image.alt = preview.alt;
          image.src = link.href;
          rawFile.href = link.href;
          if (title) title.textContent = panel.querySelector("strong")?.textContent ?? "";
          canvas.replaceChildren(image);
          dialog.showModal();
          opener = link;
          event.preventDefault();
        } catch (error) {
          console.warn("[launch] screenshot dialog skipped:", error);
        }
      });
    }

    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => {
      canvas?.replaceChildren();
      opener?.focus({ preventScroll: true });
    });
  } catch (error) {
    console.warn("[launch] dialog wiring skipped:", error);
  }
}
