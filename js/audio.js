/* Sound out (a soft fiddle-like voice) and sound in (working out which note the microphone hears). */
const Sound = (() => {
  let ctx = null, out = null, live = [];
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const session = t => { try { if (navigator.audioSession) navigator.audioSession.type = t; } catch (e) {} };
  function on() {
    if (!ctx) {
      session('playback');
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      out = ctx.createDynamicsCompressor();
      // a wooden box: a few gentle peaks, with the harsh top taken off
      const body = [[290, 4], [460, 4], [1100, 2], [2600, 4]].map(([f, g]) => { const b = ctx.createBiquadFilter(); b.type = 'peaking'; b.frequency.value = f; b.Q.value = 1.6; b.gain.value = g; return b; });
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200;
      const g = ctx.createGain(); g.gain.value = 0.5;
      [out.input = ctx.createGain(), ...body, lp, g, out, ctx.destination].reduce((a, b) => (a.connect(b), b));
    }
    if (ctx.state !== 'running') ctx.resume();
    return ctx;
  }
  function note(midi, secs, at) {
    on();
    const t = Math.max(ctx.currentTime, at || 0), end = t + Math.max(0.09, secs * 0.95), g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.3, t + 0.045); g.gain.setValueAtTime(0.3, Math.max(t + 0.05, end - 0.05)); g.gain.linearRampToValueAtTime(0, end);
    g.connect(out.input);
    const vib = ctx.createOscillator(), depth = ctx.createGain();
    vib.frequency.value = 5.4; depth.gain.setValueAtTime(0, t); depth.gain.linearRampToValueAtTime(secs > 0.5 ? 9 : 0, t + 0.5); vib.connect(depth);
    const os = [-3, 3].map(d => { const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz(midi); o.detune.value = d; depth.connect(o.detune); o.connect(g); o.start(t); o.stop(end + 0.02); return o; });
    vib.start(t); vib.stop(end + 0.02);
    const v = { g, os: [...os, vib] }; live.push(v); os[0].onended = () => { live = live.filter(x => x !== v); };
  }
  function tick(at, high) {
    on(); const o = ctx.createOscillator(), g = ctx.createGain(), t = at || ctx.currentTime;
    o.frequency.value = high ? 1300 : 900; g.gain.setValueAtTime(0.25, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.08); o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.1);
  }
  function hush() { if (!ctx) return; const t = ctx.currentTime; live.forEach(v => { v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, 0.015); v.os.forEach(o => { try { o.stop(t + 0.08); } catch (e) {} }); }); live = []; }

  // Pitch by autocorrelation (the McLeod method). Returns hz, or 0 when it is quiet or unclear.
  function pitch(buf, rate, low = 175) {
    let rms = 0; for (const x of buf) rms += x * x; rms = Math.sqrt(rms / buf.length);
    if (rms < 0.008) return 0;
    const maxLag = Math.floor(rate / low), minLag = Math.floor(rate / 1250), N = buf.length - maxLag, d = new Float32Array(maxLag + 1);
    for (let l = 1; l <= maxLag; l++) { let a = 0, m = 0; for (let i = 0; i < N; i++) { const x = buf[i], y = buf[i + l]; a += x * y; m += x * x + y * y; } d[l] = m ? 2 * a / m : 0; }
    const peaks = []; let l = 1; while (l < maxLag && d[l] > 0) l++;
    let best = 0;
    for (; l < maxLag; l++) if (l >= minLag && d[l] > 0 && d[l] > d[l - 1] && d[l] >= d[l + 1]) { peaks.push(l); best = Math.max(best, d[l]); }
    if (best < 0.8) return 0;
    const p = peaks.find(q => d[q] >= best * 0.93), a = d[p - 1], b = d[p], c = d[p + 1], shift = (a - c) / (2 * (a - 2 * b + c) || 1);
    return rate / (p + shift);
  }
  let mic = null;
  async function listen(cb, low) {
    unlisten(); hush(); session('play-and-record'); on();
    if (!navigator.mediaDevices) throw Error('no microphone');
    const me = mic = { cb };
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }); } catch (e) { if (mic === me) mic = null; session('playback'); throw e; }
    if (mic !== me) { stream.getTracks().forEach(t => t.stop()); return; }
    me.stream = stream; me.src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser(); an.fftSize = 2048; me.src.connect(an);
    const buf = new Float32Array(2048);
    me.timer = setInterval(() => { an.getFloatTimeDomainData(buf); const f = pitch(buf, ctx.sampleRate, low); cb(f ? 69 + 12 * Math.log2(f / 440) : null); }, 50);
  }
  function unlisten() { if (!mic) return; clearInterval(mic.timer); if (mic.src) mic.src.disconnect(); if (mic.stream) mic.stream.getTracks().forEach(t => t.stop()); mic = null; session('playback'); }
  return { on, note, tick, hush, listen, unlisten, pitch, now: () => ctx ? ctx.currentTime : 0 };
})();
