/* Pictures, all drawn as SVG so nothing needs downloading. */
const Art = (() => {
  const K = '#17203A', W = '#FFFFFF', Y = '#FFD23F', O = '#F58A07', B = '#0A6FB0', P = '#4A2C91', G = '#0B6B43';
  const pics = {
    bun: `<circle cx="32" cy="34" r="22" fill="#A8540A"/><path d="M32 12v44M10 34h44" stroke="${W}" stroke-width="7"/>`,
    lamb: `<path d="M24 44v14M44 44v14" stroke="${K}" stroke-width="5"/><g fill="${W}"><circle cx="24" cy="34" r="12"/><circle cx="36" cy="28" r="12"/><circle cx="46" cy="36" r="11"/><circle cx="34" cy="40" r="11"/></g><ellipse cx="14" cy="28" rx="8" ry="10" fill="${K}"/>`,
    rain: `<path d="M8 34a24 24 0 0 1 48 0z" fill="${Y}"/><path d="M32 10v40c0 8-10 8-10 1" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round"/>`,
    star: `<path d="M32 6l8 17 19 2-14 13 4 19-17-10-17 10 4-19L5 25l19-2z" fill="${Y}"/>`,
    moon: `<path d="M42 8a25 25 0 1 0 14 34A21 21 0 0 1 42 8z" fill="${Y}"/>`,
    bridge: `<path d="M4 44h56M16 14v40M48 14v40" stroke="${K}" stroke-width="6"/><path d="M4 30Q16 28 16 16Q32 52 48 16Q48 28 60 30" fill="none" stroke="${K}" stroke-width="3"/>`,
    boat: `<path d="M6 38h52l-9 16H15z" fill="${Y}"/><path d="M32 6v30M36 10l16 22H36z" fill="${W}" stroke="${W}" stroke-width="3"/>`,
    sun: `<circle cx="32" cy="32" r="14" fill="${O}"/><path d="M32 4v9M32 51v9M4 32h9M51 32h9M12 12l7 7M45 45l7 7M52 12l-7 7M19 45l-7 7" stroke="${O}" stroke-width="5" stroke-linecap="round"/>`,
    bell: `<circle cx="32" cy="51" r="7" fill="${K}"/><path d="M32 8c13 0 16 11 16 22 0 9 5 12 6 18H10c1-6 6-9 6-18C16 19 19 8 32 8z" fill="${O}"/>`,
    barn: `<path d="M8 28L32 8l24 20v28H8z" fill="#B3261E"/><path d="M24 34h16v22H24zM24 34l16 22M40 34L24 56" stroke="${W}" stroke-width="3" fill="none"/>`,
    drum: `<path d="M10 22v22c0 12 44 12 44 0V22z" fill="${O}"/><ellipse cx="32" cy="22" rx="22" ry="9" fill="${W}"/><path d="M8 4l18 16M56 4L38 20" stroke="${Y}" stroke-width="4" stroke-linecap="round"/>`,
    cake: `<path d="M8 34h48v22H8z" fill="${B}"/><path d="M8 34c0-6 48-6 48 0 0 10-8 10-8 2 0 8-8 8-8 0 0 10-8 10-8 0 0 8-8 8-8 0 0 8-8 8-8-1 0 8-8 8-8-1z" fill="${W}"/><path d="M32 28V14" stroke="${K}" stroke-width="4"/><circle cx="32" cy="9" r="5" fill="${O}"/>`,
    shoe: `<path d="M8 18h18c2 14 30 12 32 26v6H8z" fill="${O}"/><path d="M8 50h50" stroke="${W}" stroke-width="6"/><path d="M24 26l8-4M28 32l8-5" stroke="${W}" stroke-width="3"/>`,
    horn: `<path d="M4 30h34l20-16v36L38 36H4z" fill="${Y}"/><path d="M14 36v14h16V36" fill="none" stroke="${K}" stroke-width="5"/><path d="M16 20v10M22 20v10M28 20v10" stroke="${K}" stroke-width="4"/>`,
    tree: `<path d="M32 6l14 18h-7l12 16H13l12-16h-7z" fill="${Y}"/><path d="M27 40h10v14H27z" fill="${W}"/>`,
    cabbage: `<circle cx="32" cy="34" r="24" fill="#9CD67A"/><path d="M32 58V20M32 42L16 28M32 42l16-14M32 30l-8-10M32 30l8-10" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    banjo: `<circle cx="24" cy="42" r="17" fill="${W}" stroke="${K}" stroke-width="5"/><path d="M30 34L56 6" stroke="${K}" stroke-width="7" stroke-linecap="round"/>`,
    hat: `<path d="M18 10h28l-4 34H22z" fill="${B}"/><path d="M20 32h24v8H21z" fill="${W}"/><path d="M6 46h52" stroke="${B}" stroke-width="9" stroke-linecap="round"/>`,
    dove: `<path d="M6 30l14-2C22 8 40 6 44 8c-4 6-4 10-4 14 10 0 16 6 18 12-10 0-12 18-30 18-12 0-16-10-14-18z" fill="${W}"/><circle cx="19" cy="32" r="2" fill="${K}"/>`,
    night: `<path d="M2 54Q18 34 32 46T62 44v16H2z" fill="${W}"/><path d="M40 6l4 9 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z" fill="${Y}"/>`,
    globe: `<circle cx="32" cy="32" r="24" fill="${B}"/><path d="M18 18c8-6 14 2 10 8s-14 6-14 0zM36 34c8-4 16 0 14 6s-10 12-14 6-4-10 0-12z" fill="#9CD67A"/>`,
    clock: `<circle cx="32" cy="32" r="24" fill="${W}" stroke="${K}" stroke-width="5"/><path d="M32 32V16M32 32l-6-10" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
    flower: `<path d="M32 34v24M32 50c-10 0-12-6-12-8 6 0 12 2 12 8z" stroke="#9CD67A" fill="#9CD67A" stroke-width="4"/><g fill="${W}"><circle cx="32" cy="12" r="8"/><circle cx="43" cy="20" r="8"/><circle cx="39" cy="33" r="8"/><circle cx="25" cy="33" r="8"/><circle cx="21" cy="20" r="8"/></g><circle cx="32" cy="23" r="7" fill="${Y}"/>`,
    dress: `<path d="M24 8l8 6 8-6 6 4-4 16 12 30H10l12-30-4-16z" fill="#9CD67A"/><path d="M22 28h20" stroke="${W}" stroke-width="4"/>`,
    bird: `<path d="M4 22c16-6 22 0 28 8 6-8 12-14 28-8-12 2-16 10-20 18l8 16-16-10-16 10 8-16C20 32 16 24 4 22z" fill="${K}"/>`,
    bubbles: `<circle cx="24" cy="38" r="17" fill="${B}"/><circle cx="46" cy="22" r="11" fill="${B}"/><circle cx="47" cy="49" r="7" fill="${B}"/><path d="M14 34a11 11 0 0 1 8-7M40 19a6 6 0 0 1 4-4" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    fiddle: `<path d="M32 26c-12 0-14 9-10 15-12 16 2 20 10 20s22-4 10-20c4-6 2-15-10-15z" fill="${O}"/><path d="M32 4v40" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M25 49h14" stroke="${W}" stroke-width="4"/>`,
    medal: `<path d="M18 4h12l6 22H26zM46 4H34l-6 22h10z" fill="${W}"/><circle cx="32" cy="42" r="17" fill="${Y}"/><path d="M32 31l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1z" fill="${O}"/>`,
    zzz: `<path d="M8 32h20L8 56h20M34 18h14L34 36h14M50 6h9L50 17h9" fill="none" stroke="${K}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`,
    horse: `<path d="M14 58c0-16 6-20 8-30L12 34l-6-8L24 10l4-6 4 6c16 4 22 22 22 48z" fill="${K}"/><circle cx="26" cy="20" r="2.5" fill="${W}"/>`,
    hill: `<path d="M2 56L24 16l12 20 8-10 18 30z" fill="${K}"/><path d="M24 16l-7 13 7 4 6-7z" fill="${W}"/>`,
    river: `<path d="M26 4c20 10-20 18 0 28s-14 18-10 28h30c4-12 12-18-6-28s16-18-4-28z" fill="#9CD67A"/><circle cx="54" cy="12" r="7" fill="${Y}"/>`,
    cactus: `<path d="M32 58V12M32 40H16V24M32 34h16V18" fill="none" stroke="#9CD67A" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`,
    heart: `<path d="M32 56C-6 32 12 4 32 20 52 4 70 32 32 56z" fill="#B3261E"/>`,
    note: `<path d="M24 46V12l28-6v34" fill="none" stroke="${W}" stroke-width="6"/><circle cx="17" cy="47" r="9" fill="${W}"/><circle cx="45" cy="41" r="9" fill="${W}"/>`,
  };
  const pic = n => `<svg aria-hidden="true" viewBox="0 0 64 64">${pics[n] || pics.note}</svg>`;
  const paths = {
    back: '<path d="M15 5l-7 7 7 7"/>', prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>',
    search: '<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>', loop: '<path d="M4 12V9a3 3 0 0 1 3-3h12M15 2l4 4-4 4M20 12v3a3 3 0 0 1-3 3H5M9 22l-4-4 4-4"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', undo: '<path d="M8 5L3 10l5 5M3 10h11a6 6 0 0 1 0 12h-3"/>', bin: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
    plus: '<path d="M12 4v16M4 12h16"/>', play: '<path d="M6 4l14 8-14 8z" fill="currentColor"/>', stop: '<path d="M7 5v14M17 5v14" stroke-width="5"/>',
  };
  const icon = (n, z = 26) => `<svg aria-hidden="true" width="${z}" height="${z}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${paths[n]}</svg>`;

  // The fiddle neck, as you see it when the fiddle faces you: thick G on the left, thin E on the right
  const NUT = 26, LEN = 520, yAt = s => NUT + LEN * (1 - Math.pow(2, -s / 12));
  const X0 = { G: 38, D: 63, A: 87, E: 112 }, X1 = { G: 32, D: 61, A: 89, E: 118 };
  const LINE = { G: '#9A7BEA', D: '#48A8EA', A: O, E: Y }, FILL = { G: P, D: B, A: O, E: Y }, INK = { G: W, D: W, A: K, E: K };
  const xAt = (s, y) => X0[s] + (X1[s] - X0[s]) * (y - NUT) / 210;
  function neck(tab, label) {
    let o = `<svg class="neck" role="img" aria-label="${label || 'Fiddle neck'}" viewBox="0 0 150 252"><path d="M22 ${NUT}h106l10 226H12z" fill="${K}"/>`;
    for (const s of [2, 4, 5, 7]) { const y = yAt(s), d = (y - NUT) / 226 * 10; o += `<path d="M${22 - d} ${y}H${128 + d}" stroke="${W}" stroke-width="2.5" opacity=".4"/>`; }
    for (const s of ['G', 'D', 'A', 'E']) {
      const on = tab && tab.string === s, w = { G: 5, D: 4, A: 3, E: 2.5 }[s] + (on ? 3 : 0);
      o += `<path d="M${X0[s]} ${NUT}L${xAt(s, 252)} 252" stroke="${LINE[s]}" stroke-width="${w}" opacity="${!tab || on ? 1 : .4}"/>`;
      if (!(on && tab.semi === 0)) o += `<text x="${X0[s]}" y="16" text-anchor="middle" font-size="15" font-weight="700" fill="${K}">${s}</text>`;
    }
    o += `<path d="M20 ${NUT}h110" stroke="${W}" stroke-width="6"/><path d="M20 ${NUT}h110" stroke="${K}" stroke-width="1.5" opacity=".4"/>`;
    if (tab) {
      const y = tab.semi ? yAt(tab.semi) : 20, x = xAt(tab.string, y);
      o += `<circle cx="${x}" cy="${y}" r="18" fill="${FILL[tab.string]}" stroke="${W}" stroke-width="4"/><text x="${x}" y="${y + 8}" text-anchor="middle" font-size="23" font-weight="700" fill="${INK[tab.string]}">${tab.finger}</text>`;
    }
    return o + '</svg>';
  }
  const hand = `<svg class="big" role="img" aria-label="Your left hand. Pointer finger is 1, middle is 2, ring is 3, little finger is 4." viewBox="0 0 240 240"><g fill="#F3B98A"><rect x="66" y="112" width="130" height="118" rx="38"/><rect x="66" y="42" width="30" height="120" rx="15"/><rect x="99" y="20" width="30" height="140" rx="15"/><rect x="132" y="34" width="30" height="130" rx="15"/><rect x="165" y="66" width="28" height="100" rx="14"/><path d="M84 214L26 150" stroke="#F3B98A" stroke-width="32" stroke-linecap="round"/></g><g font-size="24" font-weight="700" text-anchor="middle"><g fill="${K}"><circle cx="81" cy="58" r="17"/><circle cx="114" cy="37" r="17"/><circle cx="147" cy="51" r="17"/><circle cx="179" cy="82" r="17"/></g><g fill="${W}"><text x="81" y="66">1</text><text x="114" y="45">2</text><text x="147" y="59">3</text><text x="179" y="90">4</text></g></g></svg>`;
  const fiddle = `<svg class="big" role="img" aria-label="A fiddle. Fingers go on the neck, the bow goes in the middle, your chin goes at the bottom." viewBox="0 0 330 400"><path d="M95 150c-52 0-66 40-50 72 8 16 2 24-8 40-26 46 4 124 78 124s104-78 78-124c-10-16-16-24-8-40 16-32 2-72-50-72z" fill="#C4621A"/><path d="M118 32h-6c-14 0-14-24 3-24s17 24 3 24z" fill="#7A3A0C"/><path d="M106 26h18l3 124h-24z" fill="#7A3A0C"/><path d="M107 36h16l6 208h-28z" fill="${K}"/><path d="M94 278h42" stroke="#F6D9A8" stroke-width="9" stroke-linecap="round"/><path d="M103 316h24l-5 58h-14z" fill="${K}"/><path d="M60 352c0-22 36-24 40-8s-6 30-20 30-20-8-20-22z" fill="${K}"/><g stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"><path d="M74 252c-10 10 6 30-6 42M156 252c10 10-6 30 6 42"/></g><path d="M111 36L107 316M114 36v280M117 36l3 280M120 36l4 280" stroke="#F6D9A8" stroke-width="1.2"/><path d="M20 262L300 246" stroke="#7A3A0C" stroke-width="6" stroke-linecap="round"/><path d="M22 268L298 252" stroke="${W}" stroke-width="3"/><g font-size="21" font-weight="600" fill="${K}"><text x="150" y="92">Fingers here</text><text x="214" y="236">Bow here</text><text x="200" y="362">Chin here</text></g><g stroke="${K}" stroke-width="3" fill="none"><path d="M144 86h-12M194 356H106"/></g></svg>`;
  const bow = `<svg class="big wide" role="img" aria-label="The bow goes straight across the strings, side to side." viewBox="0 0 320 190"><path d="M110 0h100l6 190H104z" fill="#C4621A"/><g stroke-width="5"><path d="M130 0l-3 190" stroke="${LINE.G}"/><path d="M150 0l-1 190" stroke="${LINE.D}"/><path d="M170 0l1 190" stroke="${O}"/><path d="M190 0l3 190" stroke="${Y}"/></g><path d="M22 88h270" stroke="#7A3A0C" stroke-width="9" stroke-linecap="round"/><path d="M26 97h262" stroke="${W}" stroke-width="5"/><g fill="none" stroke="${K}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M40 138h60M54 124l-14 14 14 14M220 138h60M266 124l14 14-14 14"/></g></svg>`;
  return { pic, icon, neck, hand, fiddle, bow, FILL, INK, LINE };
})();
