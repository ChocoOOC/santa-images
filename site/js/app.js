/* Router + page renderers + easter eggs */
(function () {
  const { $, esc, pick, img, toast, say, sayFor } = NPI.ui;
  const C = NPI.CONFIG;
  const STAFF = Object.fromEntries(NPI.STAFF.map(s => [s.id, s]));
  const rendered = {};
  const modal = $("#modal"), modalBody = $("#modal-body");

  /* ---------------- helpers ---------------- */
  const head = (eyebrow, title, lead) => `<header class="sec-head"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ""}<div class="ornament">✦</div></header>`;
  const charChips = ids => ids.map(id => `<button class="chip char" data-char="${id}">${esc(STAFF[id].name)}</button>`).join("") || `<span class="chip">You (and your neighbours)</span>`;
  const storyBtn = (label = "Start Story", cls = "btn gold") => C.STORY_URL
    ? `<a class="${cls}" href="${esc(C.STORY_URL)}" target="_blank" rel="noopener">${label} →</a>`
    : `<button class="${cls}" aria-disabled="true" data-nostory>${label} <small style="opacity:.75">· link coming soon</small></button>`;
  function openModal(html, onOpen) {
    modalBody.innerHTML = html; modalBody.scrollTop = 0;
    if (!modal.open) { modal.showModal ? modal.showModal() : modal.setAttribute("open", ""); }
    onOpen && onOpen(modalBody);
  }
  function closeModal() { modal.open && modal.close(); }
  $("#modal-x").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  const EGGS = [
    ["cookies", "Santa’s cookies", "A cookie plate floats around the site. Santa would rather you didn’t."],
    ["rina", "Rina’s prototype", "Something with gears is begging to be pressed."],
    ["star", "The Christmas Star", "Touch a star — the logo, Star Plaza, the Magic diagram or a floating one."],
    ["regs", "Hidden regulations", "Poke the Handbook’s official seal three times. Or catch the floating scroll."],
    ["santa", "Secret Santa", "December 15 on the calendar — or grab the floating gift."],
    ["narrator", "The Chronicler’s secret", "Catch the floating quill, or keep asking the narrator (bottom right)."],
    ["idcard", "Employee ID card", "Download your own ID card in the Handbook."],
    ["konami", "Cheat code", "↑ ↑ ↓ ↓ ← → ← → B A. Old school."]
  ];
  function eggCount() { return (NPI.prefs.get("eggs") || []).length; }
  function updateTracker() { $("#egg-count").textContent = eggCount(); $("#egg-tracker").classList.toggle("done", eggCount() >= EGGS.length); }
  function egg(id, msg) {
    const had = (NPI.prefs.get("eggs") || []).includes(id);
    const n = NPI.prefs.egg(id); updateTracker();
    if (!had) {
      toast(`🥚 Easter egg found (${n}/${EGGS.length}): ${msg}`);
      const t = $("#egg-tracker"); t.classList.remove("pop"); void t.offsetWidth; t.classList.add("pop");
      if (n === EGGS.length) setTimeout(() => { NPI.fx.starburst(innerWidth / 2, innerHeight / 3); say("All eight eggs. You’ve officially spent more time on this site than Santa has on paperwork, ever. Respect."); }, 1200);
    }
    spawnFloaters();
  }
  NPI.egg = egg;
  function trackerModal() {
    const got = NPI.prefs.get("eggs") || [];
    openModal(`<h2 id="modal-title">Easter Egg Hunt</h2><p class="lead">${got.length}/${EGGS.length} found. Glowing, floating things are clickable. The Chronicler is not responsible for explosions.</p>
      <ul class="egg-list">${EGGS.map(([id, name, hint]) => `<li class="${got.includes(id) ? "got" : ""}"><span class="egg-ic">${got.includes(id) ? "✦" : "🥚"}</span><div><b>${esc(name)}</b><br><span>${got.includes(id) ? "Found!" : esc(hint)}</span></div></li>`).join("")}</ul>`);
  }

  /* Floating collectibles that drift around the page */
  const FLOATERS = [
    { k: "cookies", icon: "🍪", label: "Santa’s cookies", act: e => cookieClick() },
    { k: "rina", icon: "⚙️", label: "Rina’s prototype — do not press", act: e => rinaBoom(e) },
    { k: "star", icon: "⭐", label: "A fallen piece of the Christmas Star", act: e => starClick(e) },
    { k: "santa", icon: "🎁", label: "A mysterious Secret Santa gift", act: () => event(15) },
    { k: "regs", icon: "📜", label: "A scroll of unlisted regulations", act: () => hiddenRegs() },
    { k: "narrator", icon: "✒️", label: "The Chronicler’s lost quill", act: () => { say(pick(NPI.NARRATOR.hidden)); egg("narrator", "The Chronicler told you a secret."); } },
    { k: "idcard", icon: "🪪", label: "An unclaimed employee badge", act: () => { location.hash = "#handbook"; setTimeout(() => $("#id-name")?.scrollIntoView({ behavior: "smooth", block: "center" }), 400); say("Your badge is waiting in the Handbook. Fill in your name and download it."); } }
  ];
  function spawnFloaters() {
    document.querySelectorAll(".floater").forEach(f => f.remove());
    const view = document.querySelector(".view:not([hidden])"); if (!view) return;
    const got = NPI.prefs.get("eggs") || [];
    let pool = FLOATERS.filter(f => !got.includes(f.k)).sort(() => Math.random() - .5);
    pool = pool.concat(FLOATERS.filter(f => got.includes(f.k)).sort(() => Math.random() - .5));
    const n = Math.max(3, Math.min(4, Math.round(view.offsetHeight / 700)));
    pool.slice(0, n).forEach((f, i) => {
      const b = document.createElement("button"); b.className = "floater"; b.type = "button";
      b.innerHTML = `<span aria-hidden="true">${f.icon}</span><em>${esc(f.label)}</em>`; b.setAttribute("aria-label", f.label + " (easter egg)");
      const left = i % 2 === 0;
      b.style.top = Math.min(94, ((i + 0.5) / n) * 100 + (Math.random() * 10 - 5)) + "%";
      b.style.left = (left ? 2.5 + Math.random() * 3 : 93 - Math.random() * 3) + "%";
      b.style.setProperty("--dx", (left ? 1 : -1) * (14 + Math.random() * 18) + "px");
      b.style.setProperty("--dy", (10 + Math.random() * 16) + "px");
      b.style.animationDelay = (-Math.random() * 8) + "s";
      b.addEventListener("click", e => { f.act(e); b.classList.add("caught"); setTimeout(spawnFloaters, 900); });
      view.appendChild(b);
    });
  }
  function hiddenRegs() {
    openModal(`<h2 id="modal-title">Unlisted Regulations</h2><p class="lead">These do not appear in the official handbook. You did not read them here.</p><ul>${NPI.HANDBOOK.hidden.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`, () => egg("regs", "Hidden regulations unsealed."));
  }

  /* ---------------- HOME ---------------- */
  function home(el) {
    const ann = NPI.NARRATOR.announcements;
    el.innerHTML = `
    <div class="hero wrap">
      <div class="hero-grid">
        <div class="cover-frame">${img("banner/cover.webp", "Animated cover: the six staff members of Santa's Part-Time Employee", "", true)}</div>
        <div>
          <span class="eyebrow">North Pole Industries · Seasonal Recruitment ${new Date().getFullYear()}</span>
          <h1>Santa’s <span style="white-space:nowrap">Part-Time</span> Employee</h1>
          <p class="tagline">I applied for a part-time job, not to save Christmas!</p>
          <p class="intro">You answered a strange job listing — <em>seasonal help wanted, €35/hour, free housing, North Pole</em> — expecting a mall grotto. Instead you stepped through a golden portal into <strong>Christmas Town</strong>: a hidden pocket dimension of permanent winter, magical technology, sentient gingerbread and roughly 2,400 residents who all seem to know your name already.</p>
          <p class="intro">Your contract runs from December 1 to Christmas Day. Your coworkers include a 1,700-year-old founder who hides from paperwork, a manager who doesn’t, an engineer who explodes things, a winter spirit who makes it snow when she’s sad, a glamorous heiress and the woman who keeps the Naughty List. You are not the chosen one. You are staff.</p>
          <div class="hero-cta"><a class="btn gold" href="#scenarios">Start Story</a><a class="btn" href="#staff">Meet the Staff</a></div>
          <div class="cd-label">Countdown to Christmas Day</div>
          <div class="countdown" id="cd"></div>
        </div>
      </div>
    </div>

    <div class="wrap"><div class="stats" role="list">${NPI.STATS.map(s => `<div class="stat" role="listitem" tabindex="0" title="${esc(s.note)}" data-note="${esc(s.note)}"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join("")}</div></div>

    <div class="sec wrap">
      <div class="grid g2" style="align-items:start">
        <div class="notice-board">
          <h3>Company Announcements</h3>
          ${ann.map((a, i) => `<div class="notice" style="--rot:${[-1.2, .8, -.5, 1.1, -.9][i % 5]}deg"><b>${esc(a[0])}</b>${esc(a[1])}</div>`).join("")}
          <button class="cookie-jar egg-hl" id="home-cookies" style="color:#7a1b2b;border-color:#7a1b2b" title="Property of S. Claus. DO NOT TOUCH.">🍪 Santa’s cookie plate — do not touch</button>
        </div>
        <div>
          <div class="ticker card" style="margin-bottom:18px">
            <div class="siren" aria-hidden="true">🚨</div>
            <div><span class="eyebrow">Live workplace incident</span><p id="mini-inc" style="margin:0" aria-live="polite"></p>
            <button class="linkish" id="mini-next" style="margin-top:8px">Next incident</button> · <a href="#incidents">All reports</a></div>
          </div>
          <div class="card">
            <span class="eyebrow">The Christmas Chronicler says</span>
            <blockquote class="narr-quote" id="home-narr"></blockquote>
            <button class="linkish" id="home-narr-next">More commentary, please (you’ll regret this)</button>
          </div>
        </div>
      </div>
    </div>

    <div class="sec wrap" style="padding-top:0">
      ${head("Christmas Town", "A town that is always December", "Twelve major locations inside a hidden pocket dimension at the North Pole, all powered by the Christmas Star. Tap a place to visit it on the map.")}
      <div class="overview-strip">${NPI.LOCATIONS.slice(0, 8).map(l => `<a class="ov" href="#town/${l.id}">${img(l.img, l.name)}<span>${esc(l.name)}</span></a>`).join("")}</div>
      <p style="text-align:center;margin-top:20px"><a class="btn" href="#town">Open the town map</a> <a class="btn ghost" href="#lore">Read the lore</a></p>
    </div>`;
    NPI.ui.countdown($("#cd", el));
    let k = Math.floor(Math.random() * NPI.MINI_INCIDENTS.length);
    const inc = () => { $("#mini-inc", el).textContent = NPI.MINI_INCIDENTS[k++ % NPI.MINI_INCIDENTS.length]; };
    inc(); $("#mini-next", el).addEventListener("click", inc);
    setInterval(() => { const h = location.hash.slice(1); if (!document.hidden && (h === "" || h === "home")) inc(); }, 12000);
    const nq = () => { $("#home-narr", el).innerHTML = `“${esc(pick(NPI.NARRATOR.home))}”<cite>— The Christmas Chronicler</cite>`; };
    nq(); $("#home-narr-next", el).addEventListener("click", nq);
    $("#home-cookies", el).addEventListener("click", cookieClick);
    el.querySelectorAll(".stat").forEach(s => s.addEventListener("click", () => say(s.dataset.note)));
  }

  /* Santa's cookies easter egg */
  function cookieClick() {
    const n = (NPI.prefs.get("cookies") || 0) + 1; NPI.prefs.set("cookies", n);
    const lines = NPI.NARRATOR.cookies;
    say(lines[Math.min(n, lines.length) - 1]);
    if (n === 1) egg("cookies", "Santa’s cookies are no longer safe.");
    if (n > lines.length) say("There are no cookies left. You are clicking an empty plate. Santa is watching. He is not jolly.");
  }

  /* ---------------- STAFF ---------------- */
  function staff(el) {
    el.innerHTML = `<div class="sec wrap">${head("Personnel Files", "Meet the Staff", "Six employees, one workshop, zero functioning HR department. Select a file to open it.")}
      <div class="staff-grid">${NPI.STAFF.map(s => `
        <button class="staff-card" data-char="${s.id}" style="--a:${s.theme.a};--b:${s.theme.b};--c:${s.theme.c}" aria-label="Open profile: ${esc(s.name)}, ${esc(s.title)}">
          ${img(s.img, "Portrait of " + s.name)}
          <div class="meta"><span class="role">${esc(s.title)}</span><h3>${esc(s.name)}</h3><span class="tiny">${esc(s.species)} · ${esc(s.height)}</span></div>
        </button>`).join("")}</div>
      <p class="map-note">Each portrait is the official neutral ID photo. Everything else about them, you’ll discover on the job.</p></div>`;
  }
  function profile(id) {
    const s = STAFF[id]; if (!s) return;
    const list = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    openModal(`<article class="profile" style="--a:${s.theme.a};--b:${s.theme.b};--c:${s.theme.c}">
      <div class="profile-top">
        <div class="profile-portrait">${img(s.img, "Portrait of " + s.name)}</div>
        <div>
          <span class="eyebrow" style="color:var(--b)">Personnel file · ${esc(s.title)}</span>
          <h2 id="modal-title">${esc(s.name)}</h2>${s.aka ? `<div class="aka">a.k.a. ${esc(s.aka)}</div>` : ""}
          <div class="facts">
            <div class="fact"><small>Age</small><span>${esc(s.age)}</span></div>
            <div class="fact"><small>Apparent age</small><span>${esc(s.apparent)}</span></div>
            <div class="fact"><small>Species</small><span>${esc(s.species)}</span></div>
            <div class="fact"><small>Gender</small><span>${esc(s.gender)}</span></div>
            <div class="fact"><small>Height</small><span>${esc(s.height)}</span></div>
            <div class="fact"><small>Residence</small><span>${esc(s.residence)}</span></div>
          </div>
          <h4>Occupation</h4><p>${esc(s.occupation)}</p>
          <h4>Appearance</h4><p>${esc(s.appearance)}</p>
          <h4>Personality</h4><p>${esc(s.personality)}</p>
          <h4>Background &amp; history</h4><p>${esc(s.background)}</p>
          <h4>Motivations</h4><p>${esc(s.motivation)}</p>
          <h4>Magical abilities</h4>${list(s.abilities)}
          <div class="grid g3" style="margin-top:6px"><div><h4>Likes</h4>${list(s.likes)}</div><div><h4>Dislikes</h4>${list(s.dislikes)}</div><div><h4>Hobbies</h4>${list(s.hobbies)}</div></div>
          <h4>Relationships</h4><div class="rel">${s.relationships.map(r => `<b>${esc(r[0])}</b><span>${esc(r[1])}</span>`).join("")}</div>
          <blockquote class="sigquote">“${esc(s.quote)}”</blockquote>
          <p class="profile-narr">Chronicler’s note: ${esc(s.narrator)}</p>
          ${s.id === "santa" ? `<button class="cookie-jar egg-hl" id="p-cookies">🍪 Santa’s personal cookie tin</button>` : ""}
          ${s.id === "rina" ? `<button class="machine-btn egg-hl" id="p-machine">⚙ Prototype #47 — DO NOT PRESS</button>` : ""}
          ${s.id === "noelle" ? `<button class="machine-btn egg-hl" id="p-star">✦ Ask Noelle for a little starfire</button>` : ""}
        </div>
      </div></article>`, b => {
        $("#p-cookies", b)?.addEventListener("click", cookieClick);
        $("#p-machine", b)?.addEventListener("click", e => rinaBoom(e));
        $("#p-star", b)?.addEventListener("click", e => starClick(e));
      });
  }

  /* Rina's machinery easter egg */
  function rinaBoom(e) {
    const r = e.currentTarget.getBoundingClientRect();
    NPI.fx.explode(r.left + r.width / 2, r.top + r.height / 2);
    say(pick(["That was the eighth lab. Elara is updating the laminated receipts.", "Rina: “Okay that was AWESOME — I mean, terrible. Safety first. AWESOME though.”", "Explosion logged as ‘minor sparkage’. Eyebrows sold separately."]));
    egg("rina", "You pressed the button. Of course you pressed the button.");
  }
  /* Christmas Star easter egg */
  function starClick(e) {
    const r = (e.currentTarget || e.target).getBoundingClientRect();
    NPI.fx.starburst(r.left + r.width / 2, r.top + r.height / 2);
    say(pick(["You touched the Christmas Star. Goodwill +1. Paperwork +3.", "The Star glows brighter. Somewhere, a sad person just smiled at nothing. Nice work.", "Careful — Noelle gets jealous when the Star gets more attention than her."]));
    egg("star", "The Christmas Star approves of you. Probably.");
  }

  /* ---------------- TOWN ---------------- */
  function town(el) {
    el.innerHTML = `<div class="sec wrap">${head("Christmas Town", "The Town Map", "A hidden pocket dimension beside the North Pole. Tap a marker to visit a location.")}
      <div class="map-wrap"><div class="map-scroller"><div class="map-inner">
        <img src="assets/map.webp" alt="Illustrated map of Christmas Town: a snowy valley village around a giant Christmas tree, with a manor on the hill, a frozen lake and hot springs" width="1216" height="832">
        ${NPI.LOCATIONS.map(l => `<button class="pin${l.side === "l" ? " l" : ""}" style="left:${l.x}%;top:${l.y}%" data-loc="${l.id}" aria-label="${esc(l.name)}"><i>${l.n}</i><span>${esc(l.name)}</span></button>`).join("")}
      </div></div></div>
      <p class="map-note">Swipe sideways on small screens. Geography is provisional — Christmas Town is a pocket dimension, and it rearranges itself when Elara isn’t looking.</p>
      <div class="loc-list">${NPI.LOCATIONS.map(l => `<button class="loc-btn" data-loc="${l.id}"><b>${String(l.n).padStart(2, "0")}</b>${esc(l.name)}</button>`).join("")}</div></div>`;
  }
  function showLocation(id) {
    const l = NPI.LOCATIONS.find(x => x.id === id); if (!l) return;
    openModal(`<article class="loc-detail">
      <div class="banner">${img(l.img, l.name)}</div>
      <span class="eyebrow">Location ${String(l.n).padStart(2, "0")} of 12</span>
      <h2 id="modal-title">${esc(l.name)}</h2>
      <p class="lead" style="font-size:1.12rem">${esc(l.desc)}</p>
      <div class="grid g3">
        <div><h4 class="eyebrow">Relevant staff</h4>${charChips(l.chars)}</div>
        <div><h4 class="eyebrow">Activities</h4><ul>${l.acts.map(a => `<li>${esc(a)}</li>`).join("")}</ul></div>
        <div><h4 class="eyebrow">Access</h4><p>${esc(l.access)}</p></div>
      </div>
      ${l.egg === "gear" ? `<button class="machine-btn egg-hl" id="l-gear">⚙ Pull the big red lever</button>` : ""}
      ${l.egg === "star" ? `<button class="machine-btn egg-hl" id="l-star">✦ Reach for the Christmas Star</button>` : ""}
      ${l.egg === "cookie" ? `<button class="cookie-jar egg-hl" id="l-cookie">🍪 “Reserved for S. Claus” cookie plate</button>` : ""}
    </article>`, b => {
      $("#l-gear", b)?.addEventListener("click", rinaBoom);
      $("#l-star", b)?.addEventListener("click", starClick);
      $("#l-cookie", b)?.addEventListener("click", cookieClick);
    });
  }

  /* ---------------- LORE ---------------- */
  function lore(el) {
    el.innerHTML = `<div class="sec wrap">${head("Encyclopedia Borealis", "World Lore &amp; History", "Compiled from the Administration archives. Footnotes by the Christmas Chronicler; corrections by Elara.")}
      <div class="lore-layout">
        <nav class="lore-toc" aria-label="Lore topics">${NPI.LORE.map(x => `<a href="#lore/${x.id}" data-lore="${x.id}">${esc(x.title)}</a>`).join("")}</nav>
        <div class="parchment">
          ${NPI.LORE.map(x => `<section class="lore-entry" id="lore-${x.id}"><h3>${esc(x.title)}</h3>${x.body.map(p => `<p>${esc(p)}</p>`).join("")}</section>`).join("")}
          <p class="prov">Archive note: This encyclopedia follows the production brief. Entries may be revised once the full Keyword Book is filed with Administration.</p>
        </div>
      </div></div>`;
    el.querySelectorAll("[data-lore]").forEach(a => a.addEventListener("click", ev => { ev.preventDefault(); scrollLore(a.dataset.lore); history.replaceState(null, "", "#lore/" + a.dataset.lore); }));
  }
  function scrollLore(id) { const t = $("#lore-" + id); if (t) t.scrollIntoView({ behavior: NPI.prefs.get("anim") ? "smooth" : "auto" }); document.querySelectorAll(".lore-toc a").forEach(a => a.classList.toggle("on", a.dataset.lore === id)); }

  /* ---------------- MAGIC ---------------- */
  function magic(el) {
    const M = NPI.MAGIC, cx = 250, cy = 250, R = 170;
    const pos = M.map((m, i) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / M.length; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; });
    el.innerHTML = `<div class="sec wrap">${head("Christmas Magic", "The Five Branches", "All Christmas Magic flows from one source: the goodwill gathered by the Christmas Star. Select a branch — or the Star itself.")}
      <div class="magic-stage">
        <svg class="magic-svg" viewBox="0 0 500 500" role="group" aria-label="Diagram of the five branches of Christmas Magic around the Christmas Star">
          <defs><radialGradient id="cg"><stop offset="0" stop-color="#fff6d8"/><stop offset=".5" stop-color="#E8C987"/><stop offset="1" stop-color="#E8C987" stop-opacity="0"/></radialGradient></defs>
          <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="rgba(232,201,135,.25)" stroke-width="1"/>
          <polygon points="${pos.map(p => p.join(",")).join(" ")}" fill="none" stroke="rgba(232,201,135,.18)"/>
          ${pos.map((p, i) => `<line class="beam" x1="${cx}" y1="${cy}" x2="${p[0]}" y2="${p[1]}" stroke="${M[i].color}" stroke-width="2" opacity=".7"/>`).join("")}
          <g class="core egg-core" tabindex="0" role="button" aria-label="The Christmas Star" id="magic-core"><circle cx="${cx}" cy="${cy}" r="70" fill="url(#cg)"/>
            <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="58" fill="#fff6d8">✦</text></g>
          ${M.map((m, i) => `<g class="node" data-m="${m.id}" tabindex="0" role="button" aria-label="${esc(m.name)}">
            <circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="44" fill="#0f251d" stroke="${m.color}" stroke-width="3"/>
            <text x="${pos[i][0]}" y="${pos[i][1] + 9}" text-anchor="middle" font-size="28" fill="${m.color}">${m.glyph}</text>
            <text x="${pos[i][0]}" y="${pos[i][1] + (pos[i][1] < cy - 10 ? -54 : 66)}" text-anchor="middle" font-size="15" font-family="Cinzel,serif" fill="#F7F4ED">${esc(m.name)}</text></g>`).join("")}
        </svg>
        <div class="card magic-detail" id="magic-detail" aria-live="polite"></div>
      </div></div>`;
    const det = $("#magic-detail", el);
    function show(id) {
      const m = M.find(x => x.id === id);
      el.querySelectorAll(".node").forEach(n => n.classList.toggle("on", n.dataset.m === id));
      det.innerHTML = `<h3><span class="glyph" style="color:${m.color}">${m.glyph}</span>${esc(m.name)}</h3><p class="lead" style="font-size:1.1rem">${esc(m.summary)}</p>
        <h4 class="eyebrow">Practitioners</h4><p>${m.practitioners.map(esc).join(" · ")}</p>
        <div class="grid g2"><div><h4 class="eyebrow">Applications</h4><ul>${m.uses.map(u => `<li>${esc(u)}</li>`).join("")}</ul></div>
        <div><h4 class="eyebrow">Limitations</h4><ul>${m.limits.map(u => `<li>${esc(u)}</li>`).join("")}</ul></div></div>
        <h4 class="eyebrow">Connection to the Star</h4><p>${esc(m.star)}</p>`;
    }
    el.querySelectorAll(".node").forEach(n => { n.addEventListener("click", () => show(n.dataset.m)); n.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(n.dataset.m); } }); });
    const core = $("#magic-core", el);
    const coreAct = e => { starClick({ currentTarget: core }); det.innerHTML = `<h3><span class="glyph" style="color:#E8C987">✦</span>The Christmas Star</h3><p class="lead" style="font-size:1.1rem">The source of all five branches. It gathers the world’s goodwill — every kindness, every gift given freely — and returns it as light.</p><p>When goodwill is high, the town shines; when it runs low, everything dims, from the reindeers’ flight to the warmth of the hot springs. That is why the job matters, even the part-time kind.</p>`; };
    core.addEventListener("click", coreAct); core.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); coreAct(); } });
    show("star");
  }

  /* ---------------- HANDBOOK ---------------- */
  function handbook(el) {
    const H = NPI.HANDBOOK, W = NPI.WAGES, L = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
    el.innerHTML = `<div class="sec wrap">${head("Human Resources", "Employee Handbook", "Mandatory reading. There will be no quiz. (There is a quiz. Vesper hosts it.)")}
      <article class="handbook">
        <div class="hb-head"><div><span class="eyebrow" style="color:#7a1b2b">North Pole Industries · Document HR-001 · Rev. 1,700</span>
          <h2 style="margin:0">Seasonal Employee Handbook</h2><p style="margin:6px 0 0;font-style:italic">Issued by Elara Evergreen, Executive Manager. Please do not lose this. She will know.</p></div>
          <button class="seal egg-hl" id="hb-seal" title="Official seal. Probably shouldn’t click it three times.">APPROVED<br>✦<br>E.E.</button></div>
        <div class="hb-grid">
          <section><h3>1. Departments &amp; Occupations</h3><table><tbody>${H.departments.map(d => `<tr><th scope="row">${esc(d[0])}</th><td>${esc(d[1])}</td></tr>`).join("")}</tbody></table></section>
          <section><h3>2. Wages</h3><table><thead><tr><th>Type</th><th>Rate</th></tr></thead><tbody>
            <tr><td>Regular</td><td>€${W.regular.toFixed(2)} / hour</td></tr><tr><td>Overtime</td><td>€${W.overtime.toFixed(2)} / hour</td></tr>
            <tr><td>Night shift</td><td>€${W.night.toFixed(2)} / hour</td></tr><tr><td>Christmas Eve</td><td>€${W.eve.toFixed(2)} / hour</td></tr>
            <tr><td>Standard shift</td><td>${W.shift} hours</td></tr><tr><td>Accommodation &amp; ordinary meals</td><td>Free</td></tr></tbody></table></section>
          <section><h3>3. Employment Contract</h3>${L(H.contract)}</section>
          <section><h3>4. Employee Benefits</h3>${L(H.benefits)}</section>
          <section><h3>5. Accommodation</h3>${L(H.accommodation)}</section>
          <section><h3>6. Working Conditions</h3>${L(H.conditions)}</section>
          <section><h3>7. Workplace Regulations</h3>${L(H.regulations)}<div id="hidden-regs" hidden><h3 style="margin-top:14px">7b. Unlisted Regulations</h3>${L(H.hidden)}</div></section>
          <section><h3>8. Safety Warnings</h3>${H.warnings.map(w => `<div class="warn"><b>${esc(w[0])}</b><span>${esc(w[1])}</span></div>`).join("")}</section>
        </div>
        <div class="hb-grid" style="margin-top:26px">
          <section class="calc" id="calc"></section>
          <section><h3>9. Employee ID Card</h3><p>Personalise your official badge. Downloads as an image.</p>
            <label class="calc" style="display:block;padding:12px">
              <span style="display:grid;gap:8px">
              <input id="id-name" maxlength="26" placeholder="Your name" aria-label="Your name">
              <input id="id-role" maxlength="32" placeholder="Role (e.g. Seasonal Toy Assistant)" aria-label="Your role">
              <select id="id-dept" aria-label="Department"></select></span></label>
            <canvas id="id-canvas" width="1000" height="600" style="width:100%;border-radius:12px;margin:10px 0" aria-label="Preview of your employee ID card"></canvas>
            <button class="btn red egg-hl" id="id-dl">Download my ID card</button></section>
        </div>
      </article></div>`;
    NPI.ui.calculator($("#calc", el)); NPI.ui.idCard(el);
    let clicks = 0;
    $("#hb-seal", el).addEventListener("click", () => {
      clicks++;
      if (clicks === 3) { $("#hidden-regs", el).hidden = false; say("You found the regulations Elara keeps off the official copy. Don’t tell her. Don’t tell Vesper. Vesper already knows."); egg("regs", "Hidden regulations unsealed."); }
      else if (clicks < 3) say(clicks === 1 ? "That’s an official seal. Please stop poking it." : "Once more and something will happen. That’s not a threat. It’s a regulation.");
    });
  }

  /* ---------------- CALENDAR ---------------- */
  function calendar(el) {
    const now = new Date(), year = now.getFullYear();
    const first = new Date(year, 11, 1), offset = (first.getDay() + 6) % 7; // Monday first
    const isDec = now.getMonth() === 11;
    let cells = "";
    for (let i = 0; i < offset; i++) cells += `<div class="day empty" aria-hidden="true"></div>`;
    for (let d = 1; d <= 31; d++) {
      const e = NPI.EVENTS[d], cls = ["day", e ? "ev" : "", d >= 24 && d <= 25 ? "big" : "", isDec && d === now.getDate() ? "today" : "", isDec && d < now.getDate() ? "past" : ""].join(" ");
      cells += e ? `<button class="${cls}" data-day="${d}" aria-label="December ${d}: ${esc(e.t)}"><span>${d}</span><small>${esc(e.t)}</small></button>`
        : `<div class="${cls}"><span>${d}</span></div>`;
    }
    el.innerHTML = `<div class="sec wrap">${head("Seasonal Schedule", `December ${year}`, "Fourteen official events between orientation and Christmas Day. Select a highlighted date.")}
      <div class="card"><div class="cal">${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(d => `<div class="dow">${d}</div>`).join("")}${cells}</div></div>
      <p class="map-note">${isDec ? `Today is December ${now.getDate()}. ${now.getDate() < 24 ? `${24 - now.getDate()} days until the sleigh launches.` : "It’s happening. Hold on to something."}` : "Event dates repeat every December. Elara has already printed next year’s."}</p></div>`;
  }
  function event(d) {
    const e = NPI.EVENTS[d]; if (!e) return; const loc = NPI.LOCATIONS.find(l => l.name === e.loc);
    openModal(`<article>${loc ? `<div class="loc-detail"><div class="banner">${img(loc.img, loc.name)}</div></div>` : ""}
      <span class="eyebrow">December ${d}</span><h2 id="modal-title">${esc(e.t)}</h2><p class="lead" style="font-size:1.12rem">${esc(e.d)}</p>
      <h4 class="eyebrow">Location</h4><p>${loc ? `<button class="chip char" data-loc="${loc.id}">${esc(loc.name)}</button>` : esc(e.loc)}</p>
      <h4 class="eyebrow">Characters</h4><p>${charChips(e.chars)}</p>
      ${d === 15 ? `<div class="card" style="margin-top:12px"><h4 class="eyebrow">Secret Santa Randomizer</h4><div id="ss-out"></div><button class="btn gold egg-hl" id="ss-go">Draw names</button></div>` : ""}
    </article>`, b => {
      const go = $("#ss-go", b); if (!go) return;
      go.addEventListener("click", () => {
        $("#ss-out", b).innerHTML = `<table style="width:100%;margin-bottom:12px">${NPI.ui.secretSanta().map(r => `<tr><td><b>${esc(r[0])}</b></td><td>→ ${esc(r[1])}</td><td class="tiny">${esc(r[2])}</td></tr>`).join("")}</table>`;
        say("Names drawn. Somebody got Elara. Somebody always gets Elara."); egg("santa", "Secret Santa rigged — er, randomised.");
      });
    });
  }

  /* ---------------- QUIZ ---------------- */
  function quiz(el) {
    const v = STAFF.vesper;
    el.innerHTML = `<div class="sec wrap">${head("Wish Records Division", "Naughty or Nice?", "An official, completely scientific personality assessment. Hosted by Vesper Holly. Results are fictional; her judgement is not.")}
      <div class="quiz-box"><div class="host">${img(v.img, "Vesper Holly, your quiz host")}<p>“Answer honestly, darling. I’ll know. I won’t say how.”</p></div>
      <div class="card" id="quiz-play"></div></div></div>`;
    NPI.ui.quiz(el);
  }

  /* ---------------- INCIDENTS ---------------- */
  function incidents(el) {
    const depts = [...new Set(NPI.INCIDENTS.map(i => i.dept))];
    el.innerHTML = `<div class="sec wrap">${head("Health &amp; Safety", "Workplace Incident Reports", "A searchable database of everything that went wrong this season. Names have not been changed. Nobody here is innocent.")}
      <div class="inc-tools"><input type="search" id="inc-q" placeholder="Search reports…" aria-label="Search incident reports">
      <select id="inc-d" aria-label="Filter by department"><option value="">All departments</option>${depts.map(d => `<option>${esc(d)}</option>`).join("")}</select>
      <button class="btn ghost" id="inc-rand">Random incident</button></div>
      <div class="inc-list" id="inc-list"></div></div>`;
    const list = $("#inc-list", el);
    const stampCls = r => /Resolved|Contained|Tolerated/.test(r) ? "ok" : /Ongoing|Escalated|Recurring/.test(r) ? "open" : "mid";
    function draw() {
      const q = $("#inc-q", el).value.toLowerCase(), d = $("#inc-d", el).value;
      const rows = NPI.INCIDENTS.filter(i => (!d || i.dept === d) && (!q || JSON.stringify(i).toLowerCase().includes(q)));
      list.innerHTML = rows.map(i => `<article class="report" id="${i.no}"><header><span>${i.no}</span><span>${esc(i.dept)}</span><span>Severity: ${esc(i.sev)}</span></header>
        <h3>${esc(i.title)}</h3><p>${esc(i.d)}</p><h4 class="eyebrow" style="color:#7a1b2b">Employee statements</h4>
        ${i.st.map(s => `<p class="stmt"><b>${esc(s[0])}:</b> “${esc(s[1])}”</p>`).join("")}
        <p class="fix"><b>Resolution:</b> ${esc(i.fix)}</p><span class="stamp ${stampCls(i.res)}">${esc(i.res)}</span></article>`).join("") || `<p class="map-note">No incidents match. A first, historically.</p>`;
    }
    $("#inc-q", el).addEventListener("input", draw); $("#inc-d", el).addEventListener("change", draw);
    $("#inc-rand", el).addEventListener("click", () => { $("#inc-q", el).value = ""; $("#inc-d", el).value = ""; draw(); const r = pick(NPI.INCIDENTS); const t = $("#" + r.no, el); t.scrollIntoView({ behavior: "smooth", block: "center" }); t.animate([{ boxShadow: "0 0 0 4px #E8C987" }, { boxShadow: "0 0 0 0 transparent" }], { duration: 1600 }); });
    draw();
  }

  /* ---------------- SCENARIOS ---------------- */
  function scenarios(el) {
    el.innerHTML = `<div class="sec wrap">${head("Begin Your Shift", "Starting Scenarios", "Choose how you enter Christmas Town. No spoilers past this point — the rest happens in the story.")}
      <div class="scen">
        <article class="scen-card">${img("backgrounds/bg_01.webp", "Santa's Workshop")}
          <div class="in"><span class="tag">Main story · Canon</span><h3 style="font-size:1.7rem">The New Employee</h3>
          <p>December 1. You step out of the Northern Gateway with a suitcase, a contract and a growing suspicion that this is not a mall grotto. Orientation begins at Santa’s Workshop. Elara is already checking her watch.</p>
          ${storyBtn("Start Story")}</div></article>
        <article class="scen-card">${img("backgrounds/bg_04.webp", "Star Plaza")}
          <div class="in"><span class="tag">Non-canon · Introductions</span><h3 style="font-size:1.7rem">Character Preview</h3>
          <p>A relaxed, non-canon introduction under the Christmas Star. Meet the staff one by one, ask questions, and get a feel for everyone before your first real shift.</p>
          ${storyBtn("Start Preview")}</div></article>
      </div>
      <p class="map-note" style="margin-top:22px">Workplace comedy for everyone. Romance is optional and always mutual — everyone in town has a life of their own.</p></div>`;
  }

  /* ---------------- ROUTER ---------------- */
  const VIEWS = { home, staff, town, lore, magic, handbook, calendar, quiz, incidents, scenarios };
  const seen = new Set();
  function route() {
    const [view, sub] = (location.hash.slice(1) || "home").split("/");
    const v = VIEWS[view] ? view : "home";
    document.querySelectorAll(".view").forEach(s => (s.hidden = s.dataset.view !== v));
    const el = $("#view-" + v);
    if (!rendered[v]) { VIEWS[v](el); rendered[v] = true; }
    document.querySelectorAll("#nav a").forEach(a => { if (a.getAttribute("href") === "#" + v) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    $("#nav").classList.remove("open"); $("#navtoggle").setAttribute("aria-expanded", "false");
    document.title = (v === "home" ? "" : el.querySelector("h2")?.textContent + " — ") + "Santa's Part-Time Employee";
    if (sub) {
      if (v === "staff") profile(sub); else if (v === "town") showLocation(sub); else if (v === "lore") setTimeout(() => scrollLore(sub), 60); else if (v === "calendar") event(+sub);
    } else { closeModal(); window.scrollTo({ top: 0, behavior: "auto" }); $("#main").focus({ preventScroll: true }); }
    setTimeout(spawnFloaters, 60);
    if (!seen.has(v)) { seen.add(v); setTimeout(() => sayFor(v), 900); }
  }
  addEventListener("hashchange", route);

  /* Delegated clicks for character chips / location chips / staff cards / pins / calendar */
  document.addEventListener("click", e => {
    const c = e.target.closest("[data-char]"); if (c) { e.preventDefault(); profile(c.dataset.char); history.replaceState(null, "", "#staff/" + c.dataset.char); return; }
    const l = e.target.closest("[data-loc]"); if (l) { e.preventDefault(); showLocation(l.dataset.loc); history.replaceState(null, "", "#town/" + l.dataset.loc); return; }
    const d = e.target.closest("[data-day]"); if (d) { event(+d.dataset.day); return; }
    if (e.target.closest("[data-nostory]")) { toast("The story link isn’t live yet. The Chronicler is still sharpening his quill."); }
  });
  modal.addEventListener("close", () => { const [v, sub] = location.hash.slice(1).split("/"); if (sub) history.replaceState(null, "", "#" + v); });

  /* ---------------- PREFERENCES ---------------- */
  function applyPrefs() {
    const music = NPI.prefs.get("music"), snow = NPI.prefs.get("snow"), anim = NPI.prefs.get("anim");
    $("#pref-music").setAttribute("aria-pressed", music); $("#pref-snow").setAttribute("aria-pressed", snow); $("#pref-anim").setAttribute("aria-pressed", anim);
    snow ? NPI.fx.start() : NPI.fx.stop();
    document.body.classList.toggle("no-anim", !anim);
  }
  $("#pref-snow").addEventListener("click", () => { NPI.prefs.set("snow", !NPI.prefs.get("snow")); applyPrefs(); });
  $("#pref-anim").addEventListener("click", () => { NPI.prefs.set("anim", !NPI.prefs.get("anim")); applyPrefs(); spawnFloaters(); });
  $("#pref-music").addEventListener("click", () => {
    const on = !NPI.prefs.get("music"); NPI.prefs.set("music", on); applyPrefs();
    on ? NPI.audio.play() : NPI.audio.stop();
    if (on) say("Music on. Every carol is public domain, because Elara read the licensing rules. Twice.");
  });
  $("#navtoggle").addEventListener("click", () => { const n = $("#nav"), o = n.classList.toggle("open"); $("#navtoggle").setAttribute("aria-expanded", o); });

  /* ---------------- NARRATOR + EGGS ---------------- */
  $("#chron-btn").addEventListener("click", () => { const v = (location.hash.slice(1) || "home").split("/")[0]; Math.random() < 0.15 ? (say(pick(NPI.NARRATOR.hidden)), egg("narrator", "The Chronicler told you a secret.")) : sayFor(v); });
  $("#chron-close").addEventListener("click", () => ($("#chron-bubble").hidden = true));
  $("#brand-star").addEventListener("click", e => { e.preventDefault(); starClick(e); });
  $("#joke-btn").addEventListener("click", () => say(pick(NPI.NARRATOR.jokes)));
  $("#regs-btn").addEventListener("click", hiddenRegs);
  $("#egg-tracker").addEventListener("click", trackerModal);
  $("#foot-whisper").addEventListener("mouseenter", () => say("Oh, you found my footer. I live here. It’s small, but the rent is free.", 5000));
  // Konami code → hidden narrator message
  const K = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]; let kp = 0;
  addEventListener("keydown", e => { kp = e.key === K[kp] ? kp + 1 : (e.key === K[0] ? 1 : 0); if (kp === K.length) { kp = 0; NPI.fx.starburst(innerWidth / 2, innerHeight / 3); say("Cheat code accepted. You now have infinite overtime. That’s… not a reward. Sorry."); egg("konami", "Old-school cheat code accepted."); } });
  console.log("%c✦ North Pole Industries", "font:bold 18px serif;color:#E8C987", "\nThe Christmas Chronicler: ‘Reading the console? Elara would hire you on the spot. Run.’");

  /* ---------------- BOOT ---------------- */
  $("#loader-msg").textContent = pick(NPI.NARRATOR.loading);
  function boot() {
    applyPrefs(); route();
    setTimeout(() => $("#loader").classList.add("done"), 500);
    updateTracker(); spawnFloaters();
    if (!NPI.prefs.get("intro")) { $("#intro").hidden = false; setTimeout(() => $("#in-name").focus({ preventScroll: true }), 2000); }
  }
  function closeIntro(signed) {
    const name = $("#in-name").value.trim();
    if (name) NPI.prefs.set("name", name);
    NPI.prefs.set("intro", true);
    const intro = $("#intro"); intro.classList.add("leaving");
    const seal = $("#in-accept").getBoundingClientRect();
    if (signed) NPI.fx.starburst(seal.left + seal.width / 2, seal.top + seal.height / 2);
    setTimeout(() => { intro.hidden = true; intro.classList.remove("leaving"); }, 700);
    setTimeout(() => say(name ? `Welcome aboard, ${name}. I’m the narrator. I’ll be judging you quietly from the corner. Psst — glowing, floating things are easter eggs.` : "Welcome to North Pole Industries. I’m the narrator. Psst — glowing, floating things are easter eggs. Go on. Click one."), 900);
  }
  $("#in-accept").addEventListener("click", () => closeIntro(true));
  $("#in-skip").addEventListener("click", () => closeIntro(false));
  $("#in-name").addEventListener("keydown", e => { if (e.key === "Enter") closeIntro(true); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
