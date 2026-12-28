"use strict";
const TEXTS = {
  easy: [
    "the quick brown fox jumps over the lazy dog near the river bank",
    "good habits grow from small actions repeated every single day",
    "she packed her bag and walked to the station before the sun rose",
    "fresh bread and hot tea make a simple morning feel complete"
  ],
  medium: [
    "Learning to type without looking at the keyboard takes patience, but the speed you gain is worth every minute of practice.",
    "The committee agreed to publish the report on Friday, after reviewing the final numbers one more time together.",
    "When the train finally arrived, the platform was crowded with travellers carrying bags, coffee cups and hopeful plans."
  ],
  hard: [
    "const total = items.filter(i => i.price > 0).reduce((sum, i) => sum + i.price, 0);",
    "if (user.isAdmin && session.expiresAt > Date.now()) { grantAccess(user.id); }",
    "SELECT name, COUNT(*) AS orders FROM customers GROUP BY name ORDER BY orders DESC LIMIT 10;"
  ]
};
const $ = id => document.getElementById(id);
let duration = 60, level = "easy", target = "", startedAt = null, timerId = null, finished = false;

function pickText() {
  const pool = TEXTS[level];
  let next = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && next === target) next = pool[(pool.indexOf(next) + 1) % pool.length];
  return next;
}
function render() {
  const typed = $("input").value;
  $("prompt").innerHTML = [...target].map((ch, i) => {
    const cls = i < typed.length ? (typed[i] === ch ? "ok" : "err") : (i === typed.length ? "current" : "todo");
    return `<span class="${cls}">${ch === " " ? "&nbsp;" : ch.replace(/</g, "&lt;")}</span>`;
  }).join("");
  const correct = [...typed].filter((c, i) => c === target[i]).length;
  const elapsedMin = startedAt ? (Date.now() - startedAt) / 60000 : 0;
  $("wpm").textContent = elapsedMin > 0.02 ? Math.round((correct / 5) / elapsedMin) : 0;
  $("accuracy").textContent = typed.length ? Math.round(100 * correct / typed.length) + "%" : "100%";
  $("bar").style.width = Math.min(100, 100 * typed.length / target.length) + "%";
}
function reset() {
  clearInterval(timerId); timerId = null; startedAt = null; finished = false;
  target = pickText();
  $("input").value = ""; $("input").disabled = false;
  $("timer").textContent = duration; $("result").textContent = "";
  render(); $("input").focus();
}
function finish(reason) {
  if (finished) return;
  finished = true; clearInterval(timerId);
  const typed = $("input").value;
  const correct = [...typed].filter((c, i) => c === target[i]).length;
  const minutes = Math.max((Date.now() - startedAt) / 60000, 1 / 600);
  const wpm = Math.round((correct / 5) / minutes);
  const acc = typed.length ? Math.round(100 * correct / typed.length) : 100;
  $("input").disabled = true;
  $("result").textContent = `🏁 ${reason} — ${wpm} WPM at ${acc}% accuracy (${correct}/${target.length} characters correct).`;
  const history = JSON.parse(localStorage.getItem("keyflow-history") || "[]");
  history.unshift({ wpm, acc, level, duration, date: new Date().toLocaleDateString() });
  localStorage.setItem("keyflow-history", JSON.stringify(history.slice(0, 8)));
  showHistory();
}
function showHistory() {
  const history = JSON.parse(localStorage.getItem("keyflow-history") || "[]");
  $("best").textContent = history.length ? Math.max(...history.map(h => h.wpm)) : "—";
  $("history").innerHTML = history.length
    ? history.map(h => `<li><span><b>${h.wpm} WPM</b> · ${h.acc}% accuracy</span><span>${h.level} · ${h.duration}s · ${h.date}</span></li>`).join("")
    : '<li class="empty">No finished tests yet. Your last 8 results will appear here.</li>';
}
$("input").addEventListener("input", () => {
  if (finished) return;
  if (!startedAt && $("input").value.length) {
    startedAt = Date.now();
    timerId = setInterval(() => {
      const left = duration - Math.floor((Date.now() - startedAt) / 1000);
      $("timer").textContent = Math.max(left, 0);
      render();
      if (left <= 0) finish("Time's up");
    }, 250);
  }
  render();
  if ($("input").value.length >= target.length) finish("Text complete");
});
document.querySelectorAll(".duration").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".duration").forEach(x => x.classList.remove("active"));
  b.classList.add("active"); duration = Number(b.dataset.seconds); reset();
}));
document.querySelectorAll(".level").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".level").forEach(x => x.classList.remove("active"));
  b.classList.add("active"); level = b.dataset.level; reset();
}));
$("restart").addEventListener("click", reset);
showHistory(); reset();
