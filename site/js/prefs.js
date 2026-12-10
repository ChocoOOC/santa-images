/* Persistent preferences (localStorage, wrapped in try/catch) */
(function () {
  const KEY = "npi-prefs-v1";
  const reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const defaults = { music: false, snow: !reduced, anim: !reduced, age: false, cookies: 0, eggs: [] };
  let state = Object.assign({}, defaults);
  try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  NPI.prefs = {
    reduced,
    get: k => state[k],
    set: (k, v) => { state[k] = v; save(); document.dispatchEvent(new CustomEvent("npi:pref", { detail: { k, v } })); },
    egg: id => { if (!state.eggs.includes(id)) { state.eggs.push(id); save(); } return state.eggs.length; }
  };
})();
