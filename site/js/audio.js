/* Optional ambient Christmas music, generated live with the Web Audio API.
   Public-domain carols (Deck the Halls, O Tannenbaum, Silent Night, Jingle Bells chorus)
   played as a soft music box over a warm pad. Nothing is downloaded. */
(function () {
  let ac = null, master = null, verb = null, timer = 0, playing = false, songIdx = 0, noteIdx = 0, nextT = 0;
  const N = n => 440 * Math.pow(2, (n - 69) / 12);
  // [midi, beats] — 0 = rest
  const SONGS = [
    { bpm: 92, notes: [[74,1.5],[72,.5],[71,1],[69,1],[67,1],[69,1],[71,1],[67,1],[69,.5],[71,.5],[72,.5],[69,.5],[71,1.5],[69,.5],[67,1],[66,1],[67,2],
      [74,1.5],[72,.5],[71,1],[69,1],[67,1],[69,1],[71,1],[67,1],[69,.5],[71,.5],[72,.5],[69,.5],[71,1.5],[69,.5],[67,1],[66,1],[67,2],[0,2]] },
    { bpm: 76, notes: [[62,1],[67,.75],[67,.25],[67,1.5],[69,.5],[71,.75],[71,.25],[71,1.5],[71,.5],[69,.5],[71,.5],[72,1],[66,1],[69,1],[67,2],[0,1],
      [74,.5],[74,.5],[71,.5],[76,1.5],[74,.5],[74,.5],[72,.5],[72,1.5],[72,.5],[72,.5],[69,.5],[74,1.5],[72,.5],[72,.5],[71,.5],[71,2],[0,2]] },
    { bpm: 66, notes: [[67,1.5],[69,.5],[67,1],[64,3],[67,1.5],[69,.5],[67,1],[64,3],[74,2],[74,1],[71,3],[72,2],[72,1],[67,3],
      [69,2],[69,1],[72,1.5],[71,.5],[69,1],[67,1.5],[69,.5],[67,1],[64,3],[0,3]] },
    { bpm: 112, notes: [[64,1],[64,1],[64,2],[64,1],[64,1],[64,2],[64,1],[67,1],[60,1.5],[62,.5],[64,4],[65,1],[65,1],[65,1.5],[65,.5],[65,1],[64,1],[64,1],[64,.5],[64,.5],
      [64,1],[62,1],[62,1],[64,1],[62,2],[67,2],[0,2]] }
  ];
  function init() {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain(); master.gain.value = 0.0001; master.connect(ac.destination);
    // simple feedback-delay "reverb"
    verb = ac.createDelay(1); verb.delayTime.value = 0.23;
    const fb = ac.createGain(); fb.gain.value = 0.38; const lp = ac.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 2600;
    verb.connect(lp); lp.connect(fb); fb.connect(verb); lp.connect(master);
  }
  function bell(f, t, d, vol) {
    const o = ac.createOscillator(), o2 = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = f; o2.type = "sine"; o2.frequency.value = f * 3.01;
    const g2 = ac.createGain(); g2.gain.value = 0.18;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master); g.connect(verb);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.6, d * 2.2));
    o.start(t); o2.start(t); o.stop(t + d * 2.4 + 0.1); o2.stop(t + d * 2.4 + 0.1);
  }
  function pad(f, t, d) {
    const o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
    o.type = "triangle"; o.frequency.value = f; lp.type = "lowpass"; lp.frequency.value = 700;
    o.connect(lp); lp.connect(g); g.connect(master);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.035, t + d * 0.4); g.gain.linearRampToValueAtTime(0.0001, t + d);
    o.start(t); o.stop(t + d + 0.05);
  }
  function schedule() {
    while (nextT < ac.currentTime + 0.4) {
      const song = SONGS[songIdx], beat = 60 / song.bpm;
      if (noteIdx >= song.notes.length) { songIdx = (songIdx + 1) % SONGS.length; noteIdx = 0; nextT += beat * 2; continue; }
      const [m, b] = song.notes[noteIdx++], d = b * beat;
      if (m) { bell(N(m + 12), nextT, d, 0.16); if (noteIdx % 4 === 1) pad(N(m - 12), nextT, beat * 4); }
      nextT += d;
    }
  }
  function play() {
    if (!ac) init();
    ac.resume(); playing = true; nextT = ac.currentTime + 0.1;
    master.gain.cancelScheduledValues(ac.currentTime); master.gain.setTargetAtTime(0.55, ac.currentTime, 0.6);
    clearInterval(timer); timer = setInterval(schedule, 120); schedule();
  }
  function stop() {
    if (!ac) return; playing = false;
    master.gain.setTargetAtTime(0.0001, ac.currentTime, 0.3);
    setTimeout(() => { if (!playing) clearInterval(timer); }, 900);
  }
  NPI.audio = { play, stop, get playing() { return playing; } };
})();
