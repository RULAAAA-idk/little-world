/* little bits of life: drifting petals, sparkles, Mochi the companion,
   confetti, hand-drawn underlines, tilting scenes. All of it calms down
   for anyone who prefers reduced motion. */
(function () {
  const { $, $$, pick, reducedMotion, store } = window.KW;
  const finePointer = matchMedia("(pointer: fine)").matches;

  /* ---------- 1. petals drifting down the page (stars once it's night) ---------- */
  if (!reducedMotion) {
    const layer = document.createElement("div");
    layer.className = "petal-layer"; layer.setAttribute("aria-hidden", "true");
    const cols = ["#f2c4ce", "#e79aab", "#cfc2e8", "#f3dd9b", "#fbe3ec", "#b9cfae"];
    const n = innerWidth < 600 ? 7 : 12;
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      const s = 8 + Math.random() * 10;
      p.style.cssText = `left:${Math.random() * 100}%;width:${s}px;height:${s * .7}px;background:${pick(cols)};animation-duration:${14 + Math.random() * 14}s,${3 + Math.random() * 3}s;animation-delay:${-Math.random() * 28}s,${-Math.random() * 3}s`;
      layer.appendChild(p);
    }
    document.body.appendChild(layer);
  }

  /* ---------- 2. sparkle trail (mouse) & tap hearts (touch) ---------- */
  if (!reducedMotion) {
    let last = 0;
    const spawn = (x, y, cls, txt) => {
      const s = document.createElement("span");
      s.className = cls; s.textContent = txt; s.setAttribute("aria-hidden", "true");
      s.style.left = x + "px"; s.style.top = y + "px";
      s.style.setProperty("--dx", (Math.random() * 30 - 15) + "px");
      document.body.appendChild(s); setTimeout(() => s.remove(), 1100);
    };
    if (finePointer) {
      addEventListener("pointermove", e => {
        const now = performance.now(); if (now - last < 70) return; last = now;
        if (e.target.closest && e.target.closest("canvas,input,textarea")) return;
        spawn(e.clientX, e.clientY, "trail", pick(["✦", "·", "✧", "·"]));
      }, { passive: true });
    }
    addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") return;
      if (e.target.closest && e.target.closest("canvas,input,textarea,.cloud-sky,.garden-stage")) return;
      for (let i = 0; i < 3; i++) setTimeout(() => spawn(e.clientX + (Math.random() * 30 - 15), e.clientY, "tap-heart", pick(["♡", "✦", "♡"])), i * 70);
    }, { passive: true });
  }

  /* ---------- 3. Mochi pops in to say something about each place ---------- */
  const lines = {
    story: ["psst. scroll slowly. it's a good story.", "oh, i love this part."],
    ch3: ["that's our Vice Chairperson. i'm her biggest fan.", "look at her go!!"],
    hamper: ["can i sit in the box? please?", "add a fish to the hamper. trust me."],
    "more-than": ["this is my favourite room. sunny spot.", "take your time here."],
    garden: ["i promise not to eat the flowers. probably.", "water them! they're thirsty!"],
    smile: ["press the button. PRESS IT.", "it has jokes. bad ones. i love them."],
    playground: ["i'm in game two. i'm hungry. just saying.", "play with me!!"],
    letters: ["the blue one is my favourite.", "these were written with a lot of love."],
    studio: ["lights, camera, Kunj!", "she made these. cool, right?"],
    ending: ["goodnight, Kunj ♡", "come back soon, okay?"]
  };
  const buddy = document.createElement("button");
  buddy.type = "button"; buddy.className = "buddy"; buddy.setAttribute("aria-label", "Mochi the cat says hi");
  buddy.innerHTML = `<span class="buddy-bubble hand" aria-live="polite"></span><svg viewBox="0 0 48 48" aria-hidden="true"><use href="#i-cat"/></svg>`;
  document.body.appendChild(buddy);
  const bubble = $(".buddy-bubble", buddy);
  let hideT = 0;
  const seen = new Set();
  function peek(text, ms = 4200) {
    bubble.textContent = text;
    buddy.classList.add("up");
    clearTimeout(hideT); hideT = setTimeout(() => buddy.classList.remove("up"), ms);
  }
  buddy.addEventListener("click", () => {
    peek(pick(["purrrr ♡", "mrrp!", "*headbutts your hand*", "you're my favourite human.", "*slow blink*"]), 2600);
    const r = buddy.getBoundingClientRect(); window.KW.sparkle(r.left + r.width / 2, r.top, 6, ["♡", "♡", "✦"]);
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(en => en.forEach(x => {
      const id = x.target.id;
      if (!x.isIntersecting || seen.has(id) || !lines[id] || document.body.classList.contains("locked")) return;
      seen.add(id);
      setTimeout(() => peek(pick(lines[id])), 900);
    }), { threshold: .35 });
    Object.keys(lines).forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ---------- 4. confetti when "Vice Chairperson." appears ---------- */
  function confetti(el) {
    if (reducedMotion) return;
    const r = el.getBoundingClientRect();
    const cols = ["#e79aab", "#f3dd9b", "#cfc2e8", "#b9cfae", "#bcd6e8", "#f2c4ce"];
    for (let i = 0; i < 46; i++) {
      const c = document.createElement("span");
      c.className = "confetti"; c.setAttribute("aria-hidden", "true");
      c.style.left = (r.left + Math.random() * r.width) + "px"; c.style.top = (r.top + r.height / 2) + "px";
      c.style.background = pick(cols);
      c.style.setProperty("--x", (Math.random() * 240 - 120) + "px");
      c.style.setProperty("--y", (-80 - Math.random() * 160) + "px");
      c.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
      c.style.animationDelay = Math.random() * .25 + "s";
      if (Math.random() < .4) c.style.borderRadius = "50%";
      document.body.appendChild(c); setTimeout(() => c.remove(), 2400);
    }
  }
  const vc = $$("#ch3 .line.big").find(p => /Vice Chairperson/.test(p.textContent));
  if (vc && "IntersectionObserver" in window) {
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { o.disconnect(); setTimeout(() => confetti(vc), 900); } }, { threshold: 1 }).observe(vc);
  }

  /* ---------- 5. hand-drawn underlines that draw themselves ---------- */
  $$(".section-head .display, #more-title").forEach(h => {
    const w = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    w.setAttribute("viewBox", "0 0 300 16"); w.setAttribute("class", "squiggle"); w.setAttribute("aria-hidden", "true");
    w.innerHTML = `<path d="M4 10 C40 2, 70 14, 110 8 S180 2, 220 9 S275 12, 296 6" pathLength="1"/>`;
    h.insertAdjacentElement("afterend", w);
  });
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(en => en.forEach(x => { if (x.isIntersecting) { x.target.classList.add("drawn"); io.unobserve(x.target); } }), { threshold: 1 });
    $$(".squiggle").forEach(s => io.observe(s));
  } else $$(".squiggle").forEach(s => s.classList.add("drawn"));

  /* ---------- 6. chapter titles: letters arrive one by one ---------- */
  $$(".chapter-text h3").forEach(h => {
    const t = h.textContent; h.setAttribute("aria-label", t);
    h.innerHTML = [...t].map((c, i) => `<span class="ltr" aria-hidden="true" style="transition-delay:${(i * .03).toFixed(2)}s">${c === " " ? "&nbsp;" : c}</span>`).join("");
  });

  /* ---------- 7. scenes tilt toward the mouse & drift as you scroll ---------- */
  if (!reducedMotion) {
    const scenes = $$(".scene, .scrapbook, .video-frame");
    if (finePointer) scenes.forEach(sc => {
      sc.addEventListener("pointermove", e => {
        const r = sc.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        sc.style.setProperty("--ry", (x * 6).toFixed(2) + "deg"); sc.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg");
      });
      sc.addEventListener("pointerleave", () => { sc.style.setProperty("--ry", "0deg"); sc.style.setProperty("--rx", "0deg"); });
    });
    let ticking = false;
    addEventListener("scroll", () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        for (const sc of scenes) {
          const r = sc.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) continue;
          const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
          sc.style.setProperty("--py", (k * -18).toFixed(1) + "px");
        }
      });
    }, { passive: true });
  }

  /* ---------- 8. the smile button gets a little restless if ignored ---------- */
  const sb = $("#smile-btn");
  if (sb && !reducedMotion) setInterval(() => {
    const r = sb.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0 && !document.hidden) { sb.classList.remove("nudge"); void sb.offsetWidth; sb.classList.add("nudge"); }
  }, 6000);
})();
