// Run: node tests/capture.mjs
import assert from 'assert';
for (const f of ['music', 'songs', 'capture']) await import(`../js/${f}.js`);
const C = globalThis.Capture, flat = id => { const o = []; Music.load(Songs.list.find(s => s.id === id).abc).bars.flat().forEach(n => n.hold ? o[o.length - 1][1] += n.beats : o.push([n.midi, n.beats])); return o; };
const num = n => { const o = [n & 127]; while (n >>= 7) o.unshift(n & 127 | 128); return o; }, str = s => [...s].map(c => c.charCodeAt(0));
const track = ev => { ev.sort((a, b) => a[0] - b[0]); let t = 0; const o = []; ev.forEach(([at, ...b]) => { o.push(...num(at - t), ...b); t = at; }); o.push(0, 255, 47, 0); return [...str('MTrk'), o.length >>> 24, o.length >> 16 & 255, o.length >> 8 & 255, o.length & 255, ...o]; };
const part = (notes, ch, name, len = 0.9, start = 0) => { let t = start; const e = [[0, 255, 3, name.length, ...str(name)]]; notes.forEach(([m, b]) => { if (m !== null) { e.push([Math.round(t * 480), 144 | ch, m, 90], [Math.round((t + b * len) * 480), 128 | ch, m, 0]); } t += b; }); return track(e); };
const file = (...t) => new Uint8Array([...str('MThd'), 0, 0, 0, 6, 0, 1, 0, t.length, 1, 224, ...t.flat()]).buffer;
for (const id of ['twinkle', 'jingle', 'ode', 'range', 'susanna']) {
  const tune = flat(id), waltz = id === 'range', beats = tune.reduce((a, n) => a + n[1], 0), bar = waltz ? 3 : 4, chords = []; for (let i = 0; i < beats / 2; i++) chords.push([45, 2]);
  const m = C.readMidi(file(track([[0, 255, 81, 3, 7, 161, 32], [0, 255, 88, 4, bar, 2, 24, 8]]), part(chords, 1, 'Bass'), part(tune, 3, 'Vocals', 0.9, bar * 4), part(chords.map(c => [36, 1]), 9, 'Drums')));
  assert.equal(m.bpm, 120); assert.equal(m.bar, bar); assert.equal(m.parts[0].name, 'Vocals'); assert.equal(m.parts.length, 2);
  const got = C.oneLine(m.parts[0].notes, bar); assert.deepEqual(got.map(n => n[0]).filter(x => x !== null), tune.map(n => n[0]).filter(x => x !== null), id);
  got.slice(0, -1).forEach((n, i) => assert.equal(n[1], tune[i][1], id + ' ' + i));
}
assert.throws(() => C.readMidi(new TextEncoder().encode('ID3 this is an mp3 file').buffer));
// singing: a low voice, 35 cents flat, wobbling, with scoops and gaps between notes
for (const [id, beat] of [['twinkle', 0.6], ['mary', 0.5], ['jingle', 0.55]]) {
  const tune = flat(id).filter(n => n[0] !== null), frames = []; let t = 0;
  tune.forEach(([m, b]) => { const end = t + b * beat; for (let x = t; x < end; x += 0.05) frames.push({ t: x, m: x > end - 0.12 ? null : m - 24 - 0.35 + 0.2 * Math.sin(x * 34) - (x - t < 0.04 ? 0.9 : 0) }); t = end; });
  const r = C.fromSinging(frames), want = tune.map(n => n[0] - 24), got = r.notes.map(n => n[0]);
  const shift = got[0] - want[0]; assert(Math.abs(shift) <= 1); assert.deepEqual(got.map(x => x - shift), want, id);
  const right = r.notes.filter((n, i) => n[1] / r.notes[0][1] === tune[i][1] / tune[0][1]).length / tune.length; console.log(id, 'sung: pitches right, lengths', Math.round(right * 100) + '%'); assert(right > 0.85);
}
// key choice: everything lands in reach, and an easy key is kept
const inA = flat('twinkle'); assert.deepEqual(C.easiest(inA), inA);
for (let s = -30; s <= 30; s++) C.easiest(inA.map(([m, b]) => [m + s, b])).forEach(([m]) => assert(m >= 55 && m <= 83 && Music.toTab(m).shift !== 'high'));
console.log('All good');
