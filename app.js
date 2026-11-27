/* Quiz Sciences du Coran — logique (aucune dépendance) */
{
  const PARTS = window.PARTS || [];
  const BANK = window.QUESTIONS || [];
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const partLabel = id => (PARTS.find(p => p.id === id) || { label: id }).label;
  const LETTERS = ["A", "B", "C", "D"];

  /* ---------- réglages mémorisés ---------- */
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("sdc-quiz") || "{}"); } catch (e) { return {}; } },
    set(v) { try { localStorage.setItem("sdc-quiz", JSON.stringify(v)); } catch (e) {} }
  };
  const saved = store.get();
  let selected = new Set(saved.parts || PARTS.map(p => p.id));
  let count = saved.count || 20;
  $("hint").checked = !!saved.hint;
  $("instant").checked = saved.instant !== false;

  /* ---------- écran réglages ---------- */
  const groups = [...new Set(PARTS.map(p => p.group))];
  $("parts").innerHTML = groups.map(g => `<div class="group"><h3>${esc(g)}</h3>${
    PARTS.filter(p => p.group === g).map(p => {
      const n = BANK.filter(q => q.part === p.id).length;
      return `<label class="part"><input type="checkbox" value="${esc(p.id)}"><span>${esc(p.label)}</span><small>${n} question${n > 1 ? "s" : ""}</small></label>`;
    }).join("")}</div>`).join("");
  const boxes = [...$("parts").querySelectorAll("input")];

  const COUNTS = [10, 20, 50, "all"];
  $("counts").innerHTML = COUNTS.map(c => `<button type="button" role="radio" data-c="${c}">${c === "all" ? "Toutes" : c}</button>`).join("");

  const pool = () => BANK.filter(q => selected.has(q.part));
  const refreshSetup = () => {
    boxes.forEach(b => { b.checked = selected.has(b.value); });
    $("counts").querySelectorAll("button").forEach(b => b.setAttribute("aria-checked", String(b.dataset.c) === String(count)));
    const n = pool().length;
    const take = count === "all" ? n : Math.min(count, n);
    $("avail").textContent = n ? `${n} questions disponibles dans les parties choisies : tu en auras ${take}.` : "Choisis au moins une partie.";
    $("start").disabled = !n;
    $("start").textContent = n ? `Lancer le quiz (${take} questions)` : "Lancer le quiz";
    store.set({ parts: [...selected], count, hint: $("hint").checked, instant: $("instant").checked });
  };
  boxes.forEach(b => b.addEventListener("change", () => { b.checked ? selected.add(b.value) : selected.delete(b.value); refreshSetup(); }));
  $("counts").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; count = b.dataset.c === "all" ? "all" : +b.dataset.c; refreshSetup(); });
  document.querySelectorAll("[data-pick]").forEach(b => b.addEventListener("click", () => {
    const k = b.dataset.pick;
    selected = new Set(k === "all" ? PARTS.map(p => p.id) : k === "none" ? [] : PARTS.filter(p => p.id === "intro" || p.id.startsWith("1.")).map(p => p.id));
    refreshSetup();
  }));
  $("hint").addEventListener("change", refreshSetup);
  $("instant").addEventListener("change", refreshSetup);

  /* ---------- déroulé du quiz ---------- */
  let run = null; // { list, i, picks, results }

  const show = id => { ["setup", "quiz", "result"].forEach(s => { $(s).hidden = s !== id; }); window.scrollTo({ top: 0 }); };

  const start = questions => {
    run = {
      list: shuffle(questions).map(q => ({ q, order: shuffle([0, 1, 2, 3]) })),
      i: 0, results: [], picked: new Set(), checked: false
    };
    show("quiz");
    renderQ();
  };

  const renderQ = () => {
    const { q, order } = run.list[run.i];
    run.picked = new Set(); run.checked = false;
    const total = run.list.length;
    $("counter").textContent = `Question ${run.i + 1} / ${total}`;
    $("prog").style.width = `${(run.i / total) * 100}%`;
    const good = run.results.filter(r => r.ok).length;
    $("live").textContent = $("instant").checked && run.i ? `${good} / ${run.i} justes` : "";
    $("qpart").textContent = partLabel(q.part);
    $("qtext").textContent = q.text;
    const n = q.answers.length;
    $("qkind").textContent = $("hint").checked
      ? (n === 1 ? "Une seule bonne réponse" : `${n} bonnes réponses`)
      : "Une ou plusieurs bonnes réponses : coche tout ce qui est juste";
    $("choices").innerHTML = order.map((ci, k) =>
      `<button type="button" class="choice" role="checkbox" aria-checked="false" data-ci="${ci}"><span class="l">${LETTERS[k]}</span><span>${esc(q.choices[ci])}</span><span class="m"></span></button>`
    ).join("");
    $("feedback").hidden = true;
    $("check").hidden = false; $("check").disabled = true;
    $("next").hidden = true;
    $("next").textContent = run.i === total - 1 ? "Voir mon résultat" : "Question suivante";
    $("choices").querySelector(".choice").focus({ preventScroll: true });
  };

  const toggle = btn => {
    if (run.checked || !btn) return;
    const ci = +btn.dataset.ci;
    run.picked.has(ci) ? run.picked.delete(ci) : run.picked.add(ci);
    btn.setAttribute("aria-checked", run.picked.has(ci));
    $("check").disabled = run.picked.size === 0;
  };
  $("choices").addEventListener("click", e => toggle(e.target.closest(".choice")));

  const check = () => {
    if (run.checked || !run.picked.size) return;
    const { q } = run.list[run.i];
    const ans = new Set(q.answers);
    const ok = ans.size === run.picked.size && [...ans].every(a => run.picked.has(a));
    run.results.push({ q, ok, picked: [...run.picked] });
    run.checked = true;

    if (!$("instant").checked) { next(); return; }

    $("choices").querySelectorAll(".choice").forEach(b => {
      const ci = +b.dataset.ci, isAns = ans.has(ci), isPick = run.picked.has(ci);
      b.disabled = true;
      const m = b.querySelector(".m");
      if (isAns && isPick) { b.classList.add("ok"); m.textContent = "Juste"; }
      else if (isAns) { b.classList.add("miss"); m.textContent = "Oubliée"; }
      else if (isPick) { b.classList.add("bad"); m.textContent = "Fausse"; }
    });
    const fb = $("feedback");
    fb.className = "feedback " + (ok ? "right" : "wrong");
    $("verdict").textContent = ok ? "Bonne réponse !" : "Pas tout à fait.";
    $("expl").textContent = q.expl;
    $("src").textContent = "Source : " + q.src;
    fb.hidden = false;
    $("check").hidden = true; $("next").hidden = false; $("next").focus({ preventScroll: true });
  };

  const next = () => {
    run.i++;
    if (run.i >= run.list.length) return results();
    renderQ();
  };

  $("check").addEventListener("click", check);
  $("next").addEventListener("click", next);
  $("quit").addEventListener("click", () => { if (run && run.results.length) results(); else { show("setup"); refreshSetup(); } });

  document.addEventListener("keydown", e => {
    if ($("quiz").hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key.toLowerCase();
    const idx = ["1", "2", "3", "4"].indexOf(k) >= 0 ? +k - 1 : ["a", "b", "c", "d"].indexOf(k);
    if (idx >= 0) { toggle($("choices").querySelectorAll(".choice")[idx]); e.preventDefault(); }
    else if (e.key === "Enter") {
      if (!run.checked) { check(); e.preventDefault(); }
      else if (!$("next").hidden) { next(); e.preventDefault(); }
    }
  });

  /* ---------- résultats ---------- */
  const results = () => {
    const R = run.results, n = R.length, good = R.filter(r => r.ok).length;
    const pct = n ? Math.round(good / n * 100) : 0;
    $("score").textContent = `${good}/${n}`;
    $("scoreTxt").textContent = `${pct} % de bonnes réponses${n < run.list.length ? " (quiz arrêté avant la fin)" : ""}`;
    $("prog").style.width = "100%";

    const ids = PARTS.map(p => p.id).filter(id => R.some(r => r.q.part === id));
    $("byPart").innerHTML = ids.map(id => {
      const rs = R.filter(r => r.q.part === id), g = rs.filter(r => r.ok).length, p = Math.round(g / rs.length * 100);
      return `<div class="prow"><span>${esc(partLabel(id))}</span><div class="meter"><i class="${p < 60 ? "low" : ""}" style="width:${p}%"></i></div><b>${g}/${rs.length}</b></div>`;
    }).join("");

    const wrong = R.filter(r => !r.ok);
    $("wrongTitle").textContent = wrong.length ? `À revoir (${wrong.length})` : "Aucune erreur, bravo !";
    $("wrongList").innerHTML = wrong.map(r => `<div class="wrong">
        <p>${esc(partLabel(r.q.part))}</p>
        <h3>${esc(r.q.text)}</h3>
        <ul>${r.q.choices.map((c, i) => {
          const isAns = r.q.answers.includes(i), isPick = r.picked.includes(i);
          if (isAns) return `<li class="ok">${esc(c)}${isPick ? "" : " (oubliée)"}</li>`;
          if (isPick) return `<li class="bad">${esc(c)}</li>`;
          return "";
        }).join("")}</ul>
        <p>${esc(r.q.expl)} <em>Source : ${esc(r.q.src)}</em></p>
      </div>`).join("");
    $("retryWrong").hidden = !wrong.length;
    run.wrong = wrong.map(r => r.q);
    show("result");
  };

  $("retryWrong").addEventListener("click", () => start(run.wrong));
  $("again").addEventListener("click", () => begin());
  $("back").addEventListener("click", () => { show("setup"); refreshSetup(); });

  const begin = () => {
    const p = pool(); if (!p.length) return;
    const take = count === "all" ? p.length : Math.min(count, p.length);
    start(shuffle(p).slice(0, take));
  };
  $("start").addEventListener("click", begin);

  refreshSetup();
}
