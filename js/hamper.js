/* THE GIFT HAMPER BUILDER */
(function () {
  const { store, $, $$, esc, flowerSVG, sparkle, openModal, toast } = window.KW;
  const ink = 'stroke="#4a3b4f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';

  const BOXES = [
    { id: "basket", name: "woven basket", sw: "#d9b48a" },
    { id: "box", name: "blush box", sw: "#f2c4ce" },
    { id: "tin", name: "lavender tin", sw: "#cfc2e8" },
    { id: "crate", name: "little sage crate", sw: "#b9cfae" }
  ];
  const RIBBONS = [
    { id: "rose", name: "rose", c: "#e79aab" }, { id: "butter", name: "butter", c: "#f3dd9b" },
    { id: "lav", name: "lavender", c: "#a48fd0" }, { id: "sage", name: "sage", c: "#9dbb8e" },
    { id: "sky", name: "sky", c: "#86b2d4" }, { id: "cream", name: "cream", c: "#fff4d6" }
  ];
  const FLOWERS = [
    { id: "rose", name: "roses", t: 2, p: "#e7808f", c: "#c25b6e" },
    { id: "daisy", name: "daisies", t: 0, p: "#ffffff", c: "#f3c94f" },
    { id: "tulip", name: "tulips", t: 1, p: "#f2a7b6", c: "#f3dd9b" },
    { id: "lavender", name: "lavender", t: 4, p: "#b39ddb", c: "#fff" },
    { id: "sunflower", name: "sunflowers", t: 3, p: "#f6c945", c: "#8a5a32" }
  ];
  const DECOR = [
    { id: "lights", name: "fairy lights" }, { id: "teddy", name: "tiny teddy" },
    { id: "choc", name: "chocolates" }, { id: "candle", name: "candle" },
    { id: "polaroid", name: "polaroid" }, { id: "macaron", name: "macarons" }
  ];

  const saved = store.get("hamper", null);
  const S = Object.assign({ box: "basket", ribbon: "rose", flowers: ["tulip", "daisy"], decor: ["lights"], card: "" }, saved || {});

  // ---------- controls ----------
  const steps = $("#hamper-steps");
  const sw = (c) => `<span class="sw" style="background:${c}"></span>`;
  steps.innerHTML = `
    <div class="step"><h4>1. the box</h4><div class="options" data-k="box">${BOXES.map(b => `<button class="opt" type="button" data-v="${b.id}">${sw(b.sw)}${b.name}</button>`).join("")}</div></div>
    <div class="step"><h4>2. the ribbon</h4><div class="options" data-k="ribbon">${RIBBONS.map(r => `<button class="opt" type="button" data-v="${r.id}">${sw(r.c)}${r.name}</button>`).join("")}</div></div>
    <div class="step"><h4>3. flowers <span>(up to 3)</span></h4><div class="options" data-k="flowers" data-multi="3">${FLOWERS.map(f => `<button class="opt" type="button" data-v="${f.id}">${sw(f.p)}${f.name}</button>`).join("")}</div></div>
    <div class="step"><h4>4. little extras <span>(up to 4)</span></h4><div class="options" data-k="decor" data-multi="4">${DECOR.map(d => `<button class="opt" type="button" data-v="${d.id}">${d.name}</button>`).join("")}</div></div>
    <div class="step"><h4>5. the card</h4>
      <label class="visually-hidden" for="hamper-card">Write a greeting card</label>
      <textarea id="hamper-card" class="card-input" maxlength="160" placeholder="write something sweet…"></textarea></div>
    <div class="hamper-actions">
      <button class="btn" type="button" id="hamper-wrap">wrap it up ✦</button>
      <button class="link-btn" type="button" id="hamper-reset">start over</button>
    </div>`;

  function syncButtons() {
    $$(".options", steps).forEach(g => {
      const k = g.dataset.k, v = S[k];
      $$(".opt", g).forEach(b => b.setAttribute("aria-pressed", Array.isArray(v) ? v.includes(b.dataset.v) : v === b.dataset.v));
    });
  }
  steps.addEventListener("click", (e) => {
    const b = e.target.closest(".opt"); if (!b) return;
    const g = b.parentElement, k = g.dataset.k, v = b.dataset.v;
    if (g.dataset.multi) {
      const arr = S[k], i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1);
      else { if (arr.length >= +g.dataset.multi) { toast(`only ${g.dataset.multi} fit — the box is very full already`); return; } arr.push(v); }
    } else S[k] = v;
    store.set("hamper", S); syncButtons(); draw();
  });
  const card = $("#hamper-card");
  card.value = S.card;
  card.addEventListener("input", () => { S.card = card.value; store.set("hamper", S); draw(); });

  // ---------- drawing ----------
  const svg = $("#hamper-svg");
  function boxBack() { return S.box === "basket" ? `<path d="M96 210 Q180 70 264 210" fill="none" stroke="#a97f5a" stroke-width="12"/><path d="M96 210 Q180 70 264 210" fill="none" stroke="#d9b48a" stroke-width="6"/>` : ""; }
  function boxFront() {
    if (S.box === "basket") {
      let weave = ""; for (let y = 226; y < 316; y += 14) weave += `<path d="M${84 + (y - 210) * .18} ${y} H${276 - (y - 210) * .18}" stroke="#b48c62" stroke-width="2"/>`;
      for (let x = 100; x < 270; x += 20) weave += `<path d="M${x} 214 L${x + (x < 180 ? 4 : -4)} 316" stroke="#c49c70" stroke-width="1.6"/>`;
      return `<path d="M70 206 H290 L272 320 H88 Z" fill="#d9b48a" ${ink}/>${weave}<path d="M64 200 H296 V216 H64Z" fill="#c9a17a" ${ink}/>`;
    }
    if (S.box === "box") return `<rect x="78" y="212" width="204" height="108" fill="#f2c4ce" ${ink}/><rect x="70" y="200" width="220" height="22" fill="#eab0bd" ${ink}/><circle cx="110" cy="290" r="4" fill="#fff" opacity=".7"/><circle cx="250" cy="250" r="3" fill="#fff" opacity=".7"/>`;
    if (S.box === "tin") return `<rect x="76" y="206" width="208" height="114" rx="18" fill="#cfc2e8" ${ink}/><path d="M80 226 H280 M80 304 H280" stroke="#b3a2d6" stroke-width="3"/><ellipse cx="180" cy="206" rx="104" ry="10" fill="#bfb0de" ${ink}/>`;
    return `<rect x="74" y="204" width="212" height="116" fill="#b9cfae" ${ink}/><path d="M74 242 H286 M74 282 H286" stroke="#4a3b4f" stroke-width="2"/><path d="M82 210 L278 314 M278 210 L82 314" stroke="#9dbb8e" stroke-width="5" opacity=".6"/>`;
  }
  function ribbon() {
    const c = (RIBBONS.find(r => r.id === S.ribbon) || RIBBONS[0]).c;
    return `<rect x="166" y="${S.box === "basket" ? 216 : 212}" width="28" height="${S.box === "basket" ? 104 : 108}" fill="${c}" ${ink} stroke-width="1.8"/>
      <g transform="translate(180 236)"><path d="M0 0 C-30 -30 -56 -6 -38 10 C-24 20 -8 8 0 0Z M0 0 C30 -30 56 -6 38 10 C24 20 8 8 0 0Z" fill="${c}" ${ink}/>
      <path d="M-4 4 L-22 40 L-10 34 L-6 46 L2 6 M4 4 L22 40 L10 34 L6 46 L-2 6" fill="${c}" ${ink} stroke-width="1.8"/><circle r="8" fill="${c}" ${ink}/></g>`;
  }
  function flowers() {
    const xs = S.flowers.length === 1 ? [180] : S.flowers.length === 2 ? [140, 222] : [118, 180, 242];
    return S.flowers.map((id, i) => {
      const f = FLOWERS.find(x => x.id === id);
      const h = [96, 118, 104][i] || 100;
      const g = (cx, rot, sc) => `<g transform="translate(${cx - 50 * sc} ${210 - 160 * sc}) scale(${sc}) rotate(${rot} 50 160)">${flowerSVG(f.t, f.p, f.c, h)}</g>`;
      return g(xs[i] - 14, -10, .9) + g(xs[i] + 12, 8, .82) + g(xs[i], 0, 1);
    }).join("");
  }
  function decorBack() {
    let s = "";
    if (S.decor.includes("candle")) s += `<rect x="236" y="160" width="26" height="50" rx="4" fill="#fff4d6" ${ink}/><path d="M249 160 v-8" ${ink}/><path d="M249 152 q-8 -10 0 -20 q8 10 0 20z" fill="#f6c945" ${ink} stroke-width="1.6"/>`;
    if (S.decor.includes("polaroid")) s += `<g transform="rotate(-10 110 180)"><rect x="84" y="140" width="56" height="66" fill="#fff" ${ink}/><rect x="90" y="146" width="44" height="40" fill="#bcd6e8"/><path d="M90 186 l12 -14 10 8 10 -12 12 18z" fill="#b9cfae"/><circle cx="124" cy="156" r="5" fill="#f3dd9b"/></g>`;
    if (S.decor.includes("teddy")) s += `<g transform="translate(116 176)"><circle cx="-16" cy="-18" r="9" fill="#c9a17a" ${ink}/><circle cx="16" cy="-18" r="9" fill="#c9a17a" ${ink}/><circle r="24" fill="#d9b48a" ${ink}/><ellipse cy="8" rx="10" ry="8" fill="#f6e2c6" ${ink} stroke-width="1.6"/><circle cx="-8" cy="-4" r="2.6" fill="#4a3b4f"/><circle cx="8" cy="-4" r="2.6" fill="#4a3b4f"/><circle cy="5" r="3" fill="#4a3b4f"/></g>`;
    if (S.decor.includes("choc")) s += `<g transform="translate(232 196) rotate(8)"><rect x="-26" y="-14" width="52" height="24" rx="4" fill="#8a5a3c" ${ink}/><circle cx="-12" cy="-2" r="5" fill="#b07a52"/><circle cx="2" cy="-2" r="5" fill="#b07a52"/><circle cx="16" cy="-2" r="5" fill="#b07a52"/></g>`;
    if (S.decor.includes("macaron")) s += `<g transform="translate(150 200)">${["#f2c4ce", "#b9cfae", "#cfc2e8"].map((c, i) => `<g transform="translate(${i * 22} ${i % 2 ? -6 : 0})"><rect x="-10" y="-10" width="20" height="8" rx="4" fill="${c}" ${ink} stroke-width="1.6"/><rect x="-9" y="-3" width="18" height="3" fill="#fffaf1"/><rect x="-10" y="0" width="20" height="8" rx="4" fill="${c}" ${ink} stroke-width="1.6"/></g>`).join("")}</g>`;
    return s;
  }
  function decorFront() {
    if (!S.decor.includes("lights")) return "";
    let s = `<path d="M74 236 Q130 262 180 244 T286 236" fill="none" stroke="#4a3b4f" stroke-width="1.4"/>`;
    [[92, 244], [118, 252], [146, 252], [210, 246], [238, 244], [264, 240]].forEach(([x, y], i) => {
      s += `<circle cx="${x}" cy="${y + 4}" r="9" fill="#ffe9a8" opacity=".45" class="twinkle-l" style="animation-delay:${i * .3}s"/><circle cx="${x}" cy="${y + 4}" r="4" fill="${["#ffe9a8", "#f7c6d1", "#d8ccf3"][i % 3]}" stroke="#4a3b4f" stroke-width="1.2"/>`;
    });
    return s;
  }
  function tag() {
    const t = S.card.trim();
    if (!t) return "";
    const short = t.length > 16 ? t.slice(0, 15) + "…" : t;
    return `<path d="M200 240 Q236 268 262 280" fill="none" stroke="#4a3b4f" stroke-width="1.4"/>
      <g transform="translate(258 274) rotate(12)"><path d="M0 0 H78 V40 H0 L-12 20Z" fill="#fffaf1" ${ink} stroke-width="1.8"/><circle cx="-2" cy="20" r="3" fill="none" stroke="#4a3b4f"/>
      <text x="36" y="25" text-anchor="middle" font-family="Caveat" font-size="14" fill="#4a3b4f">${esc(short)}</text></g>`;
  }
  function draw() {
    svg.innerHTML = `<ellipse cx="180" cy="324" rx="130" ry="12" fill="#e3cfd8" opacity=".7"/>${boxBack()}${decorBack()}${flowers()}${boxFront()}${ribbon()}${decorFront()}${tag()}`;
    const b = BOXES.find(x => x.id === S.box).name, f = S.flowers.map(id => FLOWERS.find(x => x.id === id).name);
    $("#hamper-summary").textContent = `a ${b}` + (f.length ? ` with ${f.join(" & ")}` : "") + (S.decor.length ? ` + ${S.decor.length} little extra${S.decor.length > 1 ? "s" : ""}` : "");
  }

  $("#hamper-wrap").addEventListener("click", (e) => {
    const prev = $(".hamper-preview");
    prev.classList.remove("wrap-anim"); void prev.offsetWidth; prev.classList.add("wrap-anim");
    const r = prev.getBoundingClientRect(); sparkle(r.left + r.width / 2, r.top + r.height / 2, 14);
    const count = store.get("hampers-made", 0) + 1; store.set("hampers-made", count);
    setTimeout(() => {
      const msg = S.card.trim() ? `<p class="hand" style="font-size:1.7rem;line-height:1.2;text-align:center;margin:.6rem 0 1rem">“${esc(S.card.trim())}”</p>` : `<p style="text-align:center;font-style:italic">(no card this time — the hamper speaks for itself)</p>`;
      openModal(`<div class="letter"><h3 id="modal-title">all wrapped up ✦</h3>
        <svg viewBox="0 0 360 340" style="width:min(100%,300px);margin:0 auto">${svg.innerHTML}</svg>
        ${msg}
        <p>${esc($("#hamper-summary").textContent)}. Somebody's going to open this and smile — that's kind of your thing.</p>
        <p class="sign">hamper no. ${count} from this little shop</p></div>`);
    }, 650);
  });
  $("#hamper-reset").addEventListener("click", () => {
    Object.assign(S, { box: "basket", ribbon: "rose", flowers: [], decor: [], card: "" });
    card.value = ""; store.set("hamper", S); syncButtons(); draw();
  });

  syncButtons(); draw();
})();
