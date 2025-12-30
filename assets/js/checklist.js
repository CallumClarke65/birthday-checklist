document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "birthdayChecklistState";

  const phrase = [
    "We", "are", "going", "on", "a",
    "family", "cycling", "holiday",
    "to", "the", "Netherlands!"
  ];

  // Suspense-driven reveal order
  const revealOrder = [
    1, 3, 0, 4, 2, 9, 8, 7, 5, 6, 10
  ];

  const tasks = document.querySelectorAll(".task");
  const checklist = document.getElementById("checklist");
  const phraseContainer = document.getElementById("phrase");
  const finalReveal = document.getElementById("final-reveal");
  const closeRevealBtn = document.getElementById("close-reveal");

  let state = {
    checked: Array(tasks.length).fill(false),
    revealedCount: 0
  };

  // Load saved state
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) state = JSON.parse(saved);

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Build phrase grid
  phrase.forEach(() => {
    const col = document.createElement("div");
    col.className = "col";

    const card = document.createElement("div");
    card.className = "word-card";
    card.textContent = "…";

    col.appendChild(card);
    phraseContainer.appendChild(col);
  });

  const cards = document.querySelectorAll(".word-card");

  function revealUpTo(count) {
    for (let i = 0; i < count; i++) {
      const idx = revealOrder[i];
      const card = cards[idx];
      if (!card.classList.contains("revealed")) {
        card.textContent = phrase[idx];
        card.classList.add("revealed");
      }
    }
  }

  // Restore state on load
  tasks.forEach((task, i) => {
    if (state.checked[i]) {
      task.checked = true;
      task.disabled = true;
      task.closest(".list-group-item").style.display = "none";
    }
  });

  revealUpTo(state.revealedCount);

  if (state.revealedCount === phrase.length) {
    finalReveal.classList.add("show");
  }

  // Handle checking items
  tasks.forEach((task, i) => {
    task.addEventListener("change", () => {
      if (!task.checked || state.checked[i]) return;

      state.checked[i] = true;
      task.disabled = true;
      saveState();

      const revealIdx = revealOrder[state.revealedCount];
      const card = cards[revealIdx];
      const li = task.closest(".list-group-item");

      setTimeout(() => {
        card.textContent = phrase[revealIdx];
        card.classList.add("revealed");
        state.revealedCount++;

        li.classList.add("hiding");
        setTimeout(() => li.remove(), 600);

        saveState();

        if (state.revealedCount === phrase.length) {
          setTimeout(() => finalReveal.classList.add("show"), 800);
        }
      }, 1000);
    });
  });

  // Close final reveal and restore checklist
  closeRevealBtn.addEventListener("click", () => {
    finalReveal.classList.remove("show");

    if (state.revealedCount === phrase.length) {
      checklist.innerHTML = "";

      state.checked.forEach((_, i) => {
        const li = document.createElement("li");
        li.className = "list-group-item";

        const input = document.createElement("input");
        input.type = "checkbox";
        input.className = "form-check-input me-2";
        input.checked = true;
        input.disabled = true;

        li.appendChild(input);
        li.appendChild(document.createTextNode(` Birthday task ${i + 1}`));
        checklist.appendChild(li);
      });
    }
  });
});
