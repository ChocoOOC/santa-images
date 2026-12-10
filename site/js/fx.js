/* Snowfall + magical particles, explosions, star bursts */
(function () {
  const cv = document.getElementById("snow");
  const ctx = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1, flakes = [], sparks = [], running = false, raf = 0, last = 0;

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round(Math.min(140, (W * H) / 14000));
    flakes = Array.from({ length: n }, () => mk(true));
    sparks = Array.from({ length: Math.round(n / 5) }, () => mkSpark());
  }
  function mk(any) {
    const z = Math.random();
    return { x: Math.random() * W, y: any ? Math.random() * H : -10, r: 0.8 + z * 2.6, v: 0.3 + z * 1.1, s: Math.random() * 6.28, a: 0.35 + z * 0.55, w: 0.4 + Math.random() };
  }
  function mkSpark() {
    return { x: Math.random() * W, y: Math.random() * H, p: Math.random() * 6.28, sp: 0.6 + Math.random() * 1.4, r: 0.8 + Math.random() * 1.6, vy: -0.08 - Math.random() * 0.15, hue: Math.random() < 0.7 ? "232,201,135" : "247,244,237" };
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(50, t - (last || t)) / 16.7; last = t;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v * dt; f.s += 0.01 * dt; f.x += Math.sin(f.s) * 0.35 * f.w * dt;
      if (f.y > H + 6) Object.assign(f, mk(false));
      ctx.globalAlpha = f.a; ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill();
    }
    for (const s of sparks) {
      s.p += 0.02 * s.sp * dt; s.y += s.vy * dt; if (s.y < -5) { s.y = H + 5; s.x = Math.random() * W; }
      const tw = Math.max(0, Math.sin(s.p)); if (tw < 0.05) continue;
      ctx.globalAlpha = tw * 0.8; ctx.fillStyle = "rgba(" + s.hue + ",1)";
      ctx.shadowColor = "rgba(" + s.hue + ",.9)"; ctx.shadowBlur = 8;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r * tw, 0, 6.283); ctx.fill(); ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
  }
  function start() { if (running) return; running = true; cv.hidden = false; last = 0; raf = requestAnimationFrame(frame); }
  function stop() { running = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); cv.hidden = true; }
  addEventListener("resize", () => { resize(); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { cancelAnimationFrame(raf); } else if (running) { last = 0; raf = requestAnimationFrame(frame); } });
  resize();

  const layer = document.getElementById("fx-layer");
  function animOK() { return NPI.prefs.get("anim") && !NPI.prefs.reduced; }

  /* Rina's explosion */
  function explode(x, y) {
    document.body.classList.remove("shake"); void document.body.offsetWidth;
    if (animOK()) document.body.classList.add("shake");
    const cols = ["#ffb347", "#ff6b3d", "#E8C987", "#fff3c4", "#9D2638", "#6b6b6b"];
    const n = animOK() ? 46 : 0;
    for (let i = 0; i < n; i++) {
      const d = document.createElement("div"); d.className = "boom";
      const a = Math.random() * 6.283, sp = 80 + Math.random() * 260, sz = 6 + Math.random() * 16;
      d.style.cssText = `left:${x}px;top:${y}px;width:${sz}px;height:${sz}px;background:${cols[i % cols.length]};box-shadow:0 0 12px ${cols[i % cols.length]}`;
      layer.appendChild(d);
      d.animate([{ transform: "translate(-50%,-50%) scale(1)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * sp}px),calc(-50% + ${Math.sin(a) * sp + 60}px)) scale(.2)`, opacity: 0, offset: 1 }],
        { duration: 900 + Math.random() * 700, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => d.remove();
    }
    const flash = document.createElement("div");
    flash.className = "starburst"; flash.style.setProperty("--x", x + "px"); flash.style.setProperty("--y", y + "px");
    flash.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,160,60,.65), transparent 40%)`;
    layer.appendChild(flash); setTimeout(() => flash.remove(), 1500);
  }
  /* Christmas Star burst */
  function starburst(x, y) {
    const flash = document.createElement("div"); flash.className = "starburst";
    flash.style.setProperty("--x", x + "px"); flash.style.setProperty("--y", y + "px");
    layer.appendChild(flash); setTimeout(() => flash.remove(), 1500);
    if (!animOK()) return;
    for (let i = 0; i < 36; i++) {
      const d = document.createElement("div"); d.textContent = i % 3 ? "✦" : "❄";
      const a = (i / 36) * 6.283, sp = 120 + Math.random() * 220;
      d.style.cssText = `position:absolute;left:${x}px;top:${y}px;color:${i % 2 ? "#E8C987" : "#fff"};font-size:${10 + Math.random() * 16}px;text-shadow:0 0 10px #E8C987`;
      layer.appendChild(d);
      d.animate([{ transform: "translate(-50%,-50%) rotate(0)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * sp}px),calc(-50% + ${Math.sin(a) * sp}px)) rotate(220deg)`, opacity: 0 }],
        { duration: 1400 + Math.random() * 600, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => d.remove();
    }
    sparks.forEach(s => { s.p = Math.PI / 2; s.sp *= 1.8; setTimeout(() => s.sp /= 1.8, 4000); });
  }
  NPI.fx = { start, stop, explode, starburst };
})();
