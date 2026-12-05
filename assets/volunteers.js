"use strict";

const printButton = document.querySelector("[data-print]");
if (printButton) {
  printButton.hidden = false;
  printButton.addEventListener("click", () => window.print());
}

const checklist = document.querySelector(".trial-list");
if (checklist) {
  const key = "alive-presenter-tuesday-trial-v1";
  const boxes = [...checklist.querySelectorAll("input[type=checkbox]")];
  const progress = document.querySelector("#trial-progress");
  const reset = document.querySelector("[data-trial-reset]");
  const summary = document.querySelector("[data-trial-summary]");

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (Array.isArray(saved)) {
      boxes.forEach((box) => { box.checked = saved.includes(box.value); });
    }
  } catch {
    // The checklist works in memory when browser storage is unavailable.
  }

  function updateProgress() {
    const completed = boxes.filter((box) => box.checked).map((box) => box.value);
    progress.textContent = completed.length === boxes.length
      ? "All five rehearsal steps complete."
      : completed.length + " of " + boxes.length + " steps complete.";

    try {
      localStorage.setItem(key, JSON.stringify(completed));
    } catch {
      // Keep the checklist usable when storage is blocked.
    }
  }

  checklist.addEventListener("change", updateProgress);
  reset.addEventListener("click", () => {
    boxes.forEach((box) => { box.checked = false; });
    updateProgress();
    boxes[0].focus();
  });
  updateProgress();
  summary.hidden = false;
}
