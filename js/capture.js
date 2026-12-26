/* Turns a song someone brings (a MIDI file, or their own singing) into notes for the tabs. No page code in here. */
(function (root) {
  /* MIDI file -> { bpm, bar, parts: [{ name, notes: [{ t, d, midi }] }] }, times in beats, likeliest tune first */
  function readMidi(buffer) {
    const v = new DataView(buffer), text = (p, n) => { let s = ''; for (let i = 0; i < n; i++) s += String.fromCharCode(v.getUint8(p + i)); return s; };
    if (v.byteLength < 14 || text(0, 4) !== 'MThd') throw Error('not midi');
    const tracks = v.getUint16(10), div = v.getUint16(12);
    if (!div || div & 0x8000) throw Error('unsupported timing');
    let p = 8 + v.getUint32(4), bpm = null, bar = null; const parts = new Map();
    for (let k = 0; k < tracks && p + 8 <= v.byteLength; k++) {
      const len = v.getUint32(p + 4), isTrack = text(p, 4) === 'MTrk'; p += 8; const end = Math.min(v.byteLength, p + len);
      if (!isTrack) { p = end; k--; continue; }
      let t = 0, status = 0, name = ''; const on = {};
      const num = () => { let n = 0, b; do { b = v.getUint8(p++); n = n * 128 + (b & 127); } while (b & 128); return n; };
      const off = (ch, note) => { const q = on[ch + ':' + note]; if (q && q.length) { const n = q.shift(); n.d = t / div - n.t; } };
      try {
        while (p < end) {
          t += num(); let b = v.getUint8(p); if (b & 128) { p++; if (b < 0xF0) status = b; } else b = status;
          if (b === 0xFF) {
            const type = v.getUint8(p++), n = num();
            if (type === 3 && !name) name = text(p, n);
            else if (type === 0x51 && n === 3 && !bpm) bpm = 6e7 / (v.getUint8(p) << 16 | v.getUint8(p + 1) << 8 | v.getUint8(p + 2));
            else if (type === 0x58 && !bar) bar = v.getUint8(p) * 4 / Math.pow(2, v.getUint8(p + 1));
            p += n; if (type === 0x2F) break;
          } else if (b === 0xF0 || b === 0xF7) p += num();
          else {
            const kind = b & 0xF0, ch = b & 15, x = v.getUint8(p++), y = kind === 0xC0 || kind === 0xD0 ? 0 : v.getUint8(p++);
            if (kind === 0x90 && y) {
              const id = k + ':' + ch; if (!parts.has(id)) parts.set(id, { ch, track: k, notes: [] });
              const n = { t: t / div, d: 0, midi: x }; parts.get(id).notes.push(n); (on[ch + ':' + x] = on[ch + ':' + x] || []).push(n);
            } else if (kind === 0x80 || kind === 0x90) off(ch, x);
          }
        }
      } catch (e) { if (!(e instanceof RangeError)) throw e; } // a cut-off file still gives what it has
      parts.forEach(q => { if (q.track === k) q.name = name.replace(/[^\x20-\x7e]/g, '').trim(); });
      p = end;
    }
    const list = [...parts.values()].filter(q => q.ch !== 9 && q.notes.length > 7).map(q => {
      q.notes = q.notes.filter(n => n.d > 0).sort((a, b) => a.t - b.t || b.midi - a.midi);
      const c = q.notes.length, avg = q.notes.reduce((a, n) => a + n.midi, 0) / c, stacked = q.notes.filter((n, i) => i && n.t - q.notes[i - 1].t < 0.06).length / c;
      let score = 0;
      if (/melod|vocal|voice|vox|lead|sing|lyric/i.test(q.name)) score += 6;
      if (/bass|drum|perc|pad|string|chord|rhythm|harmon|back/i.test(q.name)) score -= 4;
      score -= stacked * 5; score -= avg < 54 ? 5 : avg > 84 ? 2 : Math.abs(avg - 67) / 12; score += Math.min(c, 150) / 100; if (q.ch === 3) score += 0.5;
      return { name: q.name, notes: q.notes, score };
    }).filter(q => q.notes.length > 7).sort((a, b) => b.score - a.score).slice(0, 8);
    return { bpm: Math.round(Math.min(240, Math.max(40, bpm || 120))), bar: bar >= 1 && bar <= 8 ? bar : 4, parts: list };
  }

  /* One note at a time, tidy lengths, long silences cut short -> [[midi or null, beats]] */
  function oneLine(notes, bar) {
    const G = 0.25, line = [];
    notes.forEach(n => { const s = Math.round(n.t / G) * G, l = line[line.length - 1]; if (l && l.s === s) { if (n.midi > l.midi) { l.midi = n.midi; l.e = n.t + n.d; } } else line.push({ s, midi: n.midi, e: n.t + n.d }); });
    if (!line.length) return [];
    const out = []; let at = Math.floor(line[0].s / bar) * bar;
    line.forEach((n, i) => {
      if (n.s > at) out.push([null, n.s - at]);
      const next = line[i + 1] ? line[i + 1].s : Infinity;
      let e = Math.max(n.s + G, Math.round(n.e / G) * G); if (e > next || next - e <= 0.5) e = next;
      out.push([n.midi, e - n.s]); at = e;
    });
    return out.map(([m, b]) => m === null && b >= bar * 2 ? [m, b % bar] : [m, b]).filter(x => x[1] > 0);
  }

  /* What the microphone heard -> notes. frames: [{ t: seconds, m: pitch or null }] */
  function fromSinging(frames) {
    const runs = []; let r = null, quiet = 0, pend = [];
    const mid = a => [...a].sort((x, y) => x - y)[a.length >> 1];
    frames.forEach(f => {
      if (f.m === null) { pend = []; if (++quiet >= 2) r = null; return; }
      quiet = 0;
      if (r && Math.abs(f.m - mid(r.p.slice(-7))) < 0.7) { r.p.push(f.m); r.end = f.t; pend = []; return; }
      if (pend.length && Math.abs(f.m - pend[pend.length - 1].m) > 0.8) pend = [];
      pend.push(f);
      if (pend.length >= 3) { r = { t: pend[0].t, end: f.t, p: pend.map(x => x.m) }; runs.push(r); pend = []; }
    });
    if (!runs.length) return { bpm: 100, bar: 4, notes: [] };
    // people rarely sing exactly on pitch, so find how far off the whole tune sits and take that out
    const a = runs.map(x => mid(x.p)); let sx = 0, sy = 0; a.forEach(m => { sx += Math.cos(2 * Math.PI * m); sy += Math.sin(2 * Math.PI * m); });
    const drift = Math.atan2(sy, sx) / (2 * Math.PI), gaps = runs.map((x, i) => runs[i + 1] ? runs[i + 1].t - x.t : x.end - x.t + 0.05);
    const beat = Math.min(1.2, Math.max(0.25, mid(gaps.length > 2 ? gaps.slice(0, -1) : gaps))), sizes = [0.5, 1, 1.5, 2, 3, 4];
    const notes = runs.map((x, i) => [Math.round(a[i] - drift), sizes.reduce((p, q) => Math.abs(Math.log(q * beat / gaps[i])) < Math.abs(Math.log(p * beat / gaps[i])) ? q : p)]);
    return { bpm: Math.round(60 / beat), bar: 4, notes };
  }

  /* Moves the song to where it is easiest to finger, staying in the original key when that is about as easy */
  function easiest(notes) {
    const all = notes.filter(n => n[0] !== null).map(n => n[0]); if (!all.length) return notes;
    const lo = Math.min(...all), hi = Math.max(...all); let best = null;
    for (let s = -48; s <= 48; s++) {
      if (lo + s < 55 || hi + s > 83) continue;
      let c = s % 12 ? 0.3 : 0;
      all.forEach(m => { const t = root.Music.toTab(m + s); c += ((t.shift === 'high' ? 2 : t.shift === 'low' ? (t.finger === 1 ? 2 : 0.6) : 0) + (t.finger === 4 ? 0.5 : 0) + (t.string === 'G' ? 0.3 : 0)) / all.length; });
      if (!best || c < best.c) best = { s, c };
    }
    // too wide for one hand position: centre it, and Music.fit brings the stray notes back in
    const s = best ? best.s : Math.round((69 - all.reduce((a, b) => a + b, 0) / all.length) / 12) * 12;
    return notes.map(([m, b]) => [m === null ? null : m + s, b]);
  }
  root.Capture = { readMidi, oneLine, fromSinging, easiest };
})(typeof globalThis !== 'undefined' ? globalThis : window);
