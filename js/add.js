/* The "Add any song" screen: a MIDI file or your own singing becomes tabs. */
function addPage(arg) {
  let title = ''; try { title = decodeURIComponent(arg || ''); } catch (e) {}
  app.innerHTML = `<div class="page add"><h1>Add any song</h1><p>Pop, country, anything you like.</p>
    <label class="search"><input id="name" placeholder="Song name" aria-label="Song name" maxlength="60" autocomplete="off" value="${esc(title)}"></label>
    <div class="ways">
      <section><h2>Use a song file</h2><p>Look for a “MIDI” file. It is a song saved as notes. Then open it here.</p><a class="btn light" id="find" target="_blank" rel="noopener">1. Find one</a><label class="btn" for="file">2. Open it</label><input type="file" id="file" class="hide"></section>
      <section><h2>Or sing it</h2><p>Sing “la la la”. One la for each note. Go slowly.</p><button class="btn" id="sing" aria-pressed="false">${Art.icon('mic')}<span>Start singing</span></button><p class="heard" id="heard"></p></section>
    </div><div id="made"></div></div>`;
  let gone = false, singing = false, frames = [], t0 = 0, timer = null, song = null, lock = 0;
  const link = () => { $('#find').href = 'https://www.google.com/search?q=' + encodeURIComponent(($('#name').value.trim() || 'country songs') + ' midi file free download'); };
  $('#name').oninput = link; link();
  const hush = () => { clearTimeout(timer); timer = null; Sound.hush(); $$('.on', app).forEach(e => e.classList.remove('on')); const g = $('#go'); if (g) g.innerHTML = Art.icon('play') + 'Play'; };
  const trouble = t => { hush(); song = null; $('#made').innerHTML = `<p class="note">${t}</p>`; $('#made').scrollIntoView({ block: 'nearest' }); };

  // options: [{ label, notes }], the first is our best guess
  function show(options, bar, bpm, ask) {
    $('#made').innerHTML = `<h2>${ask && options.length > 1 ? 'Which one is the singing?' : 'Here is your song'}</h2>${ask && options.length > 1 ? `<div class="chips left">${options.map((o, i) => `<button class="chip" data-part="${i}" aria-pressed="false">${esc(o.label)}</button>`).join('')}</div>` : ''}
      <div class="tabs"><div id="lines"></div></div><div class="keys"><button id="go"></button><button class="btn light" id="keep">Save it</button></div>`;
    const pick = i => { hush(); song = { notes: Capture.easiest(options[i].notes), bar, bpm }; song.drawn = drawTabs($('#lines'), fromNotes(song.notes, bar, true)); $$('[data-part]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.part === i)); $('.tabs').scrollTop = 0; };
    $$('[data-part]').forEach(b => b.onclick = () => { pick(+b.dataset.part); play(); });
    $('#go').onclick = () => timer ? hush() : play();
    $('#keep').onclick = () => { const id = 'm' + Date.now(); if (!store.set('mine', [{ id, title: $('#name').value.trim() || 'My song', notes: song.notes, bar, bpm }, ...store.get('mine', [])])) return say('There is no room left to save. Delete a song first.'); location.hash = '#play/' + id; };
    pick(0); $('#made').scrollIntoView({ block: 'start' });
  }
  function play() {
    hush(); Sound.on(); $('#go').innerHTML = Art.icon('stop') + 'Stop';
    const ns = song.drawn, beat = 60 / song.bpm; let i = ns.findIndex(n => n.midi !== null), at = Sound.now() + 0.05;
    const step = () => {
      $$('.on', app).forEach(e => e.classList.remove('on')); if (i >= ns.length) return hush();
      const n = ns[i], e = $(`#lines [data-i="${i}"]`), box = $('.tabs'); e.classList.add('on'); box.scrollTop = e.closest('.line').offsetTop - 14;
      if (n.midi !== null && !n.hold) { let b = n.beats; for (let j = i + 1; ns[j] && ns[j].hold; j++) b += ns[j].beats; Sound.note(n.midi, b * beat, at); }
      at += n.beats * beat; i++; timer = setTimeout(step, Math.max(0, (at - Sound.now()) * 1000));
    };
    step();
  }

  $('#file').onchange = async e => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return; if (singing) stop(false);
    const me = ++lock;
    if (f.size > 5e6) return trouble('That file is too big to be a MIDI file. Look for one ending in .mid');
    let m; try { m = Capture.readMidi(await f.arrayBuffer()); } catch (x) { if (!gone && me === lock) trouble('That is not a MIDI file. Look for one ending in .mid. Music files like MP3 will not work.'); return; }
    if (gone || me !== lock) return;
    const options = m.parts.map((p, i) => ({ label: p.name || 'Part ' + (i + 1), notes: Capture.oneLine(p.notes, m.bar) })).filter(o => o.notes.length);
    if (!options.length) return trouble('We could not find a tune in that file. Try a different one.');
    if (!$('#name').value.trim()) { $('#name').value = f.name.replace(/\.[a-z]+$/i, '').replace(/[_-]+/g, ' ').trim().slice(0, 60); link(); }
    show(options, m.bar, m.bpm, true);
  };

  function stop(use) {
    singing = false; Sound.unlisten(); $('#sing span').textContent = use ? 'Sing it again' : 'Start singing'; $('#sing').setAttribute('aria-pressed', false); $('#heard').textContent = '';
    if (!use) return;
    const r = Capture.fromSinging(frames);
    if (r.notes.length < 3) return trouble('We did not hear enough notes. Try again, a bit louder.');
    show([{ label: 'My singing', notes: r.notes }], r.bar, r.bpm, false);
  }
  $('#sing').onclick = async () => {
    if (singing) return stop(true);
    hush(); lock++; $('#made').innerHTML = ''; singing = true; frames = []; $('#sing span').textContent = 'I am done'; $('#sing').setAttribute('aria-pressed', true); $('#heard').textContent = 'Get ready…';
    try {
      await Sound.listen(m => {
        if (!singing || gone) return; const now = performance.now() / 1000; if (!frames.length) t0 = now;
        frames.push({ t: now - t0, m }); if (now - t0 > 180) return stop(true);
        $('#heard').textContent = m === null ? 'I am listening…' : 'I hear you!';
      }, 75);
      if (gone || !singing) Sound.unlisten();
    } catch (e) { if (!gone) { stop(false); trouble('We need the microphone to hear you. Please allow it and try again.'); } }
  };
  leave = () => { gone = true; singing = false; clearTimeout(timer); Sound.hush(); Sound.unlisten(); };
}
