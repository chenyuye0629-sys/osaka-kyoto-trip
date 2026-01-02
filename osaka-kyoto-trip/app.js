// --- Expand/Collapse All
const daysEl = document.getElementById("days");
const allDetails = () => Array.from(daysEl.querySelectorAll("details.day"));

document.getElementById("btnExpandAll").addEventListener("click", () => {
  allDetails().forEach(d => d.open = true);
});

document.getElementById("btnCollapseAll").addEventListener("click", () => {
  allDetails().forEach(d => d.open = false);
});

// --- Jump to "today" (based on device date)
document.getElementById("btnToday").addEventListener("click", () => {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const key = `${yyyy}-${mm}-${dd}`;

  const target = allDetails().find(d => d.dataset.date === key) || allDetails()[0];
  if (!target) return;

  target.open = true;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
});

// --- Tabs
const tabs = document.querySelectorAll(".tab");
const panes = {
  food: document.getElementById("tab-food"),
  spots: document.getElementById("tab-spots"),
  buy: document.getElementById("tab-buy"),
  notes: document.getElementById("tab-notes"),
};

tabs.forEach(t => {
  t.addEventListener("click", () => {
    tabs.forEach(x => x.classList.remove("active"));
    t.classList.add("active");

    Object.values(panes).forEach(p => p.classList.remove("active"));
    panes[t.dataset.tab].classList.add("active");
  });
});

// --- Install hint
const btnInstallHint = document.getElementById("btnInstallHint");
const installHint = document.getElementById("installHint");
btnInstallHint.addEventListener("click", () => {
  installHint.hidden = !installHint.hidden;
});

// --- PWA: register service worker if supported
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
