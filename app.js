/* Calle Oslo: how the page behaves. All the words, numbers and pictures are in config.js. */
(() => {
  "use strict";
  const C = window.OSLO, V = C.villas;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const num = (n) => Number(n).toLocaleString("en-GB", { maximumFractionDigits: 2 });
  const two = (n) => String(n).padStart(2, "0");
  const pic = (id, small) => `assets/img/${id}${small ? "-s" : ""}.webp`;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const params = new URLSearchParams(location.search);

  const S = { v: 0, level: 0, room: -1, group: 0, pic: 0, render: true };
  let RENDERS = {};          // 3D plan renders, listed in assets/plans/renders.json once they are checked and placed
  const villa = () => V[S.v];
  const level = () => villa().levels[S.level];

  // ---------- the chosen villa: everything on the page follows it ----------
  function setVilla(i, force) {
    if (i === S.v && !force) return;
    S.v = i; S.level = 0; S.room = -1; S.group = 0; S.pic = 0;
    document.documentElement.dataset.villa = villa().key;
    document.querySelectorAll("[data-villa-btn]").forEach((b) => { const on = +b.dataset.villaBtn === i; b.classList.toggle("on", on); if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", on); });
    $("heroPics").querySelectorAll("img").forEach((im, k) => im.classList.toggle("on", k === i));
    const v = villa();
    $("heroFacts").innerHTML = [[v.beds, "Bedrooms"], [v.baths, "Bathrooms"], [num(Math.round(v.built)) + " m²", "Built"], [num(Math.round(v.plot)) + " m²", "Plot"]].map((f) => `<div><dd>${esc(f[0])}</dd><dt>${esc(f[1])}</dt></div>`).join("");
    document.querySelectorAll(".pick-card").forEach((c, k) => c.classList.toggle("on", k === i));
    renderLevels(); renderGallery(); renderCompare();
    $("story").innerHTML = `<h3>${esc(v.name)} <i>Villa</i></h3><p class="story-tag">${esc(v.tag)}</p>` + v.text.map((t) => `<p>${esc(t)}</p>`).join("");
    $("filesLabel").textContent = `${C.enquire.files} ${v.name}`;
    $("files").innerHTML = v.files.map((f) => `<a class="file" href="${esc(f[1])}" target="_blank" rel="noopener"><span>${esc(f[0])}</span><i>PDF ↗</i></a>`).join("");
    $("fVillaSel").selectedIndex = i;
  }

  // ---------- plans ----------
  function renderLevels() {
    $("levels").innerHTML = villa().levels.map((l, k) => `<button type="button" role="tab" data-k="${k}" class="${k === S.level ? "on" : ""}" aria-selected="${k === S.level}">${esc(l.name)}</button>`).join("");
    renderPlan();
  }
  function renderPlan() {
    const l = level(), v = villa();
    const im = $("planImg");
    const made = RENDERS[`${v.key}-${l.key}`], show = !!made && S.render;
    im.src = show ? `assets/plans/${made}` : `assets/plans/${v.key}-${l.key}.webp`;
    $("planStage").classList.toggle("render", show);
    $("planMode").hidden = !made;
    $("planIllus").hidden = !show; $("planIllus").textContent = C.plans.illus;
    $("planMode").querySelectorAll("button").forEach((b) => b.classList.toggle("on", (b.dataset.m === "render") === show));
    im.alt = `${v.name} Villa, ${l.name.toLowerCase()} plan`;
    $("planName").textContent = `${v.name} · ${l.name}`;
    $("rooms").innerHTML = l.rooms.map((r, k) => `<li><button type="button" data-k="${k}"><i>${two(k + 1)}</i><span>${esc(r[0])}</span><b>${num(r[1])} m²</b></button></li>`).join("");
    $("dots").innerHTML = l.rooms.map((r, k) => `<button type="button" class="dot" data-k="${k}" style="left:${(r[2] * 100).toFixed(2)}%;top:${(r[3] * 100).toFixed(2)}%" aria-label="${esc(r[0])}, ${num(r[1])} square metres"></button>`).join("");
    const sum = l.rooms.reduce((a, r) => a + r[1], 0);
    $("totalNo").textContent = `${num(Math.round(sum))} m² · ${l.rooms.length}`;
    selectRoom(-1);
  }
  function setLevel(k) {
    if (k === S.level) return;
    S.level = k; S.room = -1;
    $("levels").querySelectorAll("button").forEach((b, i) => { b.classList.toggle("on", i === k); b.setAttribute("aria-selected", i === k); });
    renderPlan();
  }
  // Show one room: the plan moves so the room is in the middle, and a card says what it is.
  function selectRoom(k) {
    S.room = k;
    const l = level(), move = $("planMove"), card = $("roomCard");
    $("rooms").querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === k));
    $("dots").querySelectorAll(".dot").forEach((b, i) => b.classList.toggle("on", i === k));
    $("planStage").classList.toggle("zoomed", k >= 0);
    $("whole").hidden = k < 0;
    if (k < 0) { move.style.transform = ""; card.hidden = true; return; }
    const r = l.rooms[k], s = window.innerWidth < 760 ? 2.6 : 2;
    const clampT = (t) => Math.min(0, Math.max((1 - s) * 100, t));
    move.style.transform = `translate(${clampT((0.5 - r[2] * s) * 100).toFixed(2)}%, ${clampT((0.5 - r[3] * s) * 100).toFixed(2)}%) scale(${s})`;
    $("roomName").textContent = r[0];
    $("roomSize").textContent = `${num(r[1])} m² · ${l.name}`;
    const im = $("roomPic");
    if (r[4]) { im.src = pic(r[4], true); im.alt = `${r[0]}, render`; im.hidden = false; } else im.hidden = true;
    card.hidden = false;
    const active = $("rooms").querySelector("button.on");
    if (active && active.scrollIntoView && $("rooms").scrollHeight > $("rooms").clientHeight) { const list = $("rooms"); list.scrollTop = active.parentElement.offsetTop - list.clientHeight / 2 + 20; }
  }

  function setRender(on) { S.render = on; const keep = S.room; renderPlan(); if (keep >= 0) selectRoom(keep); }

  // ---------- rooms gallery ----------
  let galFront = 0;
  function renderGallery() {
    $("galTabs").innerHTML = villa().rooms.map((g, k) => `<button type="button" role="tab" data-k="${k}" class="${k === S.group ? "on" : ""}" aria-selected="${k === S.group}">${esc(g.name)}<i>${g.pics.length}</i></button>`).join("");
    renderThumbs(); showPic(S.pic, true);
  }
  function renderThumbs() {
    const g = villa().rooms[S.group];
    $("galThumbs").innerHTML = g.pics.map((p, k) => `<button type="button" data-k="${k}" class="${k === S.pic ? "on" : ""}" aria-label="Picture ${k + 1}"><img src="${pic(p, true)}" alt="" loading="lazy"></button>`).join("");
  }
  function setGroup(k) {
    S.group = k; S.pic = 0;
    $("galTabs").querySelectorAll("button").forEach((b, i) => { b.classList.toggle("on", i === k); b.setAttribute("aria-selected", i === k); });
    renderThumbs(); showPic(0, true);
  }
  function showPic(k, quick) {
    const g = villa().rooms[S.group], n = g.pics.length;
    S.pic = ((k % n) + n) % n;
    const imgs = [$("galA"), $("galB")], next = imgs[1 - galFront], cur = imgs[galFront];
    const src = pic(g.pics[S.pic]);
    const swap = () => { next.classList.add("on"); cur.classList.remove("on"); galFront = 1 - galFront; };
    next.alt = `${villa().name} Villa, ${g.name.toLowerCase()}, picture ${S.pic + 1}`;
    if (next.getAttribute("src") === src) swap(); else { next.onload = swap; next.src = src; if (quick && next.complete) swap(); }
    $("galNo").textContent = two(S.pic + 1); $("galOf").textContent = `/ ${two(n)}`; $("galCap").textContent = `${villa().name} · ${g.name}`;
    $("galThumbs").querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === S.pic));
    $("galStage").classList.toggle("single", n < 2);
  }

  // ---------- numbers ----------
  function renderCompare() {
    $("cmpNames").innerHTML = `<span></span>` + V.map((v, k) => `<button type="button" data-villa-btn="${k}" class="${k === S.v ? "on" : ""}">${esc(v.name)}</button>`).join("");
    $("cmpRows").innerHTML = C.compare.rows.map((r) => {
      const max = Math.max(...V.map((v) => v[r[1]]));
      return `<div class="cmp-row"><span>${esc(r[0])}</span>` + V.map((v, k) => `<div class="bar${k === S.v ? " on" : ""}"><i style="--w:${((v[r[1]] / max) * 100).toFixed(1)}%"></i><b>${num(v[r[1]])} <small>${r[2]}</small></b></div>`).join("") + `</div>`;
    }).join("");
    $("cmpFacts").innerHTML = C.compare.facts.map((f) => `<div class="cmp-row plain"><span>${esc(f[0])}</span>` + V.map((v, k) => `<b class="${k === S.v ? "on" : ""}">${esc(v[f[1]])}</b>`).join("") + `</div>`).join("");
    $("cmpNames").querySelectorAll("button").forEach((b) => b.addEventListener("click", () => setVilla(+b.dataset.villaBtn)));
  }

  // ---------- everything that is built once ----------
  function build() {
    const set = (id, t) => { $(id).textContent = t; };
    $("introText").textContent = C.intro;
    set("markTitle", C.title); set("markPlace", C.place);
    $("switch").innerHTML = V.map((v, k) => `<button type="button" role="tab" data-villa-btn="${k}">${esc(v.name)}</button>`).join("");
    set("heroEyebrow", C.hero.eyebrow); $("heroLine").innerHTML = C.hero.line.map((l) => `<span>${esc(l)}</span>`).join(""); set("heroText", C.hero.text); set("heroCta", C.hero.cta);
    $("heroPics").innerHTML = V.map((v) => `<img src="${pic(v.hero)}" alt="">`).join("");
    $("heroNames").innerHTML = V.map((v, k) => `<button type="button" data-villa-btn="${k}"><small>${esc(v.number)}</small><b>${esc(v.name)}</b></button>`).join("");
    set("pickEyebrow", C.pick.eyebrow); set("pickTitle", C.pick.title); set("pickText", C.pick.text);
    $("pickCards").innerHTML = V.map((v, k) => `<article class="pick-card" data-k="${k}" tabindex="0"><img src="${pic(v.card)}" alt="${esc(v.name)} Villa at dusk" loading="lazy"><div class="pc-shade"></div>
      <p class="pc-status"><i></i>${esc(C.pick.status)} · ${esc(C.pick.price)}</p>
      <div class="pc-body"><small>${esc(v.number)}</small><h3>${esc(v.name)}</h3><p>${esc(v.tag)}</p>
      <dl><div><dd>${v.beds}</dd><dt>Bedrooms</dt></div><div><dd>${esc(v.baths)}</dd><dt>Bathrooms</dt></div><div><dd>${num(Math.round(v.built))}</dd><dt>m² built</dt></div><div><dd>${num(Math.round(v.plot))}</dd><dt>m² plot</dt></div></dl>
      <button type="button" class="btn light pc-open">${esc(C.pick.open)}</button></div></article>`).join("");
    set("plansEyebrow", C.plans.eyebrow); set("plansTitle", C.plans.title); set("plansText", C.plans.text); set("whole", C.plans.whole); set("totalLabel", C.plans.total); set("plansNote", C.plans.note);
    set("galEyebrow", C.gallery.eyebrow); set("galTitle", C.gallery.title); set("galText", C.gallery.text);
    set("cmpEyebrow", C.compare.eyebrow); set("cmpTitle", C.compare.title);
    set("finEyebrow", C.finishes.eyebrow); set("finTitle", C.finishes.title); set("finText", C.finishes.text);
    $("brands").innerHTML = C.finishes.brands.map((b) => `<li>${esc(b)}</li>`).join("");
    $("finList").innerHTML = C.finishes.items.map((f, k) => `<div class="fin${k ? "" : " open"}"><button type="button" aria-expanded="${k ? "false" : "true"}"><i>${two(k + 1)}</i><span>${esc(f[0])}</span><em></em></button><div class="fin-a"><p>${esc(f[1])}</p></div></div>`).join("");
    set("locEyebrow", C.location.eyebrow); set("locTitle", C.location.title); set("locText", C.location.text);
    $("near").innerHTML = C.location.near.map((n) => `<li>${esc(n)}</li>`).join("");
    $("locPics").innerHTML = C.location.pics.map((p, k) => `<img src="${pic(p)}" alt="${k ? "The coast near Marbella" : "Nueva Andalucía from above"}" loading="lazy">`).join("");
    const E = C.enquire, F = E.fields;
    set("enqEyebrow", E.eyebrow); set("enqTitle", E.title); set("enqText", E.text);
    $("enqMail").textContent = C.email; $("enqMail").href = `mailto:${C.email}`; $("enqPhone").textContent = C.phone; $("enqPhone").href = `tel:${C.phone.replace(/\s/g, "")}`;
    set("fFirst", F.first); set("fLast", F.last); set("fEmail", F.email); set("fPhone", F.phone); set("fVilla", F.villa); set("fWho", F.who); set("fButton", E.button);
    $("fVillaSel").innerHTML = V.map((v) => `<option>${esc(v.name)} Villa</option>`).join("");
    $("fWhoSel").innerHTML = E.who.map((w) => `<option>${esc(w)}</option>`).join("");
    set("footAgent", C.agent); set("footNote", C.footer);

    // clicks
    document.addEventListener("click", (e) => {
      const vb = e.target.closest("[data-villa-btn]");
      if (vb && !vb.closest("#cmpNames")) setVilla(+vb.dataset.villaBtn);
    });
    $("pickCards").addEventListener("click", (e) => {
      const card = e.target.closest(".pick-card"); if (!card) return;
      setVilla(+card.dataset.k);
      if (e.target.closest(".pc-open")) $("plans").scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    });
    $("pickCards").addEventListener("keydown", (e) => { const card = e.target.closest(".pick-card"); if (card && (e.key === "Enter" || e.key === " ") && e.target === card) { setVilla(+card.dataset.k); e.preventDefault(); } });
    $("levels").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setLevel(+b.dataset.k); });
    $("rooms").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) selectRoom(+b.dataset.k === S.room ? -1 : +b.dataset.k); });
    $("dots").addEventListener("click", (e) => { const b = e.target.closest(".dot"); if (b) selectRoom(+b.dataset.k === S.room ? -1 : +b.dataset.k); });
    $("whole").addEventListener("click", () => selectRoom(-1));
    $("planMode").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setRender(b.dataset.m === "render"); });
    $("galTabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setGroup(+b.dataset.k); });
    $("galThumbs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) showPic(+b.dataset.k); });
    $("galPrev").addEventListener("click", () => showPic(S.pic - 1));
    $("galNext").addEventListener("click", () => showPic(S.pic + 1));
    let sx = null;
    $("galStage").addEventListener("pointerdown", (e) => { if (!e.target.closest("button")) sx = e.clientX; });
    window.addEventListener("pointerup", (e) => { if (sx == null) return; const dx = e.clientX - sx; sx = null; if (Math.abs(dx) > 50) showPic(S.pic + (dx < 0 ? 1 : -1)); });
    window.addEventListener("keydown", (e) => {
      if (e.target.closest("input, select, textarea")) return;
      const r = $("galStage").getBoundingClientRect();
      if (r.top < innerHeight * 0.7 && r.bottom > innerHeight * 0.3) { if (e.key === "ArrowRight") showPic(S.pic + 1); if (e.key === "ArrowLeft") showPic(S.pic - 1); }
    });
    $("finList").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      const f = b.parentElement, open = !f.classList.contains("open");
      $("finList").querySelectorAll(".fin").forEach((x) => { x.classList.remove("open"); x.firstElementChild.setAttribute("aria-expanded", "false"); });
      if (open) { f.classList.add("open"); b.setAttribute("aria-expanded", "true"); }
    });
    $("form").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target, good = f.first.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()), msg = $("formMsg");
      msg.textContent = good ? E.ok : E.bad; msg.className = "form-msg " + (good ? "good" : "bad");
      if (good) { const keep = f.villa.selectedIndex; f.reset(); f.villa.selectedIndex = keep; }
    });

    // things that appear as you reach them, and the header's colours
    const io = new IntersectionObserver((list) => list.forEach((x) => { if (x.isIntersecting) x.target.classList.add("in"); }), { threshold: 0.18 });
    document.querySelectorAll("main > section").forEach((s) => io.observe(s));
    const sections = [...document.querySelectorAll("main > section, footer")], links = [...$("nav").querySelectorAll("a")];
    const chrome = () => {
      let tone = "dark", active = "";
      sections.forEach((s) => { const r = s.getBoundingClientRect(); if (r.top <= 40 && r.bottom > 40) tone = s.dataset.tone || tone; if (r.top <= innerHeight * 0.4 && r.bottom > innerHeight * 0.4) active = s.id; });
      $("top").dataset.tone = tone; $("top").classList.toggle("solid", scrollY > 40);
      links.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + active));
    };
    addEventListener("scroll", chrome, { passive: true }); addEventListener("resize", () => { chrome(); if (S.room >= 0) selectRoom(S.room); });
    chrome();
  }

  build();
  setVilla(0, true);
  const intro = $("intro");
  if (params.has("nointro") || reduced) intro.remove(); else { setTimeout(() => intro.classList.add("done"), 1500); setTimeout(() => intro.remove(), 2500); }
  document.documentElement.classList.add("ready");
  fetch("assets/plans/renders.json", { cache: "no-store" }).then((r) => (r.ok ? r.json() : {})).then((j) => { RENDERS = j || {}; renderPlan(); }).catch(() => {});
  window.__oslo = { S, C, V, setVilla, setLevel, selectRoom, setGroup, showPic, setRender };
})();
