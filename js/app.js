/* THE LITTLE WORLD OF KUNJ — main app: entrance, story, reminders, smiles,
   letters, studio, hidden stars, daily surprises, ending, music. */
(function () {
  const K = window.KUNJ;
  const { store, $, $$, pick, shuffle, seeded, hashStr, todayKey, esc, flowerSVG, PETALS, CENTRES, toast, openModal, closeModal, sparkle, reducedMotion } = window.KW;

  /* ---------------- links from the content file ---------------- */
  $$("[data-link]").forEach(a => { const u = K.links[a.dataset.link]; if (u) a.href = u; else a.hidden = true; });

  /* ---------------- fireflies ---------------- */
  function fireflies(g, n, box) {
    let s = "";
    for (let i = 0; i < n; i++) {
      const x = box[0] + Math.random() * box[2], y = box[1] + Math.random() * box[3];
      s += `<circle class="firefly" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(2 + Math.random() * 2).toFixed(1)}" fill="#fff3a6" style="--d:${(4 + Math.random() * 5).toFixed(1)}s;--delay:${(-Math.random() * 6).toFixed(1)}s;--dx:${(Math.random() * 60 - 30).toFixed(0)}px;--dy:${(Math.random() * -50).toFixed(0)}px;filter:drop-shadow(0 0 4px #ffe680)"/>`;
    }
    g.innerHTML = s;
  }
  fireflies($("#entrance-fireflies"), 16, [250, 480, 700, 260]);
  fireflies($("#ending-fireflies"), 22, [0, 560, 1200, 300]);
  (function nightSky() {
    let s = ""; const r = seeded(42);
    for (let i = 0; i < 120; i++) s += `<circle cx="${(r() * 1200).toFixed(0)}" cy="${(r() * 620).toFixed(0)}" r="${(r() * 1.6 + .4).toFixed(1)}" fill="#fff8e6" opacity="${(r() * .6 + .3).toFixed(2)}"/>`;
    $("#night-stars").innerHTML = s;
  })();

  /* ---------------- entrance ---------------- */
  const entrance = $("#entrance"), world = $("#world"), enterBtn = $("#enter-btn");
  const eLines = $$(".entrance-line");
  K.entrance.forEach((t, i) => { if (eLines[i]) eLines[i].textContent = t; });
  enterBtn.textContent = K.entranceButton;
  let eTimers = [];
  function playEntrance(fast) {
    eTimers.forEach(clearTimeout); eTimers = [];
    entrance.classList.remove("gone"); entrance.hidden = false;
    document.body.classList.add("locked"); world.setAttribute("aria-hidden", "true");
    eLines.forEach(l => l.classList.remove("show")); enterBtn.classList.remove("show");
    const gap = fast || reducedMotion ? 150 : 1300;
    eLines.forEach((l, i) => eTimers.push(setTimeout(() => l.classList.add("show"), 400 + i * gap)));
    eTimers.push(setTimeout(() => { enterBtn.classList.add("show"); }, 400 + eLines.length * gap));
    setTimeout(() => enterBtn.focus({ preventScroll: true }), 500);
  }
  entrance.addEventListener("click", (e) => { // tap anywhere to hurry it along
    if (e.target === enterBtn) return;
    eTimers.forEach(clearTimeout); eLines.forEach(l => l.classList.add("show")); enterBtn.classList.add("show");
  });
  enterBtn.addEventListener("click", () => {
    entrance.classList.add("gone");
    document.body.classList.remove("locked");
    world.removeAttribute("aria-hidden");
    setTimeout(() => { entrance.hidden = true; }, 1200);
    store.set("visited", true);
    if (store.get("music", false)) music.start();
    setTimeout(daily.arrive, 2200);
    $("#story-title").setAttribute("tabindex", "-1"); $("#story-title").focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
  });
  $("#replay-btn").addEventListener("click", () => playEntrance(true));
  playEntrance(false);

  /* ---------------- map & navigation ---------------- */
  const map = $("#map"), mapBtn = $("#map-btn");
  function toggleMap(open) { map.hidden = !open; mapBtn.setAttribute("aria-expanded", open); if (open) $("a", map).focus(); }
  mapBtn.addEventListener("click", () => toggleMap(map.hidden));
  map.addEventListener("click", e => { if (e.target.closest("a")) toggleMap(false); });
  document.addEventListener("click", e => { if (!map.hidden && !e.target.closest("#map,#map-btn")) toggleMap(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !map.hidden) { toggleMap(false); mapBtn.focus(); } });
  document.addEventListener("click", e => {
    const g = e.target.closest("[data-goto]"); if (!g) return;
    const t = document.getElementById(g.dataset.goto); if (t) t.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  });

  /* ---------------- story text ---------------- */
  K.story.forEach((ch, i) => {
    const box = $(`.chapter-text[data-chapter="${i}"]`); if (!box) return;
    const bigs = ["Look at her now.", "Vice Chairperson."];
    let h = `<p class="num">${esc(ch.number)}</p><h3>${esc(ch.title)}</h3>`;
    ch.lines.forEach((l, j) => { h += `<p class="line${bigs.includes(l) ? " big" : ""}" style="transition-delay:${(j * .35).toFixed(2)}s">${esc(l)}</p>`; });
    if (ch.ending) h += `<p class="line final" style="transition-delay:${(ch.lines.length * .35 + .4).toFixed(2)}s">${esc(ch.ending)}</p>`;
    if (ch.id === "ch3") { const a = $('[data-annotation="2"]'); if (a) a.textContent = ch.note; }
    else if (ch.note) h += `<p class="margin-note">${esc(ch.note)}</p>`;
    box.innerHTML = h;
  });
  // optional photos
  $$("[data-photo]").forEach(slot => { const src = (K.photos || {})[slot.dataset.photo]; if (src) slot.innerHTML = `<img src="${esc(src)}" alt="A photo of Kunj" loading="lazy">`; });

  /* ---------------- scroll-driven mood ---------------- */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(en => {
      en.forEach(x => {
        if (!x.isIntersecting) return;
        const el = x.target;
        el.classList.add("in");
        if (el.dataset.bg) document.body.style.backgroundColor = el.dataset.bg;
        document.body.classList.toggle("on-dark", el.id === "ending");
      });
    }, { threshold: .3 });
    $$(".chapter, [data-bg]").forEach(el => io.observe(el));
    // when scrolling back above the ending, lift the dark mode
    new IntersectionObserver(en => { if (!en[0].isIntersecting) document.body.classList.remove("on-dark"); }, { threshold: .05 }).observe($("#ending"));
  } else $$(".chapter,.ending").forEach(el => el.classList.add("in"));

  /* ---------------- Instagram: real embed when possible, scrapbook link otherwise ---------------- */
  (function insta() {
    const frame = $("#insta-frame"), holder = $(".insta-embed", frame), url = K.links.instagramPost;
    if (!url || !/^https?:/.test(location.protocol)) return; // embeds need a real web server
    let loaded = false;
    const go = () => {
      if (loaded) return; loaded = true;
      holder.innerHTML = `<blockquote class="instagram-media" data-instgrm-permalink="${esc(url)}?utm_source=ig_embed" data-instgrm-version="14" style="background:#fff;border:0;margin:0;padding:0;width:100%"><a href="${esc(url)}" target="_blank" rel="noopener">View this post on Instagram</a></blockquote>`;
      const s = document.createElement("script"); s.async = true; s.src = "https://www.instagram.com/embed.js";
      s.onload = () => { window.instgrm && window.instgrm.Embeds.process(); };
      document.body.appendChild(s);
      let tries = 0;
      const check = setInterval(() => {
        const f = $("iframe", holder);
        if (f) { f.addEventListener("load", () => frame.classList.add("embedded"), { once: true }); clearInterval(check); }
        else if (++tries > 40) { clearInterval(check); holder.innerHTML = ""; } // keep the scrapbook link
      }, 250);
    };
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { go(); o.disconnect(); } }, { rootMargin: "400px" }).observe(frame);
  })();

  /* ---------------- YouTube (lite player: real thumbnail, loads on tap) ---------------- */
  function ytLite(el, id, caption) {
    el.dataset.id = id;
    el.innerHTML = `<img class="yt-thumb" src="https://i.ytimg.com/vi/${esc(id)}/hqdefault.jpg" alt="" loading="lazy">
      <button class="yt-play" type="button" aria-label="Play her video"><span><svg width="30" height="30" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#fff"/></svg></span>${caption ? `<em class="yt-caption">${esc(caption)}</em>` : ""}</button>`;
    $("img", el).addEventListener("error", function () { this.outerHTML = `<div class="yt-noimg"><svg viewBox="0 0 48 48" width="64"><use href="#i-star"/></svg></div>`; });
    $(".yt-play", el).addEventListener("click", () => {
      el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0&playsinline=1" title="Her YouTube Short" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      if (music.on) music.duck(true);
    });
  }
  ytLite($("#yt-main"), K.links.youtubeShortId, "tap to play");
  ytLite($("#yt-studio"), K.links.youtubeShortId, "");

  /* ---------------- you are more than everything you do ---------------- */
  (function moreThan() {
    const M = K.moreThan, list = $("#convo"), replies = $("#convo-replies");
    $("#more-title").textContent = M.title; $("#more-intro").textContent = M.intro;
    let i = 0, busy = false;
    const wait = (ms) => new Promise(r => setTimeout(r, reducedMotion ? 0 : ms));
    const scrollIn = (el) => { const r = el.getBoundingClientRect(); if (r.bottom > innerHeight - 40) el.scrollIntoView({ block: "nearest", behavior: reducedMotion ? "auto" : "smooth" }); };
    async function typing(ms) {
      list.insertAdjacentHTML("beforeend", `<li class="typing" aria-hidden="true"><span></span><span></span><span></span></li>`);
      const t = list.lastElementChild; scrollIn(t);
      await wait(ms); t.remove();
    }
    function say(html, cls) { list.insertAdjacentHTML("beforeend", `<li class="${cls}">${html}</li>`); scrollIn(list.lastElementChild); }
    async function next(first) {
      replies.innerHTML = "";
      if (!first) await typing(900);
      if (i < M.reminders.length) {
        const r = M.reminders[i++];
        say(esc(r.text), "msg");
        replies.innerHTML = r.replies.map((x, k) => `<button type="button" data-k="${k}">${esc(x.say)}</button>`).join("");
      } else {
        say(esc(M.closing), "msg closing");
        replies.innerHTML = `<button type="button" data-restart>start the conversation again</button>`;
      }
    }
    replies.addEventListener("click", async e => {
      const b = e.target.closest("button"); if (!b || busy) return;
      if (b.hasAttribute("data-restart")) { list.innerHTML = ""; i = 0; next(true); return; }
      busy = true;
      const r = M.reminders[i - 1].replies[+b.dataset.k];
      replies.innerHTML = "";
      say(esc(r.say), "reply");
      await typing(1100);
      say(esc(r.answer), "msg answer");
      await wait(700);
      await next();
      busy = false;
    });
    next(true);
  })();

  /* ---------------- the little happiness button ---------------- */
  (function smiles() {
    const S = K.smiles, btn = $("#smile-btn"), card = $("#smile-card");
    const KIND = { funny: "something silly", compliment: "a true thing", fact: "a random (real) fact", hug: "a hug", joke: "a terrible joke", reminder: "a gentle reminder", challenge: "a mini challenge", encourage: "a little encouragement" };
    let bag = store.get("smile-bag", null);
    if (!bag || bag.n !== S.length) bag = { n: S.length, order: shuffle(S.map((_, i) => i)), ptr: 0 };
    const extras = {
      hug: `<svg class="hugarms" viewBox="0 0 120 80"><use href="#i-heart" x="36" y="10" width="48" height="48"/><path d="M14 50 q-6 -30 26 -26 M106 50 q6 -30 -26 -26" fill="none" stroke="#4a3b4f" stroke-width="3" stroke-linecap="round"/><path d="M14 50 q20 20 40 4 M106 50 q-20 20 -40 4" fill="none" stroke="#f6d9b8" stroke-width="10" stroke-linecap="round"/></svg>`,
      fact: `<svg viewBox="0 0 48 48"><path d="M24 6a12 12 0 0 1 7 22v6H17v-6A12 12 0 0 1 24 6z" fill="#f3dd9b" stroke="#4a3b4f" stroke-width="2"/><path d="M18 38h12M20 42h8" stroke="#4a3b4f" stroke-width="2"/></svg>`,
      joke: `<p class="hand" style="font-size:1.3rem;margin:.3rem 0 0">ba-dum-tss 🥁</p>`,
      challenge: `<button class="btn done-btn" type="button">done it ✓</button>`
    };
    btn.addEventListener("click", () => {
      if (bag.ptr >= bag.order.length) { bag = { n: S.length, order: shuffle(S.map((_, i) => i)), ptr: 0 }; toast(K.smilesDone, 5000); }
      const m = S[bag.order[bag.ptr++]]; store.set("smile-bag", bag);
      card.hidden = false; card.style.animation = "none"; void card.offsetWidth; card.style.animation = "";
      $(".smile-kind", card).textContent = KIND[m.kind] || "";
      $(".smile-text", card).textContent = m.text;
      $(".smile-extra", card).innerHTML = extras[m.kind] || `<svg viewBox="0 0 100 160" style="width:40px;height:64px">${flowerSVG(Math.floor(Math.random() * 5), pick(PETALS), pick(CENTRES), 70)}</svg>`;
      btn.classList.remove("pressed"); void btn.offsetWidth; btn.classList.add("pressed");
      const r = btn.getBoundingClientRect(); sparkle(r.left + r.width / 2, r.top, 6);
    });
    card.addEventListener("click", e => {
      if (e.target.closest(".done-btn")) { e.target.closest(".done-btn").outerHTML = `<p class="hand" style="font-size:1.4rem;margin:.4rem 0 0;color:#7ea06e">look at you. proud of you ♡</p>`; }
    });
  })();

  /* ---------------- the letter library ---------------- */
  (function letters() {
    const read = store.get("letters-read", []);
    $("#envelopes").innerHTML = K.letters.map(l => `<button class="envelope${read.includes(l.id) ? " read" : ""}" type="button" data-id="${l.id}" style="--c:${l.colour}" aria-label="${esc(l.label)}${read.includes(l.id) ? " (opened before)" : ""}"><span class="seal">♡</span><span class="label">${esc(l.label)}</span></button>`).join("");
    $("#envelopes").addEventListener("click", e => {
      const b = e.target.closest(".envelope"); if (!b) return;
      const l = K.letters.find(x => x.id === b.dataset.id);
      openModal(`<article class="letter"><h3 id="modal-title">${esc(l.label.toLowerCase())}</h3>${l.body.map(p => `<p>${esc(p)}</p>`).join("")}<p class="sign">${esc(l.sign)}</p></article>`);
      if (!read.includes(l.id)) { read.push(l.id); store.set("letters-read", read); b.classList.add("read"); }
    });
  })();

  /* ---------------- creator's corner ---------------- */
  (function studio() {
    const L = K.links, links = [];
    if (L.youtubeShortUrl) links.push(`<a href="${esc(L.youtubeShortUrl)}" target="_blank" rel="noopener">the Short on YouTube ↗</a>`);
    if (L.youtubeChannel) links.push(`<a href="${esc(L.youtubeChannel)}" target="_blank" rel="noopener">her YouTube ↗</a>`);
    if (L.instagramProfile) links.push(`<a href="${esc(L.instagramProfile)}" target="_blank" rel="noopener">her Instagram ↗</a>`);
    if (L.instagramPost) links.push(`<a href="${esc(L.instagramPost)}" target="_blank" rel="noopener">the VC post ↗</a>`);
    $("#studio-links").innerHTML = links.join("");
    const vids = (K.moreVideos || []).filter(v => (v.type === "youtube" && v.id) || (v.type === "instagram" && v.url));
    let h = vids.map((v, i) => {
      if (v.type === "youtube") return `<a class="vcard" href="https://www.youtube.com/watch?v=${encodeURIComponent(v.id)}" target="_blank" rel="noopener" data-yt="${esc(v.id)}"><div class="thumb"><img src="https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg" alt="" loading="lazy"></div><p class="cap">${esc(v.title || "a little video")}</p></a>`;
      return `<a class="vcard" href="${esc(v.url)}" target="_blank" rel="noopener"><div class="thumb"><svg viewBox="0 0 48 48" width="56"><rect x="6" y="6" width="36" height="36" rx="10" fill="none" stroke="#4a3b4f" stroke-width="3"/><circle cx="24" cy="24" r="8" fill="none" stroke="#4a3b4f" stroke-width="3"/><circle cx="34" cy="14" r="2.4" fill="#4a3b4f"/></svg></div><p class="cap">${esc(v.title || "a reel on Instagram")} ↗</p></a>`;
    }).join("");
    const empties = Math.max(0, 3 - vids.length);
    for (let i = 0; i < empties; i++) h += `<div class="vcard empty" aria-hidden="true"><div class="thumb">saving a spot for the next one</div><p class="cap">coming soon ✦</p></div>`;
    $("#video-grid").innerHTML = h;
    $("#video-grid").addEventListener("click", e => {
      const a = e.target.closest("[data-yt]"); if (!a) return;
      e.preventDefault();
      openModal(`<div class="letter"><h3 id="modal-title">${esc(a.querySelector(".cap").textContent)}</h3><div class="yt-lite" style="max-width:320px;margin:0 auto"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(a.dataset.yt)}?autoplay=1&rel=0&playsinline=1" title="Her video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><p style="text-align:center"><a href="${esc(a.href)}" target="_blank" rel="noopener">open on YouTube ↗</a></p></div>`);
    });
  })();

  /* ---------------- hidden stars & the secret constellation ---------------- */
  const stars = (function () {
    let found = store.get("stars", []);
    const count = $("#stars-count");
    const upd = () => { count.textContent = `${found.length}/7`; $$(".hidden-star").forEach(s => { const on = found.includes(+s.dataset.star); s.classList.toggle("found", on); if (on) s.setAttribute("aria-label", "A star you already found"); }); };
    $$(".hidden-star").forEach(s => s.addEventListener("click", () => {
      const n = +s.dataset.star; if (found.includes(n)) return;
      found.push(n); store.set("stars", found); upd();
      const r = s.getBoundingClientRect(); sparkle(r.left + r.width / 2, r.top + r.height / 2, 12, ["✦", "✧", "★"]);
      if (found.length === 7) { toast("that's all seven ✦"); setTimeout(openSecret, 1400); }
      else toast(`you found a hidden star ✦ (${found.length} of 7)`);
    }));
    $("#stars-btn").addEventListener("click", () => {
      const hints = K.constellation.starHints.map((h, i) => found.includes(i + 1) ? `<li style="color:#7ea06e">✦ found</li>` : `<li>${esc(h)}</li>`).join("");
      openModal(`<div class="letter"><h3 id="modal-title">the hidden stars</h3><p>Seven tiny stars are hiding around this little world. Find them all and something opens up.</p><ol>${hints}</ol>${found.length === 7 ? `<button class="btn" type="button" id="see-secret">see the constellation again ✦</button>` : ""}</div>`);
      const b = $("#see-secret"); if (b) b.addEventListener("click", () => { closeModal(); openSecret(); });
    });
    upd();
    return { found: () => found };
  })();

  function openSecret() {
    const sec = $("#secret"), txt = $("#secret-text"), closeB = $("#secret-close");
    sec.hidden = false; document.body.classList.add("locked");
    const C = K.constellation;
    txt.innerHTML = `<h2 id="secret-title" class="visually-hidden">The secret constellation</h2>` + C.lines.map((l, i) => `<p class="${i === 0 ? "first" : ""}">${esc(l)}</p>`).join("") + `<p class="sign">${esc(C.sign)}</p>`;
    closeB.classList.remove("show"); const mb = $("#secret-more"); if (mb) mb.classList.remove("show");
    const ps = $$("p", txt);
    ps.forEach((p, i) => setTimeout(() => p.classList.add("show"), 1600 + i * (reducedMotion ? 200 : 1500)));
    setTimeout(() => { closeB.classList.add("show"); const m = $("#secret-more"); if (m && K.montage) { m.hidden = false; m.textContent = K.montage.button; requestAnimationFrame(() => m.classList.add("show")); m.focus({ preventScroll: true }); } }, 1600 + ps.length * (reducedMotion ? 200 : 1500));
    closeB.focus({ preventScroll: true });
    // draw the constellation — seven stars, joined one by one
    const cv = $("#secret-canvas"), ctx = cv.getContext("2d");
    const pts = [[.14, .14], [.28, .07], [.42, .12], [.54, .05], [.66, .11], [.78, .06], [.88, .16]];
    const t0 = performance.now(); let raf;
    function frame(now) {
      const d = Math.min(devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight;
      cv.width = w * d; cv.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      const rr = seeded(7); ctx.fillStyle = "rgba(255,248,230,.5)";
      for (let i = 0; i < 160; i++) { const tw = .4 + .6 * Math.abs(Math.sin(now / 900 + i)); ctx.globalAlpha = tw * .6; ctx.fillRect(rr() * w, rr() * h, 1.4, 1.4); }
      ctx.globalAlpha = 1;
      const k = Math.max(0, Math.min(1, (now - t0) / 4000));
      const segs = (pts.length - 1) * k;
      ctx.strokeStyle = "rgba(255,226,170,.6)"; ctx.lineWidth = 1.6; ctx.beginPath();
      for (let i = 0; i <= Math.floor(segs) && i < pts.length; i++) {
        const [x, y] = pts[i]; if (i === 0) ctx.moveTo(x * w, y * h); else ctx.lineTo(x * w, y * h);
      }
      const f = segs - Math.floor(segs), a = pts[Math.floor(segs)], b = pts[Math.floor(segs) + 1];
      if (b) ctx.lineTo((a[0] + (b[0] - a[0]) * f) * w, (a[1] + (b[1] - a[1]) * f) * h);
      ctx.stroke();
      pts.forEach(([x, y], i) => {
        if (i > segs + .01) return;
        ctx.shadowColor = "#ffd76a"; ctx.shadowBlur = 16; ctx.fillStyle = "#fff1bd";
        ctx.beginPath(); for (let j = 0; j < 10; j++) { const an = j * Math.PI / 5 - Math.PI / 2 + now / 3000, r = j % 2 ? 3.6 : 8.5; ctx.lineTo(x * w + Math.cos(an) * r, y * h + Math.sin(an) * r); } ctx.fill(); ctx.shadowBlur = 0;
      });
      if (!sec.hidden) raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    closeB.onclick = () => { sec.hidden = true; document.body.classList.remove("locked"); cancelAnimationFrame(raf); };
  }

  /* ---------------- daily surprises (no streaks, no guilt) ---------------- */
  const DOODLES = {
    teacup: `<svg viewBox="0 0 80 60"><path d="M14 22h40v12a20 20 0 0 1-40 0z" fill="#f2c4ce" stroke="#4a3b4f" stroke-width="2.4"/><path d="M54 26h6a7 7 0 0 1 0 14h-8" fill="none" stroke="#4a3b4f" stroke-width="2.4"/><path d="M26 16q4-6 0-12M36 16q4-6 0-12" stroke="#b0a0b8" stroke-width="2" fill="none"/><path d="M8 54h56" stroke="#4a3b4f" stroke-width="2.4"/></svg>`,
    moon: `<svg viewBox="0 0 80 60"><path d="M46 6a24 24 0 1 0 22 32A20 20 0 0 1 46 6z" fill="#f3dd9b" stroke="#4a3b4f" stroke-width="2.4"/><circle cx="14" cy="14" r="2" fill="#f3dd9b"/><circle cx="70" cy="10" r="1.6" fill="#f3dd9b"/></svg>`,
    sun: `<svg viewBox="0 0 80 60"><circle cx="40" cy="30" r="14" fill="#f3dd9b" stroke="#4a3b4f" stroke-width="2.4"/><path d="M40 6v8M40 46v8M16 30h8M56 30h8M23 13l6 6M51 41l6 6M57 13l-6 6M29 41l-6 6" stroke="#4a3b4f" stroke-width="2.4" stroke-linecap="round"/></svg>`,
    cloud: `<svg viewBox="0 0 80 60"><use href="#i-cloud" x="10" y="2" width="60" height="60"/></svg>`,
    cat: `<svg viewBox="0 0 80 60"><use href="#i-cat" x="16" y="4" width="48" height="52"/></svg>`,
    boat: `<svg viewBox="0 0 80 60"><path d="M10 34h60l-10 14H20z" fill="#bcd6e8" stroke="#4a3b4f" stroke-width="2.4"/><path d="M40 34V6l18 22z" fill="#fffaf1" stroke="#4a3b4f" stroke-width="2.4"/><path d="M4 54q8-4 16 0t16 0 16 0 16 0" fill="none" stroke="#86b2d4" stroke-width="2.4"/></svg>`,
    envelope: `<svg viewBox="0 0 80 60"><rect x="10" y="12" width="60" height="38" fill="#f2c4ce" stroke="#4a3b4f" stroke-width="2.4"/><path d="M10 12l30 22 30-22" fill="none" stroke="#4a3b4f" stroke-width="2.4"/><use href="#i-heart" x="32" y="28" width="16" height="16"/></svg>`
  };
  const ANIMS = {
    plane: `<svg class="anim-plane" viewBox="0 0 60 40"><path d="M2 20L58 4 40 36 28 24z" fill="#fffaf1" stroke="#4a3b4f" stroke-width="2"/><path d="M28 24L58 4" stroke="#4a3b4f" stroke-width="1.5"/></svg>`,
    snail: `<svg class="anim-snail" viewBox="0 0 60 40"><path d="M6 34h40q8 0 10-8" fill="#e8d3b0" stroke="#4a3b4f" stroke-width="2"/><circle cx="26" cy="22" r="13" fill="#f2c4ce" stroke="#4a3b4f" stroke-width="2"/><path d="M50 26l4-12M54 26l6-10" stroke="#4a3b4f" stroke-width="2"/></svg>`,
    shootingstar: `<div class="anim-star"></div>`,
    catpeek: `<svg class="anim-cat" viewBox="0 0 48 48"><use href="#i-cat"/></svg>`,
    balloon: `<svg class="anim-balloon" viewBox="0 0 40 90"><ellipse cx="20" cy="22" rx="16" ry="20" fill="#e79aab" stroke="#4a3b4f" stroke-width="2"/><path d="M20 42q-6 14 2 24t-2 22" fill="none" stroke="#4a3b4f" stroke-width="1.5"/></svg>`
  };
  const daily = (function () {
    const D = K.daily, key = todayKey(), r = seeded(hashStr(key));
    const today = {
      message: D.messages[Math.floor(r() * D.messages.length)],
      joke: D.jokes[Math.floor(r() * D.jokes.length)],
      activity: D.activities[Math.floor(r() * D.activities.length)],
      doodle: D.doodles[Math.floor(r() * D.doodles.length)],
      anim: D.animations[Math.floor(r() * D.animations.length)],
      flower: { t: Math.floor(r() * 5), p: PETALS[Math.floor(r() * PETALS.length)], c: CENTRES[Math.floor(r() * CENTRES.length)] }
    };
    const dot = $("#daily-btn .dot");
    const seenToday = () => store.get("daily-seen", "") === key;
    function arrive() {
      if (seenToday()) return;
      dot.hidden = false;
      if (!reducedMotion) { const layer = $("#daily-layer"); layer.innerHTML = ANIMS[today.anim]; setTimeout(() => { layer.innerHTML = ""; }, 42000); }
    }
    function open() {
      store.set("daily-seen", key); dot.hidden = true;
      const album = store.get("pressed-flowers", []);
      if (!album.find(f => f.d === key)) { album.push({ d: key, ...today.flower }); while (album.length > 40) album.shift(); store.set("pressed-flowers", album); }
      const pressed = album.slice(-12).map(f => `<svg viewBox="0 0 100 160" width="26" height="42" aria-hidden="true">${flowerSVG(f.t, f.p, f.c, 70)}</svg>`).join("");
      const date = new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });
      openModal(`<div class="daily-card">
        <p class="date">${esc(date)}</p>
        <h3 id="modal-title">today's little thing</h3>
        <svg class="flower-big" viewBox="0 0 100 160" aria-hidden="true">${flowerSVG(today.flower.t, today.flower.p, today.flower.c, 96)}</svg>
        <div class="block"><b>a message</b>${esc(today.message)}</div>
        <div class="block"><b>a joke</b>${esc(today.joke)}</div>
        <div class="block"><b>a tiny thing to do (only if you feel like it)</b>${esc(today.activity)}</div>
        <div class="block"><b>a doodle</b><div class="doodle">${DOODLES[today.doodle]}</div></div>
        ${album.length > 1 ? `<div class="block"><b>flowers you've picked up along the way</b><div style="display:flex;flex-wrap:wrap;gap:4px;justify-content:center">${pressed}</div></div>` : ""}
        <p class="small">${esc(D.note)}</p>
      </div>`);
    }
    $("#daily-btn").addEventListener("click", open);
    return { arrive, open, today };
  })();

  /* ---------------- ending ---------------- */
  (function ending() {
    const box = $("#ending-text"), E = K.ending;
    box.insertAdjacentHTML("beforeend", E.map((l, i) => {
      const cls = i === 0 ? "first" : i === E.length - 1 ? "last" : (i === 3 || i === 7 || i === 9) ? "pause" : "";
      return `<p class="${cls}" style="transition-delay:${(i * (reducedMotion ? .05 : .9)).toFixed(2)}s">${esc(l)}</p>`;
    }).join(""));
  })();

  /* ---------------- music (optional; off until she turns it on) ---------------- */
  const music = (function () {
    const btn = $("#music-btn");
    let ctx = null, master = null, timer = 0, audio = null, step = 0, next = 0;
    const api = { on: false };
    const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];
    const CHORDS = [[0, 2, 4], [4, 6, 8], [3, 5, 7], [1, 3, 5]];
    function note(f, t, v = .06, len = 2.2) {
      const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine"; o2.type = "triangle"; o.frequency.value = f; o2.frequency.value = f * 2;
      const g2 = ctx.createGain(); g2.gain.value = .25;
      o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + len);
      o.start(t); o2.start(t); o.stop(t + len + .1); o2.stop(t + len + .1);
    }
    function schedule() {
      while (next < ctx.currentTime + .6) {
        const bar = Math.floor(step / 8) % CHORDS.length, ch = CHORDS[bar], beat = step % 8;
        if (beat === 0) note(SCALE[ch[0]] / 2, next, .05, 3.5);
        if (beat % 2 === 0 || Math.random() < .25) {
          const idx = ch[(beat / 2 | 0) % 3] + (Math.random() < .3 ? 2 : 0);
          note(SCALE[Math.min(idx, SCALE.length - 1)], next, .035 + Math.random() * .02);
        }
        step++; next += .42;
      }
    }
    api.start = function () {
      if (K.music) {
        audio = audio || Object.assign(new Audio(K.music), { loop: true, volume: .45 });
        audio.play().catch(() => {});
      } else {
        const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
        if (!ctx) {
          ctx = new AC(); master = ctx.createGain(); master.gain.value = .9;
          const delay = ctx.createDelay(), fb = ctx.createGain(), lp = ctx.createBiquadFilter();
          delay.delayTime.value = .33; fb.gain.value = .32; lp.type = "lowpass"; lp.frequency.value = 2400;
          master.connect(lp); lp.connect(ctx.destination); lp.connect(delay); delay.connect(fb); fb.connect(delay); delay.connect(ctx.destination);
        }
        ctx.resume(); next = ctx.currentTime + .1; clearInterval(timer); timer = setInterval(schedule, 150);
      }
      api.on = true; btn.setAttribute("aria-pressed", "true"); store.set("music", true);
    };
    api.stop = function () {
      if (audio) audio.pause();
      clearInterval(timer); if (ctx) ctx.suspend();
      api.on = false; btn.setAttribute("aria-pressed", "false"); store.set("music", false);
    };
    api.duck = function () { api.stop(); toast("music paused while the video plays"); };
    btn.addEventListener("click", () => api.on ? api.stop() : api.start());
    document.addEventListener("visibilitychange", () => { if (!ctx || !api.on || audio) return; document.hidden ? ctx.suspend() : ctx.resume(); });
    return api;
  })();
  window.KW.music = music;
  window.KW.closeSecret = () => $("#secret-close").click();
})();
