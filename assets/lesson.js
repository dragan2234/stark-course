// Shared helpers for lesson pages.

export function setupExercises() {
  document.querySelectorAll(".exercise").forEach(ex => {
    const input = ex.querySelector("input"), fb = ex.querySelector(".feedback");
    const check = () => {
      const ok = input.value.trim() !== "" && +input.value === +ex.dataset.answer;
      const sr = document.documentElement.lang === "sr";
      fb.textContent = ok ? (sr ? "Tačno" : "Correct") : (sr ? "Ne još. Pokušaj ponovo" : "Not yet. Try again");
      fb.className = "feedback " + (ok ? "ok" : "no");
    };
    ex.querySelector("button").onclick = check;
    input.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
  });
}

// A table with one header row (labels) and any number of value rows.
// rows: [{ label, cell: (td, column) => void }]
export function table(el, header, rows, highlight = () => false) {
  el.replaceChildren();
  const head = el.insertRow();
  head.append(Object.assign(document.createElement("th"), { textContent: header.label }));
  header.columns.forEach((c, k) => {
    const th = Object.assign(document.createElement("th"), { textContent: c });
    if (highlight(k)) th.className = "dom";
    head.append(th);
  });
  rows.forEach(({ label, cell }) => {
    const tr = el.insertRow();
    tr.append(Object.assign(document.createElement("th"), { textContent: label }));
    header.columns.forEach((_, k) => {
      const td = tr.insertCell();
      cell(td, k);
      if (highlight(k) && !td.className) td.className = "dom";
    });
  });
}

export const BLUE = "background:#dbe6fd;color:#1d4ed8;font-weight:700";
