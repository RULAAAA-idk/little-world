/* THE PLAYGROUND — five little games (the sixth, the hamper, lives in Chapter 4) */
(function () {
  const { store, $, $$, pick, shuffle, toast, sparkle, reducedMotion, esc } = window.KW;
  let active = "stars", inView = false;
  const games = {};

  // canvas helper: match the canvas to its CSS size (crisp on retina)
  function fit(cv) {
    const r = cv.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(r.width * d) || cv.height !== Math.round(r.height * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    const ctx = cv.getContext("2d"); ctx.setTransform(d, 0, 0, d, 0, 0);
    return { ctx, w: r.width, h: r.height };
  }
  function starPath(ctx, x, y, r, rot = 0) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) { const a = rot + i * Math.PI / 5 - Math.PI / 2, rr = i % 2 ? r * .45 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    ctx.closePath();
  }

  /* ============ 1. CATCH FALLING STARS ============ */
  games.stars = (function () {
    const cv = $("#stars-canvas"), overlay = $("#stars-overlay"), status = $("#stars-status");
    let playing = false, raf = 0, stars = [], pops = [], basket = { x: 0.5 }, score = 0, tEnd = 0, last = 0, spawnT = 0;
    const LEN = 40000;
    function setX(clientX) { const r = cv.getBoundingClientRect(); basket.x = Math.max(.06, Math.min(.94, (clientX - r.left) / r.width)); }
    cv.addEventListener("pointerdown", e => { setX(e.clientX); cv.setPointerCapture && cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" && !e.pressure && e.buttons === 0) return; setX(e.clientX); });
    cv.addEventListener("touchmove", e => { e.preventDefault(); }, { passive: false });
    window.addEventListener("keydown", e => {
      if (!playing || active !== "stars") return;
      if (e.key === "ArrowLeft") { basket.x = Math.max(.06, basket.x - .06); e.preventDefault(); }
      if (e.key === "ArrowRight") { basket.x = Math.min(.94, basket.x + .06); e.preventDefault(); }
    });
    function start() {
      playing = true; stars = []; pops = []; score = 0; tEnd = performance.now() + LEN; last = performance.now(); overlay.hidden = true;
      status.textContent = "catch as many as you like ✦"; cv.focus && cv.setAttribute("tabindex", "0"); cv.focus();
      loop();
    }
    $("#stars-start").addEventListener("click", start);
    function end() {
      playing = false; cancelAnimationFrame(raf);
      const best = Math.max(score, store.get("stars-best", 0)); store.set("stars-best", best);
      const line = score >= 40 ? "That's basically a whole constellation." : score >= 20 ? "Your pocket is full of starlight now." : score >= 8 ? "A lovely little handful." : "Every one of them counts.";
      overlay.innerHTML = `<div><p>you caught ${score} star${score === 1 ? "" : "s"} ✦<br><span style="font-size:1.1rem">${line} (best: ${best})</span></p><button class="btn" id="stars-again">play again</button></div>`;
      overlay.hidden = false; $("#stars-again").addEventListener("click", start);
      status.textContent = "";
    }
    function loop(now = performance.now()) {
      const { ctx, w, h } = fit(cv);
      const dt = Math.min(50, now - last); last = now;
      spawnT -= dt;
      if (spawnT <= 0) { spawnT = 380 + Math.random() * 420; const r = Math.random(); stars.push({ x: Math.random() * (w - 30) + 15, y: -20, v: .08 + Math.random() * .1, kind: r < .08 ? "heart" : r < .2 ? "gold" : "star", rot: Math.random() * 6, sw: Math.random() * 6 }); }
      ctx.clearRect(0, 0, w, h);
      // little background stars
      ctx.fillStyle = "rgba(255,248,230,.5)";
      for (let i = 0; i < 30; i++) ctx.fillRect((i * 97) % w, (i * 53) % (h * .7), 1.5, 1.5);
      const bx = basket.x * w, by = h - 40, bw = Math.min(110, w * .24);
      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i]; s.y += s.v * dt; s.rot += .002 * dt; s.x += Math.sin((s.y + s.sw * 40) / 40) * .3;
        const r = s.kind === "gold" ? 15 : 11;
        if (s.y > by - 8 && s.y < by + 16 && Math.abs(s.x - bx) < bw / 2) {
          const pts = s.kind === "gold" ? 3 : s.kind === "heart" ? 2 : 1; score += pts;
          pops.push({ x: s.x, y: by - 10, t: 0, txt: "+" + pts }); stars.splice(i, 1); continue;
        }
        if (s.y > h + 20) { stars.splice(i, 1); continue; }
        if (s.kind === "heart") {
          ctx.fillStyle = "#f2a7b6"; ctx.strokeStyle = "#fff"; ctx.lineWidth = 1.5; ctx.beginPath();
          const x = s.x, y = s.y; ctx.moveTo(x, y + 8); ctx.bezierCurveTo(x - 14, y - 2, x - 6, y - 12, x, y - 4); ctx.bezierCurveTo(x + 6, y - 12, x + 14, y - 2, x, y + 8); ctx.fill(); ctx.stroke();
        } else {
          ctx.shadowColor = "#ffe39a"; ctx.shadowBlur = s.kind === "gold" ? 18 : 8;
          ctx.fillStyle = s.kind === "gold" ? "#ffd76a" : "#fff4c9"; starPath(ctx, s.x, s.y, r, s.rot); ctx.fill(); ctx.shadowBlur = 0;
        }
      }
      // basket
      ctx.save(); ctx.translate(bx, by);
      ctx.fillStyle = "#d9b48a"; ctx.strokeStyle = "#4a3b4f"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-bw / 2, 0); ctx.lineTo(bw / 2, 0); ctx.lineTo(bw / 2 - 10, 30); ctx.lineTo(-bw / 2 + 10, 30); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#b48c62"; ctx.lineWidth = 1.5; for (let y = 8; y < 30; y += 8) { ctx.beginPath(); ctx.moveTo(-bw / 2 + y / 3, y); ctx.lineTo(bw / 2 - y / 3, y); ctx.stroke(); }
      ctx.fillStyle = "#e79aab"; ctx.fillRect(-bw / 2 - 2, -4, bw + 4, 7);
      ctx.restore();
      // pops
      ctx.font = "22px Caveat, cursive"; ctx.textAlign = "center";
      for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.t += dt; ctx.fillStyle = `rgba(255,240,200,${1 - p.t / 800})`; ctx.fillText(p.txt, p.x, p.y - p.t / 20); if (p.t > 800) pops.splice(i, 1); }
      // hud
      const left = Math.max(0, Math.ceil((tEnd - now) / 1000));
      ctx.fillStyle = "#fff8e6"; ctx.textAlign = "left"; ctx.font = "24px Caveat, cursive"; ctx.fillText("✦ " + score, 14, 30);
      ctx.textAlign = "right"; ctx.fillText(left + "s", w - 14, 30);
      if (now >= tEnd) return end();
      if (playing && active === "stars" && inView && !document.hidden) raf = requestAnimationFrame(loop);
      else { playing && (pausedAt = now); }
    }
    let pausedAt = 0;
    function resume() { if (playing) { const now = performance.now(); if (pausedAt) { tEnd += now - pausedAt; pausedAt = 0; } last = now; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } else { const { ctx, w, h } = fit(cv); ctx.clearRect(0, 0, w, h); } }
    return { show: resume, hide() { cancelAnimationFrame(raf); if (playing) pausedAt = performance.now(); } };
  })();

  /* ============ 2. FEED THE CAT ============ */
  games.cat = (function () {
    const cat = $("#cat"), bubble = $("#cat-bubble"), meter = $("#cat-meter"), hearts = $("#cat-hearts");
    let full = store.get("cat-tummy", 30), timer = 0;
    const T = [
      { id: "fish", name: "fish", svg: `<svg viewBox="0 0 40 40"><path d="M6 20c8-10 18-10 24 0-6 10-16 10-24 0z" fill="#bcd6e8" stroke="#4a3b4f" stroke-width="2"/><path d="M30 20l8-7v14z" fill="#bcd6e8" stroke="#4a3b4f" stroke-width="2"/><circle cx="13" cy="18" r="1.8" fill="#4a3b4f"/></svg>`, says: ["FISH. my favourite.", "nom nom nom", "the fish was adequate. 10/10."] },
      { id: "milk", name: "milk", svg: `<svg viewBox="0 0 40 40"><ellipse cx="20" cy="26" rx="15" ry="7" fill="#fff" stroke="#4a3b4f" stroke-width="2"/><ellipse cx="20" cy="24" rx="11" ry="3.5" fill="#fdf6e8"/></svg>`, says: ["slurp slurp", "a little milk moustache. very dignified.", "mrrrp ♡"] },
      { id: "cookie", name: "cookie", svg: `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14" fill="#d9a46b" stroke="#4a3b4f" stroke-width="2"/><circle cx="15" cy="16" r="2" fill="#6b4b33"/><circle cx="24" cy="22" r="2" fill="#6b4b33"/><circle cx="17" cy="26" r="1.6" fill="#6b4b33"/></svg>`, says: ["a cat-safe biscuit. crunch.", "crunchy. approved.", "more. immediately."] },
      { id: "strawberry", name: "strawberry", svg: `<svg viewBox="0 0 40 40"><path d="M20 36C8 28 8 14 20 14s12 14 0 22z" fill="#e46a6a" stroke="#4a3b4f" stroke-width="2"/><path d="M14 14l6-6 6 6-6 2z" fill="#7ea06e" stroke="#4a3b4f" stroke-width="1.6"/></svg>`, says: ["*sniffs suspiciously* …fine. one lick.", "i am a cat. but okay. a tiny taste.", "fancy."] },
      { id: "salad", name: "salad", svg: `<svg viewBox="0 0 40 40"><path d="M6 20h28a14 12 0 0 1-28 0z" fill="#fff" stroke="#4a3b4f" stroke-width="2"/><circle cx="14" cy="17" r="5" fill="#b9cfae"/><circle cx="22" cy="15" r="6" fill="#9dbb8e"/><circle cx="28" cy="18" r="4" fill="#e46a6a"/></svg>`, says: ["absolutely not.", "do i LOOK like a rabbit", "*pushes bowl off the table*"] }
    ];
    $("#treats").innerHTML = T.map(t => `<button class="treat" type="button" data-t="${t.id}" aria-label="Give Mochi ${t.name}">${t.svg}<span>${t.name}</span></button>`).join("");
    function say(s) { bubble.textContent = s; bubble.animate([{ transform: "scale(.8)" }, { transform: "scale(1)" }], { duration: 250 }); }
    function upd() { meter.style.width = Math.max(4, Math.min(100, full)) + "%"; store.set("cat-tummy", full); }
    function heart(n = 3) { for (let i = 0; i < n; i++) { const h = document.createElement("div"); h.className = "heart-pop"; h.innerHTML = `<svg viewBox="0 0 48 48"><use href="#i-heart"/></svg>`; h.style.left = 40 + Math.random() * 20 + "%"; h.style.top = 30 + Math.random() * 20 + "%"; h.style.animationDelay = i * 120 + "ms"; hearts.appendChild(h); setTimeout(() => h.remove(), 1700); } }
    $("#treats").addEventListener("click", e => {
      const b = e.target.closest(".treat"); if (!b) return;
      const t = T.find(x => x.id === b.dataset.t);
      if (t.id === "salad") { say(pick(t.says)); return; }
      if (full >= 100) { say(pick(["so… full… must… nap.", "no more. i am a loaf now.", "zzz (food coma)"])); cat.classList.add("happy"); return; }
      full = Math.min(100, full + (t.id === "fish" ? 25 : t.id === "strawberry" ? 8 : 15));
      cat.classList.remove("munch"); void cat.offsetWidth; cat.classList.add("munch");
      say(pick(t.says)); upd(); heart(2);
      store.set("cat-meals", store.get("cat-meals", 0) + 1);
      if (full >= 100) setTimeout(() => { say("full and happy. thank you, Kunj ♡"); cat.classList.add("happy"); }, 900);
    });
    let pets = 0;
    cat.addEventListener("click", () => {
      pets++; cat.classList.add("happy"); heart(3);
      say(pick(["purrrrrrr", "prrr… (that means more)", "*slow blink* (cat for 'i love you')", "you may continue.", "mrrp ♡", "*leans into your hand*"]));
      clearTimeout(timer); timer = setTimeout(() => { if (full < 100) cat.classList.remove("happy"); }, 1800);
    });
    let decay = 0;
    return {
      show() { upd(); say(full >= 100 ? "zzz… (still full from earlier)" : full < 30 ? "mrrp? (hungry)" : "mrrp? (hi)"); decay = setInterval(() => { if (full > 0) { full -= 1; upd(); if (full < 100) cat.classList.remove("happy"); } }, 4000); },
      hide() { clearInterval(decay); }
    };
  })();

  /* ============ 3. POP CLOUDS ============ */
  games.clouds = (function () {
    const sky = $("#cloud-sky"), countEl = $("#cloud-count");
    let popped = store.get("clouds-popped", 0), raf = 0, clouds = [], spawn = 0, last = 0, on = false;
    const SURPRISE = ["a hug!", "a tiny rainbow", "✦ sparkles ✦", "just air. sorry.", "a compliment: you're lovely", "a lost sock??", "♡", "a raindrop that says hi", "one (1) good thought", "a nap, for later", "nothing. but well done", "a bit of sunshine"];
    const COLS = ["#ffffff", "#fdf0f4", "#f4f0fd", "#fffaf0"];
    function upd() { countEl.textContent = popped ? `${popped} popped` : "tap a cloud"; }
    function add(w) {
      const b = document.createElement("button"); b.type = "button"; b.className = "pcloud"; b.setAttribute("aria-label", "A cloud — tap to pop");
      const sc = .7 + Math.random() * .6; b.style.width = 110 * sc + "px";
      b.innerHTML = `<svg viewBox="0 0 110 64"><path d="M22 56a16 16 0 0 1 0-32 22 22 0 0 1 42-8 18 18 0 0 1 24 10 15 15 0 0 1 2 30z" fill="${pick(COLS)}" stroke="#4a3b4f" stroke-width="2.4" stroke-linejoin="round"/><circle cx="44" cy="40" r="2" fill="#4a3b4f"/><circle cx="60" cy="40" r="2" fill="#4a3b4f"/><path d="M48 46q4 4 8 0" fill="none" stroke="#4a3b4f" stroke-width="2"/></svg>`;
      const c = { el: b, x: -130, y: 20 + Math.random() * (sky.clientHeight - 100), v: .025 + Math.random() * .035, bob: Math.random() * 6 };
      if (w) c.x = Math.random() * (sky.clientWidth - 100);
      b.addEventListener("click", () => {
        b.classList.add("popped"); popped++; store.set("clouds-popped", popped); upd();
        const r = sky.getBoundingClientRect(), br = b.getBoundingClientRect();
        if (Math.random() < .6) { const w = document.createElement("span"); w.className = "cloud-word"; w.textContent = pick(SURPRISE); w.style.left = Math.max(4, Math.min(br.left - r.left, r.width - 180)) + "px"; w.style.top = br.top - r.top + "px"; sky.appendChild(w); setTimeout(() => w.remove(), 2300); }
        sparkle(br.left + br.width / 2, br.top + br.height / 2, 5, ["·", "✧", "○"]);
        clouds = clouds.filter(x => x !== c); setTimeout(() => b.remove(), 500);
        if (popped % 25 === 0) toast(`${popped} clouds popped! the sky is very clear now ☀`);
      });
      sky.appendChild(b); clouds.push(c);
    }
    function loop(now) {
      const dt = Math.min(50, now - last); last = now; spawn -= dt;
      if (spawn <= 0 && clouds.length < 7) { add(false); spawn = 900 + Math.random() * 1400; }
      const W = sky.clientWidth;
      for (const c of clouds.slice()) {
        c.x += c.v * dt * (reducedMotion ? .3 : 1);
        c.el.style.transform = `translate(${c.x}px, ${c.y + Math.sin(now / 900 + c.bob) * 6}px)`;
        if (c.x > W + 20) { c.el.remove(); clouds = clouds.filter(x => x !== c); }
      }
      if (on) raf = requestAnimationFrame(loop);
    }
    return {
      show() { upd(); if (!clouds.length) for (let i = 0; i < 4; i++) add(true); on = true; last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); },
      hide() { on = false; cancelAnimationFrame(raf); }
    };
  })();

  /* ============ 4. MEMORY ============ */
  games.memory = (function () {
    const grid = $("#memory-grid"), status = $("#memory-status");
    const ICONS = [["gift", "a gift"], ["flower", "a flower"], ["star", "a star"], ["moon", "a moon"], ["cat", "a cat"], ["heart", "a heart"], ["ribbon", "a ribbon"], ["cloud", "a cloud"]];
    let open = [], moves = 0, matched = 0, lock = false;
    function deal() {
      const deck = shuffle([...ICONS, ...ICONS]);
      open = []; moves = 0; matched = 0; lock = false; status.textContent = "";
      grid.innerHTML = deck.map(([id, label], i) => `<button class="mcard" type="button" data-id="${id}" data-label="${label}" aria-label="Card ${i + 1}, face down"><span class="inner"><span class="face back"></span><span class="face front"><svg viewBox="0 0 48 48"><use href="#i-${id}"/></svg></span></span></button>`).join("");
    }
    grid.addEventListener("click", e => {
      const c = e.target.closest(".mcard"); if (!c || lock || c.classList.contains("up") || c.classList.contains("matched")) return;
      c.classList.add("up"); c.setAttribute("aria-label", c.dataset.label); open.push(c);
      if (open.length === 2) {
        moves++; const [a, b] = open;
        if (a.dataset.id === b.dataset.id) {
          a.classList.add("matched"); b.classList.add("matched"); a.classList.remove("up"); b.classList.remove("up");
          a.setAttribute("aria-label", a.dataset.label + ", matched"); b.setAttribute("aria-label", b.dataset.label + ", matched");
          open = []; matched++;
          status.textContent = pick(["a pair!", "nice one ✦", "look at you go", "matched ♡"]);
          if (matched === 8) {
            const best = Math.min(moves, store.get("memory-best", 999)); store.set("memory-best", best);
            status.textContent = `all matched in ${moves} moves ✦ ${moves <= 12 ? "that's a brilliant memory." : "lovely work."} (best: ${best})`;
            const r = grid.getBoundingClientRect(); sparkle(r.left + r.width / 2, r.top + r.height / 2, 16);
          }
        } else {
          lock = true; status.textContent = "";
          setTimeout(() => { [a, b].forEach((x, i) => { x.classList.remove("up"); x.setAttribute("aria-label", "Card, face down"); }); open = []; lock = false; }, 850);
        }
      }
    });
    $("#memory-reset").addEventListener("click", deal);
    deal();
    return { show() { }, hide() { } };
  })();

  /* ============ 5. MAKE A WISH ============ */
  games.wish = (function () {
    const cv = $("#wish-canvas"), form = $("#wish-form"), input = $("#wish-input"), status = $("#wish-status");
    let sky = store.get("wish-stars", []), flying = null, raf = 0, on = false;
    function draw(now) {
      const { ctx, w, h } = fit(cv);
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(255,248,230,.35)"; for (let i = 0; i < 50; i++) ctx.fillRect((i * 131) % w, (i * 71) % h, 1.2, 1.2);
      for (const s of sky) {
        const tw = .6 + .4 * Math.sin(now / 700 + s.p * 10);
        ctx.shadowColor = "#ffe39a"; ctx.shadowBlur = 10; ctx.fillStyle = `rgba(255,236,170,${tw})`;
        starPath(ctx, s.x * w, s.y * h, 5 + s.p * 3, s.p * 3); ctx.fill();
      }
      ctx.shadowBlur = 0;
      if (flying) {
        const k = Math.max(0, Math.min(1, (now - flying.t0) / 2200)), e = 1 - Math.pow(1 - k, 3);
        const x = (.5 + (flying.x - .5) * e) * w, y = (1.02 - (1.02 - flying.y) * e) * h;
        ctx.strokeStyle = "rgba(255,236,170,.35)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - (flying.x - .5) * 40, y + 40); ctx.stroke();
        ctx.shadowColor = "#fff2b8"; ctx.shadowBlur = 24; ctx.fillStyle = "#fff4c9"; starPath(ctx, x, y, 10 + 4 * (1 - k), now / 300); ctx.fill(); ctx.shadowBlur = 0;
        if (k >= 1) { sky.push({ x: flying.x, y: flying.y, p: Math.random() }); if (sky.length > 300) sky.shift(); store.set("wish-stars", sky); flying = null; status.textContent = sky.length === 1 ? "your wish is up there now. it's the shiny one." : `${sky.length} wishes in your sky. the newest one's still a bit shy.`; }
      }
      if (on) raf = requestAnimationFrame(draw);
    }
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (flying) return;
      input.value = ""; input.blur();
      flying = { x: .1 + Math.random() * .8, y: .08 + Math.random() * .6, t0: performance.now() };
      status.textContent = "off it goes…";
      if (!on) { on = true; raf = requestAnimationFrame(draw); }
    });
    return { show() { on = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); if (sky.length) status.textContent = `${sky.length} wish${sky.length > 1 ? "es" : ""} already up there.`; }, hide() { on = false; cancelAnimationFrame(raf); } };
  })();

  games.hamper = { show() { }, hide() { } };

  /* ============ tabs ============ */
  function activate(name) {
    if (games[active] && inView) games[active].hide();
    active = name;
    $$(".game-tab").forEach(t => { const on = t.dataset.game === name; t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    $$(".game").forEach(p => p.hidden = p.dataset.panel !== name);
    if (inView) games[name].show();
  }
  $$(".game-tab").forEach(t => t.addEventListener("click", () => activate(t.dataset.game)));
  $(".game-tabs").addEventListener("keydown", e => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const tabs = $$(".game-tab"), i = tabs.findIndex(t => t.dataset.game === active);
    const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length]; activate(n.dataset.game); n.focus();
  });
  const pg = $("#playground");
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(en => {
      const v = en[0].isIntersecting;
      if (v && !inView) { inView = true; games[active].show(); }
      else if (!v && inView) { inView = false; games[active].hide(); }
    }, { threshold: .05 }).observe(pg);
  } else { inView = true; }
  document.addEventListener("visibilitychange", () => { if (!inView) return; document.hidden ? games[active].hide() : games[active].show(); });
  window.KW.games = { activate };
})();
