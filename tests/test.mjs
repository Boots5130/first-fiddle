// Run: node tests/test.mjs
import assert from 'assert';
await import('../js/music.js'); await import('../js/songs.js');
const M = globalThis.Music, near = (a, b) => Math.abs(a - b) < 1e-6;
const tabs = abc => M.load(abc).bars.map(b => b.map(n => n.tab ? n.tab.string + n.tab.finger + (n.tab.shift[0] || '') : 'z').join(' ')).join(' | ');
const lets = abc => M.parseABC(abc).bars.map(b => b.map(n => n.midi - 60).join(',')).join('|');
assert.equal(tabs('K:A\nA A e e | f f e2'), 'A0 A0 E0 E0 | E1 E1 E0');
assert.equal(tabs('K:G\nG,A,B,C DEFG ABcd efga b'), 'G0 G1 G2 G3 D0 D1 D2 D3 A0 A1 A2l A3 E0 E1 E2l E3 E4');
assert.equal(lets('K:C\n|:C|1 D:|2 E||F|'), '0|2|0|4|5');
assert.equal(lets('K:C\n|:C|D:|\n|:E|F:|'), '0|2|0|2|4|5|4|5');
assert.equal(lets('K:C\nC|D:|E|[1 F:|[2 G|]'), '0|2|0|2|4|5|4|7');
assert.equal(lets('K:C\n^F F|F'), '6,6|5');
assert.equal(lets('K:Edor\nF C'), '6,1');
let d = M.parseABC('L:1/8\nK:C\n(3CDE F>G A/B/ C-|C').bars[0].map(n => n.beats);
[1/3, 1/3, 1/3, .75, .25, .25, .25, .5].forEach((x, i) => assert(near(d[i], x), 'length ' + i));
for (const s of Songs.list) {
  const t = M.load(s.abc), full = t.meter[0] / t.meter[1] * 4, sums = t.bars.map(b => b.reduce((a, n) => a + n.beats, 0));
  const pick = sums[0] < full;
  sums.forEach((x, i) => { if (i === 0 && pick) return; const last = i === sums.length - 1; if (!near(x, full) && !(last && (near(x, full - (pick ? sums[0] : 0))))) throw Error(`${s.id} bar ${i + 1} has ${x} beats`); });
  const notes = t.bars.flat().filter(n => n.midi !== null && !n.hold);
  assert.equal(t.moved, 0, s.id); assert(notes.every(n => n.tab), s.id);
  const w = s.abc.split('w: ')[1].trim(); if (w) assert.equal(w.split(/\s+/).length, notes.length, s.id + ' words/notes');
  const odd = notes.filter(n => n.tab.shift === 'high').length; console.log(s.id.padEnd(10), notes.length, 'notes', new Set(notes.map(n => n.midi)).size, 'different', odd ? odd + ' high' : '');
}
console.log('All good');
