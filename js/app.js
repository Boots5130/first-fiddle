const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('fiddle-' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('fiddle-' + k, JSON.stringify(v)); return true; } catch (e) { return false; } } };
const app = $('#app'), API = 'https://thesession.org/tunes/';
const say = t => { $('#say').textContent = t; clearTimeout(say.t); say.t = setTimeout(() => $('#say').textContent = '', 3500); };
// the library now and then drops a request, so try a few times before giving up
async function ask(url) { for (let i = 0; ; i++) { try { const r = await fetch(url); if (!r.ok) throw Error(r.status); return await r.json(); } catch (e) { if (i >= 2 || !navigator.onLine) throw e; await new Promise(f => setTimeout(f, 500 * (i + 1))); } } }
let leave = () => {}; // tidies up the screen being left

/* ---------- Songs ---------- */
let lastSearch = '';
function songsPage() {
  app.innerHTML = `<div class="page"><h1>Pick a song</h1>
    <label class="search">${Art.icon('search')}<input id="q" type="search" placeholder="Find any song" aria-label="Find any song" autocomplete="off" value="${esc(lastSearch)}"></label>
    <a class="bring" href="#add">${Art.icon('plus', 30)}<span><b>Add any song</b>Pop, country, your favourite</span></a>
    <div id="results"></div></div>`;
  const q = $('#q'), box = $('#results'); let timer, ticket = 0;
  const done = store.get('done', {}), mine = store.get('mine', []);
  const card = s => `<a class="card" href="#play/${s.id}"><span class="pic ${s.color}">${Art.pic(s.art)}${done[s.id] ? '<span class="won" role="img" aria-label="You finished this one">★</span>' : ''}</span><b>${esc(s.title)}</b></a>`;
  const row = t => `<a class="row" href="#play/${esc(t.id)}"><span class="blob">${Art.pic('note')}</span><b>${esc(t.title)}</b><span>${done[t.id] ? '★ ' : ''}${esc(t.type || '')}</span></a>`;
  const mineCards = list => list.map(m => card({ ...m, color: 'G', art: 'note' })).join('');
  const grid = (h, list) => list ? `<h2>${h}</h2><div class="cards">${list}</div>` : '';
  const home = () => {
    const by = n => Songs.list.filter(s => s.level === n).map(card).join('');
    box.innerHTML = grid('My songs', mineCards(mine)) + grid('Start here', by(1)) + grid('Country and folk', by(5)) + grid('Next', by(2)) + grid('A bit harder', by(3)) + grid('Real fiddle tunes', by(4)) + `<h2>Try finding</h2><div class="chips left">${Songs.TRY.map(t => `<button class="chip">${t}</button>`).join('')}</div>`;
    $$('.chips .chip', box).forEach(b => b.onclick = () => { q.value = b.textContent; scrollTo(0, 0); search(); });
  };
  async function online(text, page, me) {
    const slot = $('#online');
    const fail = $('.fail', slot); if (fail) fail.remove();
    try {
      const j = await ask(`${API}search?format=json&perpage=20&page=${page}&q=${encodeURIComponent(text)}`); if (me !== ticket) return;
      const more = $('#more'); if (more) more.remove();
      const list = (j.tunes || []).map(t => row({ id: 's' + (+t.id), title: t.name, type: t.type })).join('');
      if (page === 1) slot.innerHTML = list ? `<h2>From the big tune library</h2><div class="rows">${list}</div>` : `<p class="note">${box.querySelector('.card, .row') ? 'That is all we found.' : 'Pop and country hits are not in the free library. You can add yours with the green button.'}</p>`;
      else $('.rows', slot).insertAdjacentHTML('beforeend', list);
      if (page < j.pages) { slot.insertAdjacentHTML('beforeend', '<button id="more" class="btn light">Show more</button>'); $('#more').onclick = () => online(text, page + 1, me); }
    } catch (e) { if (me !== ticket) return; if (page === 1) slot.innerHTML = ''; slot.insertAdjacentHTML('beforeend', '<p class="note fail">The big tune library did not answer. Check your internet, then search again.</p>'); }
  }
  const search = () => {
    const text = lastSearch = q.value.trim(), me = ++ticket; clearTimeout(timer);
    $('.bring').href = '#add' + (text ? '/' + encodeURIComponent(text) : ''); $('.bring b').textContent = text ? `Add “${text}”` : 'Add any song';
    if (!text) return home();
    const hit = s => text.toLowerCase().split(/\s+/).every(w => s.title.toLowerCase().includes(w));
    const list = mineCards(mine.filter(hit)) + Songs.list.filter(hit).map(card).join('');
    box.innerHTML = (list ? `<div class="cards">${list}</div>` : '') + `<div id="online">${text.length > 1 ? '<p class="note">Looking…</p>' : ''}</div>`;
    if (text.length > 1) timer = setTimeout(() => online(text, 1, me), 350);
  };
  q.oninput = search; search();
  leave = () => { ticket++; clearTimeout(timer); };
}

/* ---------- Finding a tune by its id ---------- */
async function getTune(id) {
  const built = Songs.list.find(s => s.id === id);
  if (built) return { title: built.title, bpm: built.bpm, tune: Music.load(built.abc) };
  if (id[0] === 'm') {
    const m = store.get('mine', []).find(x => x.id === id);
    return m && { title: m.title, bpm: m.bpm || 120, tune: m.abc ? Music.load(m.abc) : fromNotes(m.notes, m.bar, !!m.bar) };
  }
  if (!/^s\d+$/.test(id)) return null;
  const seen = store.get('seen', {}); let t = seen[id];
  if (!t) {
    const j = await ask(API + id.slice(1) + '?format=json'); if (!j.settings || !j.settings.length) return null;
    // the first version is used unless a later one sits better under the hand
    const v = j.settings.slice(0, 8).find(s => { const x = Music.fromSession(s, j.type); return x && !x.moved && !x.folded; }) || j.settings[0];
    t = { name: j.name, type: j.type, key: v.key, abc: v.abc }; seen[id] = t;
    if (!store.set('seen', seen)) store.set('seen', { [id]: t });
  }
  const bpm = { reel: 170, hornpipe: 150, barndance: 150, jig: 165, slide: 165, 'slip jig': 160, waltz: 125, mazurka: 125, polka: 120 }[t.type] || 130;
  return { title: t.name, bpm, tune: Music.fromSession(t, t.type), credit: 'https://thesession.org/tunes/' + id.slice(1) };
}
function fromNotes(notes, bar = 4, split) { // [[midi or null, beats]]; split carries a note over the bar line instead of overfilling the bar
  const bars = [[]]; let n = 0;
  notes.forEach(([midi, beats]) => {
    let hold = false;
    while (beats > 0.001) {
      if (n >= bar - 0.001) { bars.push([]); n = 0; }
      const b = split ? Math.min(beats, bar - n) : beats;
      bars[bars.length - 1].push(hold && midi !== null ? { midi, beats: b, hold } : { midi, beats: b }); n += b; beats -= b; hold = true;
    }
  });
  return Music.fit({ meter: [4, 4], bars });
}

/* ---------- Drawing tabs ---------- */
const arrow = t => t.shift === 'low' ? '<i>L</i>' : t.shift === 'high' ? '<i>H</i>' : '';
function drawTabs(box, tune) {
  const notes = tune.bars.flat(), sung = notes.some(n => n.word);
  const W = Math.max(200, box.clientWidth - 30), sizes = notes.map(n => n.beats).sort((a, b) => a - b);
  const small = Math.max(sizes[Math.floor(sizes.length * 0.08)] || 1, 0.25), cap = Math.max(W / ((sung ? 36 : 27) / small), 1);
  const parts = [];
  tune.bars.forEach(b => { let p = [], n = 0; b.forEach(x => { if (p.length && n + x.beats > cap + 0.01) { parts.push({ notes: p, beats: n }); p = []; n = 0; } p.push(x); n += x.beats; }); if (p.length) parts.push({ notes: p, beats: n, end: true }); });
  const rows = []; let r = null;
  parts.forEach(p => { if (!r || r.beats + p.beats > cap + 0.01) rows.push(r = { parts: [], beats: 0 }); r.parts.push(p); r.beats += p.beats; });
  const wide = Math.max(...rows.map(x => x.beats)); let i = 0;
  box.innerHTML = rows.map((row, ri) => {
    let x = 0; const at = b => (b / wide * 100).toFixed(3) + '%'; let o = '';
    row.parts.forEach(p => {
      p.notes.forEach(n => {
        const k = i++, pos = `left:${at(x)};width:calc(${at(n.beats)} - 3px)`; x += n.beats;
        if (n.midi === null) { o += `<span class="rest" data-i="${k}" style="${pos}"></span>`; return; }
        const t = n.tab, name = t.finger ? `Finger ${t.finger}${t.shift ? ' ' + t.shift : ''}, ${t.string} string` : `No fingers, ${t.string} string`;
        o += `<button class="n ${t.string}${n.hold ? ' hold' : ''}" data-i="${k}" data-r="${ri}" style="${pos};--r:${t.row}" aria-label="${name}">${n.hold ? '' : t.finger + arrow(t)}</button>`;
        if (n.word) o += `<span class="w" data-w="${k}" style="${pos}">${esc(n.word)}</span>`;
      });
      if (p.end) o += `<span class="bar" style="left:calc(${at(x)} - 2.5px)"></span>`;
    });
    return `<div class="line${sung ? ' sung' : ''}" data-row="${ri}"><div class="names" aria-hidden="true"><b>E</b><b>A</b><b>D</b><b>G</b></div><div class="lanes"><u class="E"></u><u class="A"></u><u class="D"></u><u class="G"></u>${o}</div></div>`;
  }).join('');
  return notes;
}
function nowHTML(n) {
  if (!n || !n.tab) return { neck: Art.neck(null), text: '<strong>Rest</strong><p>Shhh. No sound here.</p>' };
  const t = n.tab, hint = t.shift === 'low' ? (t.finger === 1 ? 'Slide it back toward the pegs' : 'Squeeze it next to finger 1') : t.shift === 'high' ? (t.finger === 4 ? 'Stretch it up a bit' : 'Slide it up a bit') : n.count >= 2 ? `Long bow. Count ${Array.from({ length: Math.min(6, Math.floor(n.count)) }, (_, i) => i + 1).join(' ')}` : '';
  return { neck: Art.neck(t, t.finger ? `Finger ${t.finger} on the ${t.string} string` : `The ${t.string} string with no fingers`), text: `<strong>${t.finger ? `Finger ${t.finger} ${t.shift}` : 'No fingers'}</strong><p>on the</p><span class="tag ${t.string}">${t.string} string</span>${n.word ? `<p class="sing">Sing “${esc(n.word)}”</p>` : ''}<p class="hint">${hint}</p>` };
}

/* ---------- Playing a song ---------- */
const SPEED = { Slow: 0.5, Medium: 0.75, Fast: 1 };
async function playPage(id) {
  let gone = false; leave = () => { gone = true; };
  app.innerHTML = '<div class="page"><p class="note">Getting your song…</p></div>';
  let s, bad = '';
  try { s = await getTune(id); } catch (e) { bad = 'The big tune library did not answer. Check your internet, then try again.'; }
  if (gone) return;
  if (!s || !s.tune) { app.innerHTML = `<div class="page"><h1>Oops</h1><p class="note">${bad || 'We could not open that song.'}</p>${bad ? '<button class="btn" id="again">Try again</button>' : ''}<a class="btn light" href="#songs">Back to songs</a></div>`; if (bad) $('#again').onclick = () => playPage(id); return; }

  let speed = store.get('speed', 'Slow'); if (!SPEED[speed]) speed = 'Slow';
  app.innerHTML = `<div class="play">
    <header><a class="round" href="#songs" aria-label="Back to songs">${Art.icon('back')}</a><h1>${esc(s.title)}</h1><button class="chip" id="loop" aria-pressed="false">${Art.icon('loop', 20)}Repeat line</button></header>
    <section class="now" aria-label="What to do now"><div id="neck"></div><div id="what"></div></section>
    <section class="tabs" id="tabs" aria-label="Tabs"><div id="lines"></div>${s.credit ? `<p class="credit">Tune from <a href="${s.credit}" target="_blank" rel="noopener">TheSession.org</a></p>` : ''}</section>
    <footer><div class="keys"><button class="round big" id="prev" aria-label="Back one note">${Art.icon('prev', 32)}</button><button id="go"></button><button class="round big" id="next" aria-label="Next note">${Art.icon('next', 32)}</button></div>
    <div class="chips">${Object.keys(SPEED).map(k => `<button class="chip" data-speed="${k}" aria-pressed="${k === speed}">${k}</button>`).join('')}<button class="chip" id="ear" aria-pressed="false">${Art.icon('mic', 20)}Hear me</button></div></footer></div>`;
  let notes = drawTabs($('#lines'), s.tune), at = 0, playing = false, timer, clock = 0, loop = false, ear = false, lock = null, W = $('#lines').clientWidth;
  notes.forEach((n, i) => { n.count = n.beats; for (let j = i + 1; notes[j] && notes[j].hold; j++) n.count += notes[j].beats; });
  const first = notes.findIndex(n => n.midi !== null), head = i => { while (i > 0 && notes[i].hold) i--; return i; };
  const rowOf = i => { const e = $(`[data-i="${i}"]`); return e ? e.closest('.line').dataset.row : null; };
  const beat = () => 60 / (s.bpm * SPEED[speed]);

  function show(i) {
    at = i; $$('.on', app).forEach(e => e.classList.remove('on'));
    $$(`[data-i="${i}"],[data-w="${i}"]`).forEach(e => e.classList.add('on'));
    const n = nowHTML(notes[head(i)]); $('#neck').innerHTML = n.neck; $('#what').innerHTML = n.text;
    const line = $(`[data-i="${i}"]`)?.closest('.line'), box = $('#tabs');
    if (line) { const y = line.offsetTop - 14; if (Math.abs(box.scrollTop - y) > 4) box.scrollTo({ top: y, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  }
  const goLabel = () => { $('#go').innerHTML = playing ? Art.icon('stop') + 'Stop' : Art.icon('play') + 'Play'; };
  const awake = async yes => { try { if (yes) { const l = await navigator.wakeLock.request('screen'); if (gone || !(playing || ear)) l.release(); else lock = l; } else if (lock) { lock.release(); lock = null; } } catch (e) {} };
  function stop() { playing = false; clearTimeout(timer); Sound.hush(); goLabel(); if (!ear) awake(false); }
  function after(fn) { timer = setTimeout(fn, Math.max(0, (clock - Sound.now()) * 1000)); }
  function step(i) {
    if (!playing) return;
    if (loop && i > 0 && rowOf(i) !== loop.row) i = loop.from;
    if (i >= notes.length) { stop(); return finish(); }
    show(i); const n = notes[i];
    if (n.midi !== null && !n.hold) Sound.note(n.midi, n.count * beat(), clock);
    clock += n.beats * beat(); after(() => step(i + 1));
  }
  function setLoop() { const row = rowOf(at); loop = { row, from: notes.findIndex((_, i) => rowOf(i) === row) }; }
  function play() {
    if (ear) hear(false);
    Sound.on(); Sound.hush(); playing = true; goLabel(); awake(true);
    if (loop) setLoop();
    const from = head(at); show(from); clock = Sound.now() + 0.1; let c = 3;
    const count = () => { if (!playing) return; if (!c) return step(from); $('#what').innerHTML = `<strong class="count">${c}</strong><p>Get ready</p>`; Sound.tick(clock, c === 3); c--; clock += beat(); after(count); };
    count();
  }
  function finish() {
    const d = store.get('done', {}); d[id] = 1; store.set('done', d); show(first);
    $('#neck').innerHTML = `<div class="prize">${Art.pic('star')}</div>`; $('#what').innerHTML = '<strong>You did it!</strong><p>Play it again?</p>';
  }
  function move(d) { stop(); let i = head(at) + d; while (notes[i] && (notes[i].midi === null || notes[i].hold)) i += d; if (!notes[i]) return; show(i); if (loop) setLoop(); if (!ear) Sound.note(notes[i].midi, Math.min(1.2, notes[i].count * beat())); }

  // "Hear me": waits until the microphone hears the right note, then moves on
  async function hear(yes) {
    ear = yes; $('#ear').setAttribute('aria-pressed', yes);
    if (!yes) { Sound.unlisten(); awake(false); if (!gone) show(at); return; }
    stop(); if (notes[at].midi === null) show(first);
    let good = 0, wait = 0, rested = true;
    const tell = t => { const h = $('.hint'); if (h && h.textContent !== t) h.textContent = t; };
    try {
      await Sound.listen(m => {
        if (!ear || gone) return;
        const want = notes[head(at)].midi;
        if (m === null) { good = 0; rested = true; return; }
        if (!rested && Date.now() < wait) return;
        const off = m - want, near = off - 12 * Math.round(off / 12);
        if (Math.abs(near) < 0.45) {
          if (++good < 3) return; good = 0;
          let i = head(at) + 1; while (notes[i] && (notes[i].midi === null || notes[i].hold)) i++;
          if (loop && notes[i] && rowOf(i) !== loop.row) { i = loop.from; while (notes[i].midi === null || notes[i].hold) i++; }
          if (!notes[i]) { hear(false); return finish(); }
          rested = notes[i].midi !== want; wait = rested ? 0 : Date.now() + Math.max(350, notes[head(at)].count * beat() * 700);
          show(i);
        } else { good = 0; tell(Math.abs(near) > 1.6 ? 'Not that one. Look at the picture.' : near < 0 ? 'A bit too low. Slide up.' : 'A bit too high. Slide back.'); }
      });
      if (!ear || gone) return Sound.unlisten();
      awake(true); say('Play the note. I will wait for you.');
    } catch (e) { ear = false; if (!gone) { $('#ear').setAttribute('aria-pressed', false); say('I need the microphone to hear you. Please allow it and try again.'); } }
  }

  goLabel(); show(first);
  $('#go').onclick = () => { if (playing) { stop(); show(at); } else play(); };
  $('#prev').onclick = () => move(-1); $('#next').onclick = () => move(1);
  $('#ear').onclick = () => hear(!ear);
  $('#loop').onclick = e => { if (loop) loop = false; else setLoop(); e.currentTarget.setAttribute('aria-pressed', !!loop); };
  $$('[data-speed]').forEach(b => b.onclick = () => { speed = b.dataset.speed; store.set('speed', speed); $$('[data-speed]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $('#lines').onclick = e => { const b = e.target.closest('.n'); if (!b) return; stop(); const i = head(+b.dataset.i); show(i); if (loop) setLoop(); if (!ear) Sound.note(notes[i].midi, Math.min(1.2, notes[i].count * beat())); };
  const keys = e => { if (e.target.closest('input,textarea') || e.ctrlKey || e.metaKey || e.altKey) return; if (e.key === ' ') { e.preventDefault(); if (!e.repeat) $('#go').click(); } else if (e.key === 'ArrowRight') { e.preventDefault(); move(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); } };
  const size = () => { const w = $('#lines').clientWidth; if (w === W || !w) return; W = w; drawTabs($('#lines'), s.tune); show(at); if (loop) setLoop(); };
  const hide = () => { if (document.hidden) { stop(); if (ear) hear(false); } };
  addEventListener('keydown', keys); addEventListener('resize', size); document.addEventListener('visibilitychange', hide);
  leave = () => { gone = true; playing = false; ear = false; clearTimeout(timer); Sound.hush(); Sound.unlisten(); awake(false); removeEventListener('keydown', keys); removeEventListener('resize', size); document.removeEventListener('visibilitychange', hide); };
}

/* ---------- Learn ---------- */
const stringButtons = () => `<div class="strings">${[['G', 'low'], ['D', ''], ['A', ''], ['E', 'high']].map(([s, w]) => `<button class="str ${s}" data-s="${s}"><b>${s}</b>${w}</button>`).join('')}</div>`;
const midiOf = s => Music.STRINGS.find(x => x.name === s).midi;
const LESSONS = [
  ['Meet your fiddle', Art.fiddle, 'Chin goes at the bottom. Fingers go on the long neck. The bow goes in the middle.'],
  ['4 strings, 4 colours', stringButtons, 'Tap one to hear it. G is fat and low. E is thin and high.'],
  ['Use the bow', Art.bow, 'Pull it straight across, side to side. Go slowly. Only touch one string.'],
  ['Your fingers have numbers', Art.hand, 'Hold up your left hand. Pointer is 1. Little finger is 4. The thumb just rests.'],
  ['Read a bubble', 'K:A\nL:1/4\nA2 c2', 'The colour is the string. The number is the finger. 0 means no fingers.'],
  ['Short and long', 'K:A\nL:1/4\nA A e2', 'A short bubble is a short note. A long bubble is a long note.'],
  ['A little L means low', 'K:G\nL:1/4\nB2 c2', '2L means squeeze finger 2 right next to finger 1. Just a 2? Leave a gap.'],
  ['You are ready!', () => `<div class="prize">${Art.pic('star')}</div>`, 'Your first song only uses 3 notes.'],
];
function learnPage(n) {
  n = Math.min(LESSONS.length - 1, Math.max(0, (+n || 1) - 1)); const [title, pic, text] = LESSONS[n], tab = typeof pic === 'string' && pic.startsWith('K:'), last = n === LESSONS.length - 1;
  app.innerHTML = `<div class="page lesson"><h1>${title}</h1><div class="show">${typeof pic === 'function' ? pic() : tab ? '<div id="lines"></div>' : pic}</div><p>${text}</p>
    <div class="keys">${n ? `<a class="round big" href="#learn/${n}" aria-label="Back">${Art.icon('prev', 32)}</a>` : ''}<a class="btn" href="${last ? '#play/buns' : '#learn/' + (n + 2)}">${last ? 'Play Hot Cross Buns' : 'Next'}</a></div>
    <p class="dots">Step ${n + 1} of ${LESSONS.length}</p></div>`;
  if (tab) { const ns = drawTabs($('#lines'), Music.load(pic)); $('#lines').onclick = e => { const b = e.target.closest('.n'); if (b) { const x = ns[+b.dataset.i]; Sound.hush(); Sound.note(x.midi, x.beats * 0.6); } }; }
  $$('.str').forEach(b => b.onclick = () => { Sound.hush(); Sound.note(midiOf(b.dataset.s), 1.6); });
}

/* ---------- Tune ---------- */
function tunePage() {
  app.innerHTML = `<div class="page tune"><h1>Tune your fiddle</h1><p>Tap a string to hear how it should sound.</p>${stringButtons()}
    <div class="meter" id="meter"><div class="scale"><span class="mid"></span><span id="needle" hidden></span></div><strong id="msg">Now check yours</strong><p id="tip">Press the button, then play one string.</p></div>
    <button class="btn" id="ear" aria-pressed="false">${Art.icon('mic')}<span>Listen to my fiddle</span></button></div>`;
  let on = false, gone = false, recent = [], quiet = 0;
  const stop = () => { on = false; Sound.unlisten(); $('#ear span').textContent = 'Listen to my fiddle'; $('#ear').setAttribute('aria-pressed', false); };
  $$('.str').forEach(b => b.onclick = () => { if (on) stop(); Sound.hush(); Sound.note(midiOf(b.dataset.s), 3); });
  $('#ear').onclick = async () => {
    if (on) return stop();
    on = true; recent = []; $('#ear span').textContent = 'Stop listening'; $('#ear').setAttribute('aria-pressed', true); $('#msg').textContent = 'Play one string'; $('#tip').textContent = 'Nice long bow.';
    try {
      await Sound.listen(m => {
        if (!on || gone) return;
        if (m === null) { if (++quiet > 30) { recent = []; $('#needle').hidden = true; $$('.str').forEach(b => b.classList.remove('on')); } return; }
        quiet = 0; recent.push(m); if (recent.length > 7) recent.shift(); if (recent.length < 4) return;
        const mid = [...recent].sort((a, b) => a - b)[recent.length >> 1], st = Music.STRINGS.reduce((a, b) => Math.abs(b.midi - mid) < Math.abs(a.midi - mid) ? b : a), off = mid - st.midi, ok = Math.abs(off) < 0.08;
        $$('.str').forEach(b => b.classList.toggle('on', b.dataset.s === st.name));
        const nd = $('#needle'); nd.hidden = false; nd.style.left = 50 + Math.max(-1, Math.min(1, off / 2)) * 46 + '%'; nd.className = ok ? 'ok' : '';
        $('#msg').textContent = ok ? `${st.name} is just right!` : off < 0 ? `${st.name} is too low` : `${st.name} is too high`;
        $('#tip').textContent = ok ? 'Try the next string.' : off < 0 ? 'Make the string a tiny bit tighter.' : 'Make the string a tiny bit looser.';
      });
      if (gone || !on) Sound.unlisten();
    } catch (e) { if (!gone) { stop(); $('#msg').textContent = 'I cannot hear you'; $('#tip').textContent = 'Please allow the microphone and try again.'; } }
  };
  leave = () => { gone = true; on = false; Sound.unlisten(); Sound.hush(); };
}

/* ---------- Make ---------- */
function makePage() {
  let notes = store.get('draft', []), len = 1, timer = null;
  const SPOTS = [[0, '0'], [2, '1'], [3, '2<i>L</i>'], [4, '2'], [5, '3'], [7, '4']], LENS = [['Short', 0.5], ['Normal', 1], ['Long', 2]];
  app.innerHTML = `<div class="page make"><h1>Make a song</h1><p>Tap the bubbles. Each tap adds a note.</p>
    <div class="desk"><div><div class="chips">${LENS.map(([n, v]) => `<button class="chip" data-len="${v}" aria-pressed="${v === 1}">${n}</button>`).join('')}</div>
    <div class="pad">${['G', 'D', 'A', 'E'].map(s => `<b>${s}</b>`).join('')}${SPOTS.map(([n, l]) => ['G', 'D', 'A', 'E'].map(s => `<button class="spot ${s}" data-m="${midiOf(s) + n}" aria-label="${s} string, ${l === '0' ? 'no fingers' : 'finger ' + l.replace(/<.*/, ' low')}">${l}</button>`).join('')).join('')}</div></div>
    <div class="sheet"><div class="tabs"><div id="lines"></div></div><div class="keys"><button class="round big" id="undo" aria-label="Take back the last note">${Art.icon('undo', 28)}</button><button id="go">${Art.icon('play')}Play</button><button class="round big" id="clear" aria-label="Start over">${Art.icon('bin', 28)}</button></div>
    <form id="save"><input id="name" aria-label="Song name" placeholder="Name your song" maxlength="60" autocomplete="off"><button class="btn">Save</button></form></div></div>
    <div id="mine"></div>
    <details><summary>For grown-ups: paste a tune</summary><p>Paste a tune written in ABC notation and it turns into tabs. Search the web for a song name plus “ABC notation”.</p><textarea id="abc" rows="6" aria-label="ABC notation" placeholder="T:My tune&#10;K:D&#10;DEFG ABcd|"></textarea><button class="btn" id="paste">Turn into tabs</button></details></div>`;
  const stop = () => { clearTimeout(timer); timer = null; Sound.hush(); $$('.on', app).forEach(e => e.classList.remove('on')); $('#go').innerHTML = Art.icon('play') + 'Play'; };
  const draw = () => { store.set('draft', notes); const l = $('#lines'); if (!notes.length) { l.innerHTML = '<p class="note">Your song shows up here.</p>'; return; } drawTabs(l, fromNotes(notes)); const b = l.closest('.tabs'); b.scrollTop = b.scrollHeight; };
  const list = () => {
    const mine = store.get('mine', []);
    $('#mine').innerHTML = mine.length ? `<h2>My songs</h2><div class="rows">${mine.map(m => `<div class="row"><a href="#play/${esc(m.id)}"><b>${esc(m.title)}</b></a><button class="chip" data-del="${esc(m.id)}">Delete</button></div>`).join('')}</div>` : '';
    $$('[data-del]').forEach(b => b.onclick = () => { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = 'Really delete?'; return; } store.set('mine', store.get('mine', []).filter(m => m.id !== b.dataset.del)); list(); });
  };
  const keep = song => { const id = 'm' + Date.now(); if (!store.set('mine', [{ id, ...song }, ...store.get('mine', [])])) { say('There is no room left to save. Delete a song first.'); return null; } return id; };
  $$('[data-len]').forEach(b => b.onclick = () => { len = +b.dataset.len; $$('[data-len]').forEach(x => x.setAttribute('aria-pressed', x === b)); });
  $$('.spot').forEach(b => b.onclick = () => { stop(); notes.push([+b.dataset.m, len]); draw(); Sound.note(+b.dataset.m, len * 0.5); });
  $('#undo').onclick = () => { stop(); notes.pop(); draw(); };
  let old = null;
  $('#clear').onclick = () => { stop(); if (!notes.length && old) { notes = old; old = null; draw(); return; } if (!notes.length) return; old = notes; notes = []; draw(); say('All clear. Tap the bin again to get it back.'); };
  $('#go').onclick = () => { if (timer) return stop(); if (!notes.length) return say('Tap some bubbles first.'); Sound.on(); $('#go').innerHTML = Art.icon('stop') + 'Stop'; const run = i => { $$('.on', app).forEach(e => e.classList.remove('on')); if (i >= notes.length) return stop(); const e = $(`#lines [data-i="${i}"]`); e.classList.add('on'); e.scrollIntoView({ block: 'nearest' }); Sound.note(notes[i][0], notes[i][1] * 0.5); timer = setTimeout(() => run(i + 1), notes[i][1] * 500); }; run(0); };
  $('#save').onsubmit = e => { e.preventDefault(); if (!notes.length) return say('Tap some bubbles first.'); const id = keep({ title: $('#name').value.trim() || 'My song', notes }); if (!id) return; notes = []; store.set('draft', []); location.hash = '#play/' + id; };
  $('#paste').onclick = () => { const abc = $('#abc').value; let t = null; try { t = Music.load(abc); } catch (e) {} if (!t || !/^\s*K:/m.test(abc)) return say('That does not look like ABC notation. It needs a line starting with K:'); const id = keep({ title: t.title || 'Pasted tune', abc }); if (id) location.hash = '#play/' + id; };
  const size = () => { if (!timer) draw(); };
  addEventListener('resize', size); draw(); list();
  leave = () => { clearTimeout(timer); Sound.hush(); removeEventListener('resize', size); };
}

/* ---------- Moving between screens ---------- */
function route() {
  leave(); leave = () => {};
  const [page, ...rest] = (location.hash.slice(1) || 'songs').split('/'), arg = rest.join('/');
  document.body.classList.toggle('playing', page === 'play');
  $$('#nav a').forEach(a => a.getAttribute('href') === '#' + (page === 'add' ? 'songs' : page) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, 0);
  ({ play: () => playPage(arg || ''), learn: () => learnPage(arg), tune: tunePage, make: makePage, add: () => addPage(arg) }[page] || songsPage)();
}
addEventListener('hashchange', route); route();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
