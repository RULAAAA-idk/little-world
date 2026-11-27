/* little helpers shared by everything */
(function () {
  const PREFIX = "kunjworld:";
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(PREFIX + key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(PREFIX + key, JSON.stringify(value)); } catch (e) { /* private mode etc. — fine */ }
    }
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // deterministic random from a seed (for the daily surprise)
  function seeded(seed) {
    let s = seed >>> 0 || 1;
    return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
  }
  function hashStr(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  const pick = (arr, r = Math.random) => arr[Math.floor(r() * arr.length)];
  function shuffle(arr, r = Math.random) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  const todayKey = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const PETALS = ["#f2c4ce", "#e79aab", "#cfc2e8", "#f3dd9b", "#bcd6e8", "#f6d9b8", "#fbe3ec", "#d8c6f0"];
  const CENTRES = ["#f3dd9b", "#e79aab", "#c98f5a", "#fff4d6"];

  /* Hand-drawn-ish flower, returned as an SVG <g> string drawn in a 0..100 x 0..160 box
     (stem base at 50,160). type: 0 daisy, 1 tulip, 2 round, 3 star, 4 bell-cluster */
  function flowerSVG(type, petal, centre, stemH = 90) {
    const top = 160 - stemH;
    let head = "";
    const ink = 'stroke="#4a3b4f" stroke-width="2" stroke-linejoin="round"';
    if (type === 0) {
      for (let i = 0; i < 8; i++) {
        head += `<ellipse cx="50" cy="${top - 14}" rx="7" ry="15" fill="${petal}" ${ink} transform="rotate(${i * 45} 50 ${top})"/>`;
      }
      head += `<circle cx="50" cy="${top}" r="8" fill="${centre}" ${ink}/>`;
    } else if (type === 1) {
      head = `<path d="M34 ${top - 22} q2 26 16 28 q14 -2 16 -28 l-8 10 -8 -14 -8 14z" fill="${petal}" ${ink}/>`;
    } else if (type === 2) {
      for (let i = 0; i < 5; i++) {
        const a = i * 72 * Math.PI / 180;
        head += `<circle cx="${50 + Math.cos(a) * 11}" cy="${top + Math.sin(a) * 11}" r="11" fill="${petal}" ${ink}/>`;
      }
      head += `<circle cx="50" cy="${top}" r="7" fill="${centre}" ${ink}/>`;
    } else if (type === 3) {
      let d = "";
      for (let i = 0; i < 12; i++) {
        const a = (i * 30 - 90) * Math.PI / 180, r = i % 2 ? 9 : 24;
        d += (i ? "L" : "M") + (50 + Math.cos(a) * r).toFixed(1) + " " + (top + Math.sin(a) * r).toFixed(1);
      }
      head = `<path d="${d}Z" fill="${petal}" ${ink}/><circle cx="50" cy="${top}" r="6" fill="${centre}" ${ink}/>`;
    } else {
      head = `<path d="M50 ${top + 10} q-18 -6 -16 -26" fill="none" ${ink}/>` +
        [[34, -16], [50, -26], [66, -16], [42, -2], [58, -2]].map(([x, y]) =>
          `<path d="M${x - 7} ${top + y} q7 -12 14 0 q-2 8 -7 8 q-5 0 -7 -8z" fill="${petal}" ${ink}/>`).join("");
    }
    const leaf = `<path d="M50 ${160 - stemH * 0.45} q-22 -6 -26 -20 q18 0 26 14" fill="#b9cfae" ${ink}/>` +
      `<path d="M50 ${160 - stemH * 0.3} q20 -4 24 -18 q-16 0 -24 12" fill="#a9c49b" ${ink}/>`;
    return `<path d="M50 160 Q${46} ${160 - stemH / 2} 50 ${top}" fill="none" stroke="#7ea06e" stroke-width="4" stroke-linecap="round"/>${leaf}${head}`;
  }

  // ---------- toast ----------
  let toastTimer;
  function toast(msg, ms = 2600) {
    const t = $("#toast");
    t.textContent = msg; t.hidden = false;
    t.style.animation = "none"; void t.offsetWidth; t.style.animation = "";
    clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, ms);
  }

  // ---------- modal ----------
  let lastFocus = null, onModalClose = null;
  function openModal(html, onClose) {
    const m = $("#modal");
    lastFocus = document.activeElement;
    $("#modal-body").innerHTML = html;
    m.hidden = false;
    document.body.classList.add("locked");
    onModalClose = onClose || null;
    setTimeout(() => $(".modal-paper", m).focus(), 30);
  }
  function closeModal() {
    const m = $("#modal");
    if (m.hidden) return;
    m.hidden = true;
    document.body.classList.remove("locked");
    if (onModalClose) onModalClose();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  // ---------- sparkles ----------
  function sparkle(x, y, n = 8, chars = ["✦", "♡", "✧", "·"]) {
    if (reducedMotion) return;
    for (let i = 0; i < n; i++) {
      const s = document.createElement("span");
      s.className = "sparkle";
      s.textContent = pick(chars);
      s.style.left = x + "px"; s.style.top = y + "px"; s.style.position = "fixed"; s.style.zIndex = 97;
      s.style.color = pick(["#e79aab", "#d9a94a", "#a48fd0", "#7ea06e"]);
      const a = Math.random() * Math.PI * 2, d = 30 + Math.random() * 50;
      s.style.setProperty("--sx", Math.cos(a) * d + "px"); s.style.setProperty("--sy", Math.sin(a) * d + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1300);
    }
  }

  window.KW = { store, $, $$, reducedMotion, seeded, hashStr, pick, shuffle, todayKey, esc, flowerSVG, PETALS, CENTRES, toast, openModal, closeModal, sparkle };
})();
