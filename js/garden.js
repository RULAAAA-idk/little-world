/* THE HAPPINESS GARDEN — plant, water, bloom, read. Saves to localStorage. */
(function () {
  const { store, $, $$, pick, shuffle, flowerSVG, PETALS, CENTRES, toast, sparkle, reducedMotion, esc } = window.KW;
  const C = window.KUNJ.garden;
  const N = 9;
  const ink = 'stroke="#4a3b4f" stroke-width="2" stroke-linejoin="round"';

  let tool = "seed";
  let state = store.get("garden", null);
  if (!state || !Array.isArray(state.plots) || state.plots.length !== N) {
    state = { plots: Array.from({ length: N }, () => ({ stage: 0 })), order: shuffle(C.flowerMessages.map((_, i) => i)), ptr: 0, milestones: [] };
  }
  const save = () => store.set("garden", state);

  const stageEl = $("#garden-stage"), plotsEl = $("#garden-plots"), noteEl = $("#garden-note");

  function plotSVG(p) {
    let inner = `<ellipse cx="50" cy="164" rx="40" ry="9" fill="#a97f5a" ${ink}/><path d="M18 162 q32 -12 64 0" fill="none" stroke="#c9a17a" stroke-width="2"/>`;
    if (p.stage === 0) inner += `<text x="50" y="150" text-anchor="middle" font-family="Caveat" font-size="18" fill="#6c7d60" opacity=".75">plant me</text>`;
    if (p.stage === 1) inner += `<g class="grow"><circle cx="44" cy="156" r="3" fill="#6b4b33"/><circle cx="55" cy="157" r="2.6" fill="#6b4b33"/><path d="M70 160 v-26" stroke="#c9a17a" stroke-width="2.5"/><rect x="62" y="124" width="18" height="12" fill="#fffaf1" ${ink}/></g>`;
    if (p.stage === 2) inner += `<g class="grow"><path d="M50 160 v-26" stroke="#7ea06e" stroke-width="4" stroke-linecap="round"/><path d="M50 140 q-16 -2 -18 -14 q14 0 18 10z M50 136 q14 -4 18 -16 q-14 0 -18 12z" fill="#b9cfae" ${ink}/></g>`;
    if (p.stage === 3) inner += `<g class="grow"><path d="M50 160 Q47 130 50 100" fill="none" stroke="#7ea06e" stroke-width="4" stroke-linecap="round"/><path d="M50 130 q-18 -4 -22 -16 q16 0 22 12z" fill="#b9cfae" ${ink}/><path d="M42 102 q8 -26 16 0 q-8 8 -16 0z" fill="${p.petal}" ${ink}/></g>`;
    if (p.stage === 4) inner += `<g class="flower-g grow">${flowerSVG(p.type, p.petal, p.centre, p.h)}</g>`;
    return `<svg viewBox="0 0 100 172" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${inner}</svg>`;
  }
  const labels = ["empty patch — plant a seed", "a seed, waiting for water", "a little sprout — water it again", "a bud, almost there — one more drink", "a flower in bloom — tap to read it"];

  function render(changed) {
    if (changed === undefined) {
      plotsEl.innerHTML = state.plots.map((p, i) => `<button class="plot${p.stage === 4 ? " bloom" : ""}" data-i="${i}" aria-label="Patch ${i + 1}: ${labels[p.stage]}">${plotSVG(p)}</button>`).join("");
    } else {
      const b = plotsEl.children[changed], p = state.plots[changed];
      b.className = "plot" + (p.stage === 4 ? " bloom" : "");
      b.setAttribute("aria-label", `Patch ${changed + 1}: ${labels[p.stage]}`);
      b.innerHTML = plotSVG(p);
    }
    evolve();
  }

  function blooms() { return state.plots.filter(p => p.stage === 4).length; }

  function evolve() {
    const n = blooms();
    const waiting = state.plots.filter(p => p.stage > 0 && p.stage < 4).length;
    $("#garden-progress").textContent = n === 0 && waiting === 0 ? "an empty little garden, waiting for you" :
      `${n} flower${n === 1 ? "" : "s"} blooming${waiting ? ` · ${waiting} waiting for water` : ""}`;
    $("#garden-sun").setAttribute("fill", n >= 5 ? "#ffd97a" : n >= 3 ? "#fbe08f" : "#f9e3a1");
    $("#garden-rainbow").setAttribute("opacity", n >= 5 ? Math.min(.55, (n - 4) * .12) : 0);
    $(".critter.bee") ? ($(".critter.bee").hidden = n < 3) : 0;
    setButterflies(1 + Math.min(n, 6));
    for (const m of Object.keys(C.milestones).map(Number)) {
      if (n >= m && !state.milestones.includes(m)) { state.milestones.push(m); save(); setTimeout(() => toast(C.milestones[m], 3400), 900); }
    }
  }

  function showNote(html) {
    noteEl.innerHTML = html + `<span class="hand">(tap anywhere to close)</span>`;
    noteEl.hidden = false;
    clearTimeout(showNote.t); showNote.t = setTimeout(() => { noteEl.hidden = true; }, 9000);
  }
  noteEl.addEventListener("click", () => { noteEl.hidden = true; });

  function water(btn) {
    if (reducedMotion) return;
    for (let k = 0; k < 6; k++) {
      const d = document.createElement("span");
      d.className = "drop";
      d.style.left = (btn.offsetLeft + btn.offsetWidth / 2 - 20 + Math.random() * 40) + "px";
      d.style.top = (plotsEl.offsetTop + btn.offsetTop + btn.offsetHeight * .5) + "px";
      d.style.animationDelay = (k * 60) + "ms";
      plotsEl.parentElement.appendChild(d);
      setTimeout(() => d.remove(), 1200);
    }
  }

  plotsEl.addEventListener("click", (e) => {
    const b = e.target.closest(".plot"); if (!b) return;
    const i = +b.dataset.i, p = state.plots[i];
    if (p.stage === 4) {
      const msg = C.flowerMessages[p.msg];
      showNote(`<p>${esc(msg)}</p>`);
      const r = b.getBoundingClientRect(); sparkle(r.left + r.width / 2, r.top + r.height * .3, 6, ["✿", "♡", "✦"]);
      return;
    }
    if (tool === "seed") {
      if (p.stage === 0) {
        Object.assign(p, { stage: 1, type: Math.floor(Math.random() * 5), petal: pick(PETALS), centre: pick(CENTRES), h: 70 + Math.floor(Math.random() * 34) });
        save(); render(i);
      } else {
        toast("this one's planted — try the watering can 💧");
        flashTool("water");
      }
    } else {
      if (p.stage === 0) { toast("plant a seed here first 🌱"); flashTool("seed"); return; }
      water(b);
      p.stage++;
      if (p.stage === 4) {
        p.msg = state.order[state.ptr % state.order.length];
        state.ptr++;
        if (state.ptr % state.order.length === 0) state.order = shuffle(state.order);
        setTimeout(() => showNote(`<p>${esc(C.flowerMessages[p.msg])}</p>`), 500);
      }
      save(); setTimeout(() => render(i), reducedMotion ? 0 : 350);
    }
  });

  function setTool(t) {
    tool = t;
    $$(".tool").forEach(x => { const on = x.dataset.tool === t; x.classList.toggle("is-on", on); x.setAttribute("aria-checked", on); });
    stageEl.classList.toggle("tool-water", t === "water");
  }
  function flashTool(t) { const b = $(`.tool[data-tool="${t}"]`); b.animate([{ transform: "scale(1)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 500, iterations: 2 }); }
  $$(".tool").forEach(b => b.addEventListener("click", () => setTool(b.dataset.tool)));

  // hidden critters
  $$(".critter").forEach(b => b.addEventListener("click", () => {
    const key = b.dataset.secret;
    if (key === "stone") b.classList.add("lifted");
    showNote(`<p>${esc(C.hidden[key])}</p>`);
    const found = store.get("garden-secrets", []);
    if (!found.includes(key)) { found.push(key); store.set("garden-secrets", found); }
  }));
  // a bee joins once a few flowers bloom
  const bee = document.createElement("button");
  bee.className = "critter bee"; bee.dataset.secret = "bee"; bee.setAttribute("aria-label", "A bumblebee");
  bee.innerHTML = `<svg viewBox="0 0 40 30"><ellipse cx="20" cy="18" rx="12" ry="9" fill="#f3dd9b" stroke="#4a3b4f" stroke-width="2"/><path d="M16 10v16M22 9v18" stroke="#4a3b4f" stroke-width="3"/><ellipse cx="16" cy="7" rx="6" ry="5" fill="#fff" stroke="#4a3b4f" stroke-width="1.6" opacity=".8"/><ellipse cx="25" cy="7" rx="6" ry="5" fill="#fff" stroke="#4a3b4f" stroke-width="1.6" opacity=".8"/></svg>`;
  bee.style.cssText = "right:22%;top:30%;animation:bob 2.2s ease-in-out infinite";
  bee.hidden = true;
  bee.addEventListener("click", () => showNote(`<p>${esc(C.hidden.bee)}</p>`));
  stageEl.appendChild(bee);

  $("#garden-reset").addEventListener("click", () => {
    if (!confirm("Start a fresh season? Your current flowers will make way for new ones.")) return;
    state.plots = Array.from({ length: N }, () => ({ stage: 0 }));
    state.milestones = [];
    save(); render(); toast("a new season begins 🌱");
  });

  /* ---------- butterflies that wander like they have nowhere to be ---------- */
  const bfLayer = $("#butterflies");
  let bfs = [], running = false, raf = 0;
  const BF_COL = [["#f2c4ce", "#e79aab"], ["#cfc2e8", "#a48fd0"], ["#f3dd9b", "#e6b94f"], ["#bcd6e8", "#86b2d4"], ["#f6d9b8", "#e2a77a"]];
  function makeBF() {
    const [a, b] = pick(BF_COL);
    const el = document.createElement("button");
    el.className = "butterfly"; el.type = "button"; el.setAttribute("aria-label", "A butterfly");
    el.innerHTML = `<svg viewBox="0 0 34 28"><g class="wing"><path d="M17 14 C8 0 0 4 3 12 C5 18 12 17 17 14Z M17 14 C26 0 34 4 31 12 C29 18 22 17 17 14Z" fill="${a}" stroke="#4a3b4f" stroke-width="1.4"/><path d="M17 15 C11 24 5 22 7 18 M17 15 C23 24 29 22 27 18" fill="${b}" stroke="#4a3b4f" stroke-width="1.4"/></g><path d="M17 8v14" stroke="#4a3b4f" stroke-width="2" stroke-linecap="round"/></svg>`;
    el.addEventListener("click", () => toast(pick(["the butterfly says hi ♡", "it landed on your nose for a second. lucky.", "flutter flutter (that means 'you're lovely')", "it's showing off for you"])));
    bfLayer.appendChild(el);
    return { el, x: Math.random(), y: Math.random() * .5, p: Math.random() * 100, s: .6 + Math.random() * .7, lx: 0 };
  }
  function setButterflies(n) {
    while (bfs.length < n) bfs.push(makeBF());
    while (bfs.length > n) bfs.pop().el.remove();
    if (reducedMotion) bfs.forEach((b, i) => { b.el.style.transform = `translate(${(15 + i * 12) * stageEl.clientWidth / 100}px, ${40 + (i % 3) * 30}px)`; });
  }
  function tick(t) {
    const W = stageEl.clientWidth, H = stageEl.clientHeight;
    for (const b of bfs) {
      const k = t / 1000 * b.s + b.p;
      const x = (0.5 + 0.42 * Math.sin(k * 0.31) * Math.cos(k * 0.17 + b.p)) * (W - 40);
      const y = (0.12 + 0.35 * (0.5 + 0.5 * Math.sin(k * 0.43 + b.p * 2)) + 0.04 * Math.sin(k * 3.1)) * H;
      const dir = x < b.lx ? -1 : 1; b.lx = x;
      b.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scaleX(${dir}) rotate(${(Math.sin(k * 2) * 10).toFixed(1)}deg)`;
    }
    raf = requestAnimationFrame(tick);
  }
  if (!reducedMotion && "IntersectionObserver" in window) {
    new IntersectionObserver((en) => {
      const vis = en[0].isIntersecting;
      if (vis && !running) { running = true; raf = requestAnimationFrame(tick); }
      if (!vis && running) { running = false; cancelAnimationFrame(raf); }
    }).observe(stageEl);
  }

  render();
  window.KW.garden = { blooms };
})();
