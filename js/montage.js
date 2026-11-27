/* THE STAR VIDEO — a short film of her photos, opened from the secret constellation. */
(function () {
  const M = window.KUNJ.montage; if (!M) return;
  const { $ } = window.KW;
  const el = $("#montage"), v = $("#montage-video"), actions = $("#montage-actions"), tap = $("#montage-tap");
  let loaded = false;
  function load() { if (loaded) return; loaded = true; v.poster = M.poster; v.src = M.video; v.preload = "auto"; $("#montage-backdrop").style.backgroundImage = `url("${M.poster}")`; }
  function play() {
    actions.classList.remove("show"); tap.hidden = true;
    v.currentTime = 0;
    const p = v.play(); if (p) p.catch(() => { tap.hidden = false; });
  }
  function open() {
    load();
    if (window.KW.music && window.KW.music.on) window.KW.music.stop();
    el.hidden = false; document.body.classList.add("locked");
    requestAnimationFrame(() => el.classList.add("open"));
    play();
  }
  function close() { v.pause(); el.classList.remove("open"); el.hidden = true; document.body.classList.remove("locked"); }
  v.addEventListener("ended", () => { actions.classList.add("show"); $("#montage-again").focus({ preventScroll: true }); });
  v.addEventListener("click", () => { if (v.paused) { tap.hidden = true; v.play(); } else v.pause(); });
  tap.addEventListener("click", () => { tap.hidden = true; v.play(); });
  $("#secret-more").addEventListener("click", () => { if (window.KW.closeSecret) window.KW.closeSecret(); open(); });
  $("#montage-again").addEventListener("click", play);
  $("#montage-back").addEventListener("click", close);
  $("#montage-x").addEventListener("click", close);
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !el.hidden) close(); });
  // start downloading once she's close to finding all the stars
  const check = () => { try { if (JSON.parse(localStorage.getItem("kunjworld:stars") || "[]").length >= 6) load(); } catch (e) {} };
  check(); document.addEventListener("click", e => { if (e.target.closest(".hidden-star")) setTimeout(check, 50); });
  window.KW.montage = { open, close };
})();
