/* Installateur-Lernapp – reines HTML/JS, keine Abhängigkeiten.
   Fortschritt liegt in localStorage unter STORAGE_KEY. */

const STORAGE_KEY = "installateur-lernapp-v1";
const STATUS = {
  open:   { label: "Offen",        cls: "b-open",   rank: 0 },
  viewed: { label: "Angeschaut",   cls: "b-viewed", rank: 1 },
  worked: { label: "Bearbeitet",   cls: "b-worked", rank: 2 },
  done:   { label: "Abgeschlossen",cls: "b-done",   rank: 3 }
};

/* ---------- Speicher ---------- */
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* ignorieren */ }
  return { lessons: {}, days: [] };
}
let state = loadState();
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  catch (e) { toast("Speichern nicht möglich (Browser-Speicher blockiert?)"); }
}
function ls(id) {
  if (!state.lessons[id]) state.lessons[id] = { status: "open", answers: {}, sections: {}, notes: "" };
  const l = state.lessons[id];
  l.answers ??= {}; l.sections ??= {}; l.notes ??= "";
  return l;
}
function today() { return new Date().toISOString().slice(0, 10); }
function markActiveDay() {
  if (!state.days.includes(today())) { state.days.push(today()); }
}
function setStatus(id, status, { onlyUpgrade = false } = {}) {
  const l = ls(id);
  if (onlyUpgrade && STATUS[status].rank <= STATUS[l.status].rank) return;
  l.status = status;
  const now = new Date().toISOString();
  if (status === "viewed" && !l.viewedAt) l.viewedAt = now;
  if (status === "worked") { l.workedAt = now; l.viewedAt ??= now; }
  if (status === "done") { l.doneAt = now; l.viewedAt ??= now; }
  markActiveDay();
  save();
}

/* ---------- Helfer ---------- */
const $app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = iso => iso ? new Date(iso).toLocaleString("de-AT", { dateStyle: "medium", timeStyle: "short" }) : "–";
function badge(status) { const s = STATUS[status] || STATUS.open; return `<span class="badge ${s.cls}">${s.label}</span>`; }
function toast(msg) {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 1800);
}
function streak() {
  const set = new Set(state.days); let n = 0; const d = new Date();
  if (!set.has(today())) d.setDate(d.getDate() - 1);
  while (set.has(d.toISOString().slice(0, 10))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

/* ---------- Lehrplan-Ansicht ---------- */
let filter = "all";
function renderPlan() {
  const total = LESSONS.length;
  const count = s => LESSONS.filter(l => ls(l.id).status === s).length;
  const done = count("done"), worked = count("worked"), viewed = count("viewed");
  const pct = n => (n / total * 100).toFixed(1);
  const next = LESSONS.find(l => ls(l.id).status !== "done" && LESSON_CONTENT[l.id]) || LESSONS.find(l => ls(l.id).status !== "done");

  let html = `
    <section class="card">
      <h1>Dein Lehrplan</h1>
      <p class="muted">Installations- und Gebäudetechnik – Schwerpunkt Gas/Sanitär &amp; Heizung (bzw. „Wasser und Wärme“ im neuen Lehrberuf).
      Plane 30–60 Minuten pro Tag. Eine Lerneinheit ≈ eine Tagesportion.</p>
      <div class="stats">
        <div class="stat"><div class="num">${done}/${total}</div><div class="lbl">abgeschlossen</div></div>
        <div class="stat"><div class="num">${worked + done}</div><div class="lbl">bearbeitet</div></div>
        <div class="stat"><div class="num">${state.days.length}</div><div class="lbl">Lerntage</div></div>
        <div class="stat"><div class="num">${streak()} 🔥</div><div class="lbl">Tage in Folge</div></div>
      </div>
      <div class="progress">
        <span class="p-done" style="width:${pct(done)}%"></span>
        <span class="p-worked" style="width:${pct(worked)}%"></span>
        <span class="p-viewed" style="width:${pct(viewed)}%"></span>
      </div>
      <div class="legend">
        <span><i style="background:var(--ok)"></i>Abgeschlossen</span>
        <span><i style="background:var(--info)"></i>Bearbeitet</span>
        <span><i style="background:var(--warn)"></i>Angeschaut</span>
      </div>
      ${next ? `<p style="margin-top:1rem"><a class="btn" href="#/lektion/${next.id}" style="text-decoration:none;display:inline-block">Weiter mit Lektion ${next.id}: ${esc(next.title)} →</a></p>` : ""}
    </section>
    <div class="filters">
      ${[["all", "Alle"], ["open", "Offen"], ["viewed", "Angeschaut"], ["worked", "Bearbeitet"], ["done", "Abgeschlossen"]]
        .map(([k, v]) => `<button class="chip-btn ${filter === k ? "active" : ""}" data-filter="${k}">${v}</button>`).join("")}
    </div>`;

  for (const [pid, phase] of Object.entries(PHASES)) {
    const inPhase = LESSONS.filter(l => l.phase == pid && (filter === "all" || ls(l.id).status === filter));
    if (!inPhase.length) continue;
    html += `<h2 class="phase-title">${esc(phase.name)}</h2><p class="muted" style="margin-top:-.4rem">${esc(phase.hint)}</p>`;
    let lastModule = null;
    for (const l of inPhase) {
      if (l.module !== lastModule) {
        html += `<div class="module-title">${esc(MODULES.find(m => m.id === l.module).name)}</div>`;
        lastModule = l.module;
      }
      const has = !!LESSON_CONTENT[l.id];
      html += `
        <a class="lesson-row ${has ? "" : "locked"}" href="#/lektion/${l.id}">
          <span class="nr">${l.id}</span>
          <span class="ttl">${esc(l.title)}${has ? "" : ' <span class="muted" style="font-size:.8rem">· Inhalt folgt</span>'}</span>
          <span class="meta">${l.units ? `${l.units}× 30–60 min` : "später"}</span>
          ${badge(ls(l.id).status)}
        </a>`;
    }
  }
  $app.innerHTML = html;
  $app.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => { filter = b.dataset.filter; renderPlan(); });
}

/* ---------- Lektions-Ansicht ---------- */
function renderLesson(id) {
  const lesson = LESSONS.find(l => l.id === id);
  if (!lesson) { $app.innerHTML = `<div class="card empty">Lektion nicht gefunden. <a href="#/">Zum Lehrplan</a></div>`; return; }
  const content = LESSON_CONTENT[id];
  const idx = LESSONS.indexOf(lesson);
  const prev = LESSONS[idx - 1], next = LESSONS[idx + 1];
  const mod = MODULES.find(m => m.id === lesson.module).name;

  if (content) setStatus(id, "viewed", { onlyUpgrade: true });
  const st = ls(id);

  const statusButtons = ["viewed", "worked", "done"].map(s =>
    `<button class="status-btn s-${s} ${st.status === s ? "on" : ""}" data-status="${s}">${s === "viewed" ? "👁 " : s === "worked" ? "✏️ " : "✅ "}${STATUS[s].label}</button>`
  ).join("") + `<button class="status-btn" data-status="open">↺ Zurücksetzen</button>`;

  let html = `
    <p><a href="#/">← Lehrplan</a></p>
    <section class="card">
      <div class="lesson-head">
        <div>
          <div class="muted" style="font-size:.85rem">${esc(mod)} · Lektion ${id} von ${LESSONS.length}</div>
          <h1>${esc(lesson.title)}</h1>
        </div>
        ${badge(st.status)}
      </div>
      <div class="status-bar">${statusButtons}</div>
      <div class="timestamps">
        Angeschaut: ${fmtDate(st.viewedAt)} · Bearbeitet: ${fmtDate(st.workedAt)} · Abgeschlossen: ${fmtDate(st.doneAt)}
      </div>
    </section>`;

  if (!content) {
    html += `
      <section class="card empty">
        <h3>Inhalt folgt</h3>
        <p class="muted">Diese Lektion ist im Lehrplan eingeplant, der Inhalt wird gerade erarbeitet.<br>
        Schreib im Lern-Chat „Lektion ${id}“, dann bekommst du den Inhalt zum Einfügen in <code>lessons.js</code>.</p>
      </section>`;
  } else {
    html += `<section class="card">${content.intro}</section>`;
    content.sections.forEach((s, i) => {
      const read = st.sections[i];
      html += `
        <details class="section" data-sec="${i}" ${i === 0 ? "open" : ""}>
          <summary>${esc(s.title)}${read ? '<span class="read">✓ gelesen</span>' : ""}</summary>
          <div class="body">${s.html}
            <button class="btn ghost" data-read="${i}">${read ? "✓ Als gelesen markiert" : "Abschnitt gelesen"}</button>
          </div>
        </details>`;
    });

    if (content.questions?.length) {
      html += `<section class="card"><h3>🧠 Verständnisfragen</h3>
        <p class="muted">Schreib zuerst deine eigene Antwort. Erst dann lässt sich die Lösung aufdecken.</p>`;
      content.questions.forEach((q, i) => {
        const a = st.answers[i] || {};
        html += `
          <div class="question" data-q="${i}">
            <div class="q">${i + 1}. ${esc(q.q)}</div>
            <textarea placeholder="Deine Antwort …" data-answer="${i}">${esc(a.text || "")}</textarea>
            <button class="btn" data-reveal="${i}" ${a.text?.trim() ? "" : "disabled"}>${a.revealed ? "Lösung ausblenden" : "Lösung anzeigen"}</button>
            <span class="saved-hint" data-saved="${i}"></span>
            ${a.revealed ? `
              <div class="solution"><strong>Musterlösung:</strong> ${esc(q.a)}</div>
              <div class="rating">Wie war deine Antwort?
                ${[["right", "✅ Richtig"], ["partly", "🟡 Teilweise"], ["wrong", "❌ Falsch"]].map(([k, v]) =>
                  `<button data-rate="${i}" data-val="${k}" class="${a.rating === k ? "on" : ""}">${v}</button>`).join("")}
              </div>` : ""}
          </div>`;
      });
      html += `</section>`;
    }

    if (content.task) html += `<section class="card"><h3>🛠️ Aufgabe</h3>${content.task}</section>`;

    html += `
      <section class="card">
        <h3>📝 Deine Notizen</h3>
        <textarea id="notes" style="min-height:140px" placeholder="Notizen, Fragen an den Ausbilder, Ergebnisse der Aufgabe …">${esc(st.notes)}</textarea>
        <span class="saved-hint" id="notes-saved"></span>
      </section>`;

    if (content.sources?.length) {
      html += `<section class="card"><h3>📚 Quellen &amp; weiterführende Links</h3><ul>
        ${content.sources.map(([t, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join("")}
      </ul></section>`;
    }
  }

  html += `<div class="nav-lessons">
    ${prev ? `<a class="btn ghost" style="text-decoration:none" href="#/lektion/${prev.id}">← Lektion ${prev.id}</a>` : "<span></span>"}
    ${next ? `<a class="btn ghost" style="text-decoration:none" href="#/lektion/${next.id}">Lektion ${next.id} →</a>` : ""}
  </div>`;

  $app.innerHTML = html;
  bindLesson(id, content);
}

function autoWorked(id, content) {
  const st = ls(id);
  const allAnswered = content.questions?.every((_, i) => st.answers[i]?.text?.trim());
  if (allAnswered && STATUS[st.status].rank < STATUS.worked.rank) {
    setStatus(id, "worked");
    toast("Alle Fragen beantwortet – Lektion als „Bearbeitet“ gespeichert");
    // Kein komplettes Neu-Rendern, damit ein gerade gestarteter Klick nicht verloren geht
    const head = $app.querySelector(".lesson-head .badge");
    if (head) head.outerHTML = badge("worked");
    $app.querySelectorAll(".status-btn[data-status]").forEach(b => b.classList.toggle("on", b.dataset.status === "worked"));
  }
}

function bindLesson(id, content) {
  $app.querySelectorAll("[data-status]").forEach(b => b.onclick = () => {
    const s = b.dataset.status;
    if (s === "open") {
      if (!confirm("Status dieser Lektion zurücksetzen? Antworten und Notizen bleiben erhalten.")) return;
      const l = ls(id); l.status = "open"; delete l.viewedAt; delete l.workedAt; delete l.doneAt; save();
    } else setStatus(id, s);
    toast(`Gespeichert: ${STATUS[s].label}`);
    renderLesson(id);
  });
  if (!content) return;

  $app.querySelectorAll("[data-read]").forEach(b => b.onclick = () => {
    const i = b.dataset.read; const l = ls(id);
    l.sections[i] = !l.sections[i]; save();
    const det = b.closest("details");
    b.textContent = l.sections[i] ? "✓ Als gelesen markiert" : "Abschnitt gelesen";
    const sum = det.querySelector("summary");
    sum.querySelector(".read")?.remove();
    if (l.sections[i]) {
      sum.insertAdjacentHTML("beforeend", '<span class="read">✓ gelesen</span>');
      det.open = false;
      const nextDet = det.nextElementSibling;
      if (nextDet?.tagName === "DETAILS") { nextDet.open = true; nextDet.scrollIntoView({ behavior: "smooth", block: "start" }); }
    }
  });

  let timers = {};
  $app.querySelectorAll("[data-answer]").forEach(t => t.oninput = () => {
    const i = t.dataset.answer; const l = ls(id);
    l.answers[i] = { ...(l.answers[i] || {}), text: t.value };
    $app.querySelector(`[data-reveal="${i}"]`).disabled = !t.value.trim();
    clearTimeout(timers[i]);
    timers[i] = setTimeout(() => {
      markActiveDay(); save();
      const h = $app.querySelector(`[data-saved="${i}"]`); if (h) h.textContent = "✓ gespeichert";
    }, 400);
  });
  $app.querySelectorAll("[data-answer]").forEach(t => t.onblur = () => autoWorked(id, content));

  $app.querySelectorAll("[data-reveal]").forEach(b => b.onclick = () => {
    const i = b.dataset.reveal; const l = ls(id);
    l.answers[i] = { ...(l.answers[i] || {}), revealed: !l.answers[i]?.revealed };
    save(); renderLesson(id);
    $app.querySelector(`[data-q="${i}"]`)?.scrollIntoView({ block: "center" });
  });
  $app.querySelectorAll("[data-rate]").forEach(b => b.onclick = () => {
    const i = b.dataset.rate; const l = ls(id);
    l.answers[i].rating = b.dataset.val; save();
    b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
  });

  const notes = document.getElementById("notes");
  let nt;
  notes.oninput = () => {
    ls(id).notes = notes.value;
    clearTimeout(nt);
    nt = setTimeout(() => { markActiveDay(); save(); document.getElementById("notes-saved").textContent = "✓ gespeichert"; }, 400);
  };
}

/* ---------- Daten: Export / Import ---------- */
function renderData() {
  $app.innerHTML = `
    <p><a href="#/">← Lehrplan</a></p>
    <section class="card">
      <h1>Fortschritt sichern</h1>
      <p>Dein Fortschritt (Status, Antworten, Notizen) liegt nur in <strong>diesem Browser auf diesem Gerät</strong>.
      Exportiere ihn regelmäßig als Datei – z. B. um am Handy weiterzulernen oder falls du den Browser-Verlauf löschst.</p>
      <button class="btn" id="exp">⬇ Fortschritt exportieren (.json)</button>
      <label class="btn ghost" style="display:inline-block">⬆ Fortschritt importieren
        <input type="file" id="imp" accept="application/json,.json" hidden>
      </label>
    </section>
    <section class="card">
      <h3>Alles zurücksetzen</h3>
      <p class="muted">Löscht alle Status, Antworten und Notizen in diesem Browser. Exportiere vorher, wenn du unsicher bist.</p>
      <button class="btn danger" id="reset">Alle Daten löschen</button>
    </section>`;

  document.getElementById("exp").onclick = () => {
    const blob = new Blob([JSON.stringify({ app: STORAGE_KEY, exportedAt: new Date().toISOString(), state }, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `lernfortschritt-${today()}.json`;
    a.click(); URL.revokeObjectURL(a.href);
  };
  document.getElementById("imp").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const data = JSON.parse(await f.text());
      const imported = data.state || data;
      if (!imported.lessons) throw new Error();
      if (!confirm("Aktuellen Fortschritt durch die importierte Datei ersetzen?")) return;
      state = { lessons: imported.lessons, days: imported.days || [] }; save();
      toast("Fortschritt importiert"); location.hash = "#/";
    } catch { toast("Datei konnte nicht gelesen werden"); }
  };
  document.getElementById("reset").onclick = () => {
    if (!confirm("Wirklich alle Lerndaten in diesem Browser löschen? Das kann nicht rückgängig gemacht werden.")) return;
    state = { lessons: {}, days: [] }; save(); toast("Alle Daten gelöscht"); location.hash = "#/";
  };
}

/* ---------- Router ---------- */
function route() {
  const h = location.hash.replace(/^#/, "") || "/";
  const m = h.match(/^\/lektion\/(\d+)/);
  if (m) renderLesson(Number(m[1]));
  else if (h.startsWith("/daten")) renderData();
  else renderPlan();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);
route();
