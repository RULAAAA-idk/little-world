/* THE STAR MONTAGE — her photos as polaroids, dropping in time with the song.
   Opens from the secret constellation ("one more thing… ♡"). Timing follows the
   audio clock so it stays in sync even if the phone stutters. */
(function () {
  const M = window.KUNJ.montage; if (!M) return;
  const { $, reducedMotion, sparkle } = window.KW;
  const el = $("#montage"), stage = $("#montage-stage"), intro = $("#montage-intro"), fin = $("#montage-finale"), actions = $("#montage-actions");
  const N = M.photos.length, START = 0.7, LAST = 17.4, STEP = (LAST - START) / (N - 1), END = 20;
  let audio = null, raf = 0, t0 = 0, shown = -1, usingAudio = false, ended = false;

  // pile positions around the edges (percent of stage), seeded so it looks composed
  const PILE = [[-34, -28], [32, -30], [-38, 22], [36, 24], [-8, -38], [10, 36], [-44, -2], [44, -4], [-22, 38], [24, -40], [-30, 4], [30, 6], [0, 42], [-14, -34], [16, 30], [-40, 30], [40, -22], [-4, 0]];
  const rot = (i) => ((i * 37) % 23) - 11;

  function preload() { M.photos.forEach(p => { const i = new Image(); i.src = p.src; }); if (!audio) { audio = new Audio(M.song); audio.preload = "auto"; } }

  function build() {
    stage.innerHTML = M.photos.map((p, i) => `
      <figure class="pol${i === N - 1 ? " finale" : ""}" data-i="${i}" style="--r:${rot(i)}deg;--px:${(PILE[i % PILE.length][0])}vw;--py:${(PILE[i % PILE.length][1])}vh">
        <div class="pol-img"><img src="${p.src}" alt="" decoding="async"></div>
        <figcaption class="hand">${p.caption ? p.caption.replace(/[<>&]/g, "") : "&nbsp;"}</figcaption>
      </figure>`).join("");
    intro.textContent = M.intro;
    fin.innerHTML = M.finale.map((l, i) => `<p class="${i ? "small" : ""}">${l.replace(/[<>&]/g, "")}</p>`).join("");
  }

  function show(i) {
    const figs = stage.children;
    for (let k = 0; k < figs.length; k++) {
      const f = figs[k];
      if (k === i) f.className = "pol hero" + (k === N - 1 ? " finale" : "");
      else if (k < i) {
        f.className = "pol settled" + (i - k > 9 ? " faded" : "");
        if (i === N - 1) f.classList.add("dim");
      }
    }
    if (i === N - 1) {
      el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 500);
      setTimeout(() => fin.classList.add("show"), 700);
      const r = figs[i].getBoundingClientRect();
      setTimeout(() => sparkle(r.left + r.width / 2, r.top + r.height / 3, 22, ["♡", "✦", "✧"]), 600);
    }
  }

  function now() { return usingAudio && audio && !audio.paused ? audio.currentTime : (performance.now() - t0) / 1000; }

  function tick() {
    const t = now();
    if (t > 0.1) intro.classList.add("gone");
    const want = t < START ? -1 : Math.min(N - 1, Math.floor((t - START) / STEP + 0.0001));
    while (shown < want) { shown++; show(shown); }
    if (t >= END - 0.4 && !ended) { ended = true; actions.classList.add("show"); $("#montage-again").focus({ preventScroll: true }); }
    if (!ended || t < END + 1) raf = requestAnimationFrame(tick);
  }

  async function play() {
    cancelAnimationFrame(raf);
    build(); shown = -1; ended = false;
    actions.classList.remove("show"); fin.classList.remove("show"); intro.classList.remove("gone");
    el.classList.toggle("calm", reducedMotion);
    if (window.KW.music && window.KW.music.on) window.KW.music.stop();
    if (!audio) preload();
    audio.currentTime = 0;
    usingAudio = true;
    try { await audio.play(); } catch (e) { usingAudio = false; }
    t0 = performance.now();
    if (!usingAudio) setTimeout(() => { audio.play().then(() => { usingAudio = true; }).catch(() => {}); }, 0);
    raf = requestAnimationFrame(tick);
  }

  function open() {
    el.hidden = false; document.body.classList.add("locked");
    requestAnimationFrame(() => el.classList.add("open"));
    play();
  }
  function close() {
    cancelAnimationFrame(raf);
    if (audio) { audio.pause(); }
    el.classList.remove("open"); el.hidden = true; stage.innerHTML = "";
    document.body.classList.remove("locked");
  }

  $("#secret-more").addEventListener("click", () => { if (window.KW.closeSecret) window.KW.closeSecret(); open(); });
  $("#montage-again").addEventListener("click", play);
  $("#montage-back").addEventListener("click", close);
  $("#montage-x").addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !el.hidden) close(); });

  // start fetching the photos & song once she's close (6 stars), so it plays smoothly
  const check = () => { try { if (JSON.parse(localStorage.getItem("kunjworld:stars") || "[]").length >= 6) preload(); } catch (e) {} };
  check(); document.addEventListener("click", e => { if (e.target.closest(".hidden-star")) setTimeout(check, 50); });

  window.KW.montage = { open, close };
})();
