/* Shared helpers + interactive features */
(function () {
  const C = NPI.CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pick = a => a[Math.floor(Math.random() * a.length)];

  /* Image tag with repo-relative src and raw-GitHub fallback */
  function img(path, alt, cls = "", eager = false) {
    return `<img src="${C.ASSET_BASE + path}" data-fb="${C.ASSET_FALLBACK + path}" alt="${esc(alt)}" ${cls ? `class="${cls}"` : ""} ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="if(this.dataset.fb&&this.src!==this.dataset.fb){this.src=this.dataset.fb}">`;
  }
  function toast(msg, ms = 4200) {
    const t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); setTimeout(() => t.remove(), ms);
  }

  /* -------- Narrator (Christmas Chronicler) -------- */
  let chronTimer = 0;
  function say(text, hold = innerWidth < 600 ? 6000 : 9000) {
    const b = $("#chron-bubble"); $("#chron-text").textContent = text; b.hidden = false;
    clearTimeout(chronTimer); chronTimer = setTimeout(() => (b.hidden = true), hold);
  }
  function sayFor(view) { const pool = NPI.NARRATOR[view] || NPI.NARRATOR.home; say(pick(pool)); }

  /* -------- Countdown -------- */
  function nextChristmas() {
    const now = new Date(); let y = now.getFullYear();
    let t = new Date(y, C.CHRISTMAS.month, C.CHRISTMAS.day);
    if (now >= new Date(y, C.CHRISTMAS.month, C.CHRISTMAS.day + 1)) t = new Date(y + 1, C.CHRISTMAS.month, C.CHRISTMAS.day);
    return t;
  }
  function countdown(el) {
    function tick() {
      if (!document.body.contains(el)) return clearInterval(iv);
      const now = new Date(), t = nextChristmas(); let ms = t - now;
      if (ms <= 0) { el.innerHTML = `<div class="cd" style="min-width:auto;padding:12px 18px"><b>Merry Christmas!</b><span>Clocked out. Finally.</span></div>`; return; }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      el.innerHTML = [[d, "Days"], [h, "Hours"], [m, "Minutes"], [s, "Seconds"]].map(([v, l]) => `<div class="cd"><b>${String(v).padStart(2, "0")}</b><span>${l}</span></div>`).join("");
    }
    tick(); const iv = setInterval(tick, 1000);
  }

  /* -------- Salary calculator -------- */
  function calculator(root) {
    const W = NPI.WAGES;
    root.innerHTML = `
      <h3>Wage Calculator</h3>
      <label>Regular shifts (4 h each) <input type="number" min="0" max="60" value="10" id="c-reg"></label>
      <label>Overtime hours (€${W.overtime.toFixed(2)}) <input type="number" min="0" max="200" value="0" id="c-ot"></label>
      <label>Night-shift hours (€${W.night}) <input type="number" min="0" max="200" value="0" id="c-night"></label>
      <label>Christmas Eve hours (€${W.eve}) <input type="number" min="0" max="24" value="0" id="c-eve"></label>
      <label>Rina-lab exposure <select id="c-lab"><option value="0">None (wise)</option><option value="1">Occasional</option><option value="2">Daily (brave)</option></select></label>
      <div class="total" id="c-total" aria-live="polite">€0.00</div>
      <div class="tiny" style="color:#6b5a3c" id="c-break"></div>
      <p class="quip" id="c-quip"></p>`;
    const ids = ["c-reg", "c-ot", "c-night", "c-eve", "c-lab"];
    function upd() {
      const v = id => Math.max(0, parseFloat($("#" + id, root).value) || 0);
      const reg = v("c-reg") * W.shift * W.regular, ot = v("c-ot") * W.overtime, ni = v("c-night") * W.night, ev = v("c-eve") * W.eve;
      const tot = reg + ot + ni + ev, hrs = v("c-reg") * W.shift + v("c-ot") + v("c-night") + v("c-eve");
      $("#c-total", root).textContent = "€" + tot.toLocaleString("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      $("#c-break", root).textContent = `${hrs} h total · regular €${reg.toFixed(2)} · overtime €${ot.toFixed(2)} · night €${ni.toFixed(2)} · Christmas Eve €${ev.toFixed(2)} · rent €0 · meals €0`;
      const lab = v("c-lab");
      $("#c-quip", root).textContent = hrs === 0 ? "Zero hours. Elara has been notified. She is not angry, just disappointed."
        : hrs > 120 ? "That is more hours than Elara works. Nobody works more hours than Elara. Please lie down."
        : lab === 2 ? "Includes complimentary eyebrow regrowth. Hazard pay still ‘under review’ since 1987."
        : ev > 0 ? "Christmas Eve at €70/hour. The reindeer get carrots. You got the better deal."
        : tot > 1500 ? "Spend it wisely. Or at the Candy Cane Market. Same thing, really."
        : "Free housing, free meals, and this. Santa calls it ‘a fair deal’. Santa does not pay rent.";
    }
    ids.forEach(id => $("#" + id, root).addEventListener("input", upd)); upd();
  }

  /* -------- Naughty or Nice quiz -------- */
  function quiz(root) {
    const Q = NPI.QUIZ; let i = 0, score = 0;
    const box = $("#quiz-play", root);
    function render() {
      if (i >= Q.length) return result();
      const q = Q[i];
      box.innerHTML = `<div class="qbar" aria-hidden="true"><i style="width:${(i / Q.length) * 100}%"></i></div>
        <span class="eyebrow">Question ${i + 1} of ${Q.length}</span><h3>${esc(q.q)}</h3>
        <div class="qopts">${q.a.map((a, k) => `<button class="qopt" data-k="${k}">${esc(a[0])}</button>`).join("")}</div>`;
      box.querySelectorAll(".qopt").forEach(b => b.addEventListener("click", () => { score += q.a[+b.dataset.k][1]; i++; render(); box.querySelector(".qopt,button")?.focus(); }));
    }
    function result() {
      const r = NPI.QUIZ_RESULTS.find(r => score <= r.max);
      try { NPI.prefs.set("quiz", r.name); } catch (e) {}
      box.innerHTML = `<div class="qbar"><i style="width:100%"></i></div><span class="eyebrow">Vesper’s verdict · score ${score}/32</span>
        <div class="result-stamp">${esc(r.name)}</div><p class="lead">“${esc(r.line)}”</p>
        <p class="tiny">Purely fictional entertainment. Your real-world list status is between you and your conscience.</p>
        <button class="btn gold" id="q-again">Plead for a retrial</button>`;
      $("#q-again", box).addEventListener("click", () => { i = 0; score = 0; render(); });
      say(r.name === "Saint" ? "A Saint. On THIS website. I’m calling in an auditor." : r.name === "Absolute Menace" ? "Absolute Menace. I’ll be honest, you’re my favourite reader now." : "Vesper has filed your result. In pen.");
    }
    render();
  }

  /* -------- Secret Santa randomizer -------- */
  function secretSanta() {
    const s = NPI.STAFF.map(x => x.name.split(" ")[0]);
    let p; do { p = s.slice().sort(() => Math.random() - 0.5); } while (p.some((x, i) => x === s[i]));
    const gifts = ["a hand-knitted scarf", "a self-stirring mug", "a first-edition gothic novel", "a ‘World’s Okayest Boss’ trophy", "a box of dark chocolate", "fireproof gloves", "a framed photo of a reindeer", "a planner with colour-coded tabs", "a slightly sentient snow globe", "a cookie jar (empty, sorry)"];
    return s.map((g, i) => [g, p[i], pick(gifts)]);
  }

  /* -------- Personalised employee ID card (canvas, downloadable) -------- */
  function idCard(root) {
    const cv = $("#id-canvas", root), ctx = cv.getContext("2d");
    const dpt = $("#id-dept", root), nm = $("#id-name", root), rl = $("#id-role", root);
    NPI.HANDBOOK.departments.forEach(([d]) => dpt.insertAdjacentHTML("beforeend", `<option>${esc(d)}</option>`));
    const serial = "NPI-" + Math.floor(1000 + Math.random() * 8999) + "-" + new Date().getFullYear();
    function rr(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
    function star(cx, cy, R, r, n = 5) { ctx.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (i * Math.PI) / n - Math.PI / 2, rad = i % 2 ? r : R; ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); } ctx.closePath(); }
    function draw() {
      const W = cv.width, H = cv.height, name = (nm.value || "New Employee").slice(0, 26), role = (rl.value || "Seasonal Employee").slice(0, 32);
      ctx.clearRect(0, 0, W, H);
      const g = ctx.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#173a2c"); g.addColorStop(1, "#0b1f17");
      rr(0, 0, W, H, 36); ctx.fillStyle = g; ctx.fill();
      ctx.lineWidth = 6; const gg = ctx.createLinearGradient(0, 0, W, 0); gg.addColorStop(0, "#f3dca3"); gg.addColorStop(.5, "#b8873b"); gg.addColorStop(1, "#f3dca3");
      ctx.strokeStyle = gg; rr(14, 14, W - 28, H - 28, 26); ctx.stroke();
      ctx.fillStyle = "#9D2638"; ctx.fillRect(14, 70, W - 28, 64);
      ctx.fillStyle = "#F7F4ED"; ctx.font = "600 30px Cinzel, serif"; ctx.textBaseline = "middle"; ctx.fillText("NORTH POLE INDUSTRIES", 48, 103);
      ctx.font = "700 18px Montserrat, sans-serif"; ctx.fillStyle = "#E8C987"; ctx.textAlign = "right"; ctx.fillText("EMPLOYEE ID", W - 48, 103); ctx.textAlign = "left";
      // emblem
      ctx.save(); ctx.shadowColor = "#E8C987"; ctx.shadowBlur = 30; ctx.fillStyle = "#E8C987"; star(170, 300, 92, 38); ctx.fill(); ctx.restore();
      ctx.beginPath(); ctx.arc(170, 300, 120, 0, 6.283); ctx.strokeStyle = "rgba(232,201,135,.5)"; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = "#F7F4ED"; ctx.font = "700 46px Cinzel, serif"; ctx.fillText(name, 330, 240);
      ctx.fillStyle = "#E8C987"; ctx.font = "600 24px Montserrat, sans-serif"; ctx.fillText(role.toUpperCase(), 330, 290);
      ctx.fillStyle = "#b9c4bb"; ctx.font = "500 22px Montserrat, sans-serif";
      ctx.fillText("Department: " + dpt.value, 330, 340); ctx.fillText("Clearance: Snowflake (Level 1)", 330, 376); ctx.fillText("Valid: Dec 1 – Dec 25 · " + serial, 330, 412);
      ctx.fillStyle = "#E8C987"; ctx.font = "italic 26px Lora, serif"; ctx.fillText("“I applied for a part-time job, not to save Christmas!”", 48, H - 60);
      // 18+ dot
      ctx.beginPath(); ctx.arc(W - 70, 200, 32, 0, 6.283); ctx.fillStyle = "#9D2638"; ctx.fill(); ctx.strokeStyle = "#E8C987"; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = "#fff"; ctx.font = "800 20px Montserrat, sans-serif"; ctx.textAlign = "center"; ctx.fillText("18+", W - 70, 201); ctx.textAlign = "left";
      // barcode
      let x = W - 330; ctx.fillStyle = "#F7F4ED"; while (x < W - 60) { const w = ((x * 7 + name.length) % 3) + 1; ctx.fillRect(x, 440, w * 2, 44); x += w * 2 + 3; }
    }
    [nm, rl, dpt].forEach(e => e.addEventListener("input", draw));
    $("#id-dl", root).addEventListener("click", () => {
      draw();
      const a = document.createElement("a"); a.download = "NPI_employee_id_" + (nm.value || "new_employee").replace(/\W+/g, "_") + ".png";
      a.href = cv.toDataURL("image/png"); document.body.appendChild(a); a.click(); a.remove();
      say("ID card issued. Laminated by Elara, judged by Vesper, lost by you within the week.");
    });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(draw);
  }

  NPI.ui = { $, esc, pick, img, toast, say, sayFor, countdown, calculator, quiz, secretSanta, idCard };
})();
