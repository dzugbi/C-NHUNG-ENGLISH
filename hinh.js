// HINH TU VE (SVG) cho nhung tu khong co emoji, hoac emoji de gay nham.
// Goi: pic('🍎') hoac pic('#rubber') hoac pic('#p:doctor')
(() => {
  const S = 'stroke="#5b4a8a" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const N = 'fill="none" ' + S;
  const em = (e, x = 50, y = 50, s = 78) => CUTE[e] ? `<g transform="translate(${x - s * .56} ${y - s * .56}) scale(${s * .0112})">${CUTE[e]}</g>` : `<text x="${x}" y="${y + s * 0.35}" font-size="${s}" text-anchor="middle">${e}</text>`;

  // ---- Nguoi ----
  const P = {
    teacher: { hair: '#6b3f1d', style: 'bun', shirt: '#6cc79a', extra: '<rect x="66" y="58" width="30" height="24" rx="2" fill="#2c5f4a" ' + S + '/><path d="M72 66h16M72 73h10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' },
    doctor: { hair: '#4d3f6b', style: 'short', shirt: '#ffffff', extra: '<path d="M40 70c0 14 14 14 14 22M62 70c0 8-2 10-8 12" ' + N + '/><circle cx="54" cy="93" r="4" fill="#8fa3b8" ' + S + '/><rect x="70" y="80" width="13" height="13" rx="2" fill="#ff7280"/><path d="M76.500 82.500v8M72.500 86.500h8" stroke="#fff" stroke-width="2.6"/>' },
    nurse: { hair: '#8a4a20', style: 'bun', shirt: '#a9dcf5', extra: '<path d="M33 24c4-11 30-11 34 0l-2 7H35z" fill="#fff" ' + S + '/><path d="M50 16v10M45 21h10" stroke="#ff7280" stroke-width="3.500"/>' },
    pilot: { hair: '#4d3f6b', style: 'short', shirt: '#28407a', extra: '<path d="M27 26c2-16 44-16 46 0z" fill="#28407a" ' + S + '/><path d="M28 26h44l-6 6H34z" fill="#16264d"/><circle cx="50" cy="18" r="4" fill="#ffd84a"/><path d="M47 66l3 18 3-18z" fill="#16264d"/>' + em('✈️', 84, 78, 24) },
    fireman: { hair: '#4d3f6b', style: 'short', shirt: '#e8812a', extra: '<path d="M25 30c0-26 50-26 50 0l6 4H19z" fill="#ff7280" ' + S + '/><path d="M44 12h12v14H44z" fill="#ffd84a" ' + S + '/><path d="M22 84h56" stroke="#fff36b" stroke-width="6"/>' },
    policeman: { hair: '#4d3f6b', style: 'short', shirt: '#3f7a55', extra: '<path d="M26 22c4-12 44-12 48 0l-4 8H30z" fill="#3f7a55" ' + S + '/><path d="M30 29h40l-5 5H35z" fill="#234532"/><path d="M50 14l2 4 4 .5-3 3 1 4-4-2-4 2 1-4-3-3 4-.5z" fill="#ffd84a"/><circle cx="68" cy="82" r="5" fill="#ffd84a" ' + S + '/>' },
    postman: { hair: '#6b3f1d', style: 'short', shirt: '#6ba6f2', extra: '<path d="M27 26c2-15 44-15 46 0z" fill="#6ba6f2" ' + S + '/><path d="M48 26h32l-4 5H50z" fill="#1c4f96"/><rect x="60" y="70" width="34" height="23" rx="2" fill="#fff" ' + S + '/><path d="M60 71l17 13 17-13" ' + N + '/>' },
    farmer: { hair: '#8a4a20', style: 'short', shirt: '#d96a3b', extra: '<path d="M12 29c12 7 64 7 76 0-10-5-16-5-18-6-2-18-38-18-40 0-2 1-8 1-18 6z" fill="#f1c659" ' + S + '/>' + em('🌾', 85, 74, 32) },
    zookeeper: { hair: '#8a4a20', style: 'long', shirt: '#b99a5b', extra: '<path d="M20 28c10 5 50 5 60 0-6-3-10-4-12-5-2-15-34-15-36 0-2 1-6 2-12 5z" fill="#b99a5b" ' + S + '/>' + em('🐒', 80, 76, 34) },
    housewife: { hair: '#4d3f6b', style: 'bun', shirt: '#ff8fbf', extra: '<path d="M36 70h28v28H36z" fill="#fff" ' + S + '/>' + em('🍳', 82, 76, 32) },
    pupil: { hair: '#4d3f6b', style: 'short', shirt: '#ffffff', extra: '<path d="M36 68l14 14 14-14-5 24h-18z" fill="#ff7280" ' + S + '/>' + em('📚', 84, 78, 30) },
    mum: { hair: '#4d3f6b', style: 'long', shirt: '#ff7280', heart: 1 }, dad: { hair: '#4d3f6b', style: 'short', shirt: '#6ba6f2', extra: '<path d="M38 53c6-4 18-4 24 0" stroke="#2b2230" stroke-width="4" fill="none" stroke-linecap="round"/>' },
    sister: { hair: '#4a2a17', style: 'tails', shirt: '#ffd84a' }, brother: { hair: '#4d3f6b', style: 'short', shirt: '#7fd0a0', extra: '<path d="M27 25c3-20 43-20 46 0z" fill="#ff7280" ' + S + '/><path d="M60 25h26" stroke="#b92f34" stroke-width="6" stroke-linecap="round"/>' },
    grandma: { hair: '#d8dbe2', style: 'bun', shirt: '#b58af0', glasses: 1 }, grandpa: { hair: '#d8dbe2', style: 'bald', shirt: '#4f9a4f', glasses: 1, extra: '<path d="M37 53q13-9 26 0-13 5-26 0z" fill="#eef0f4" ' + S + '/>' },
    aunt: { hair: '#a8451f', style: 'curly', shirt: '#2aa7a7' }, uncle: { hair: '#6b3f1d', style: 'short', shirt: '#f0a43a', extra: '<path d="M30 46c0 26 40 26 40 0-4 8-8 7-20 7s-16 1-20-7z" fill="#6b3f1d"/><path d="M44 57q6 4 12 0" stroke="#fff" stroke-width="2.600" fill="none"/>' },
    cousin: { hair: '#8a4a20', style: 'curlyshort', shirt: '#ffaa55' },
    pupil2: { hair: '#4a2a17', style: 'tails', shirt: '#6cc79a' },
    long: { hair: '#4d3f6b', style: 'long', shirt: '#ff8fbf' }, short: { hair: '#4d3f6b', style: 'short', shirt: '#7fb5f5' },
    curly: { hair: '#4a2a17', style: 'curly', shirt: '#ffd84a' }, blond: { hair: '#f6cf4d', style: 'short', shirt: '#6cc79a' },
    brown: { hair: '#8a5a2b', style: 'short', shirt: '#ffaa55' }, straight: { hair: '#4d3f6b', style: 'long', shirt: '#2aa7a7' },
    cook: { hair: '#4d3f6b', style: 'short', shirt: '#ffffff', extra: '<path d="M30 25c-14-4-8-22 6-18 4-9 24-9 28 0 14-4 20 14 6 18v6H30z" fill="#fff" ' + S + '/>' + em('🍳', 82, 78, 32) },
    fly: { hair: '#4d3f6b', style: 'short', shirt: '#6ba6f2', extra: '<path d="M28 38h44v9H28z" fill="#ff7280" ' + S + '/><circle cx="42" cy="42.500" r="3.200" fill="#fff"/><circle cx="58" cy="42.500" r="3.200" fill="#fff"/><path d="M50 78l12 7-12 11-12-11z" fill="#ffd84a" ' + S + '/>' },
  };
  const curls = (pts, c) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" ${S}/>`).join('') + pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1.4}" fill="${c}"/>`).join('');
  function person(k) {
    const o = P[k], c = o.hair, f = `fill="${c}" ${S}`;
    const fringe = `<path d="M28 40C26 12 74 12 72 40 66 34 62 29 58 26 50 33 38 34 28 40z" ${f}/>`;
    const back = {
      long: `<path d="M24 40C22 6 78 6 76 40L80 80H20z" ${f}/>`, bun: `<circle cx="50" cy="13" r="10" ${f}/>`,
      tails: `<path d="M30 36C10 32 10 60 18 66c4-6 8-10 14-14zM70 36c20-4 20 24 12 30-4-6-8-10-14-14z" ${f}/>`,
      curly: curls([[28, 26, 10], [23, 41, 10], [22, 56, 10], [72, 26, 10], [77, 41, 10], [78, 56, 10], [40, 16, 11], [60, 16, 11]], c),
      curlyshort: curls([[29, 28, 9], [71, 28, 9]], c),
    }[o.style] || '';
    const front = {
      bald: `<path d="M28 44c-6-4-5-14 1-17 2 6 2 10-1 17zM72 44c6-4 5-14-1-17-2 6-2 10 1 17z" ${f}/>`,
      curly: curls([[35, 25, 8], [48, 21, 8], [62, 24, 8]], c), curlyshort: curls([[32, 23, 8], [44, 16, 9], [58, 17, 9], [68, 25, 8]], c),
    }[o.style] || fringe;
    return back + `<path d="M16 99c0-22 14-30 34-30s34 8 34 30z" fill="${o.shirt}" ${S}/>` +
      `<path d="M42 58v11q8 7 16 0V58z" fill="#f3bf95" ${S}/><circle cx="29" cy="43" r="4.500" fill="#fbd0ac" ${S}/><circle cx="71" cy="43" r="4.500" fill="#fbd0ac" ${S}/>` +
      `<ellipse cx="50" cy="41" rx="21" ry="22" fill="#fbd0ac" ${S}/>` + front +
      `<ellipse cx="42" cy="43" rx="3.600" ry="4.300" fill="#3a2d63"/><ellipse cx="58" cy="43" rx="3.600" ry="4.300" fill="#3a2d63"/><circle cx="43.300" cy="41.500" r="1.400" fill="#fff"/><circle cx="59.300" cy="41.500" r="1.400" fill="#fff"/><path d="M43 52q7 6 14 0" ${N}/>` +
      `<circle cx="37" cy="49" r="3.200" fill="#ff9d8a" opacity=".6"/><circle cx="63" cy="49" r="3.200" fill="#ff9d8a" opacity=".6"/>` +
      (o.glasses ? `<circle cx="42" cy="42" r="6.500" ${N}/><circle cx="58" cy="42" r="6.500" ${N}/>` : '') +
      (o.heart ? '<path d="M50 90c-12-8-8-16-3-14 2 .6 3 3 3 3s1-2.400 3-3c5-2 9 6-3 14z" fill="#fff"/>' : '') + (o.extra || '');
  }

  // ---- Do vat ----
  const face = extra => `<circle cx="50" cy="50" r="36" fill="#fbd0ac" ${S}/><path d="M15 44C12 4 88 4 85 44 74 36 66 28 62 22 50 32 30 36 15 44z" fill="#4a2a17" ${S}/><circle cx="37" cy="54" r="4" fill="#3a2d63"/><circle cx="63" cy="54" r="4" fill="#3a2d63"/><path d="M38 69q12 10 24 0" ${N}/>${extra}`;
  const ring = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="#ff7280" stroke-width="4"/>`;
  // Ca nguoi, de chi tay, chan, vai
  const body = extra => `<path d="M32 38L18 70M68 38l14 32" stroke="#3b2a7a" stroke-width="12" stroke-linecap="round"/><path d="M32 38L18 70M68 38l14 32" stroke="#fbd0ac" stroke-width="7.500" stroke-linecap="round"/><path d="M41 66v26M59 66v26" stroke="#3b2a7a" stroke-width="13" stroke-linecap="round"/><path d="M41 66v26M59 66v26" stroke="#fbd0ac" stroke-width="8.500" stroke-linecap="round"/><path d="M34 33h32l1 28H33z" fill="#ffd84a" ${S}/><path d="M33 59h34l2 15H52l-2-5-2 5H31z" fill="#6ba6f2" ${S}/><circle cx="50" cy="18" r="15" fill="#fbd0ac" ${S}/><path d="M35 16C36-2 64-2 65 16 56 13 44 13 35 16z" fill="#4a2a17" ${S}/><circle cx="45" cy="20" r="2" fill="#3a2d63"/><circle cx="55" cy="20" r="2" fill="#3a2d63"/><path d="M45 26q5 4 10 0" ${N}/>${extra}`;
  const ball = (x, y, r = 10) => em('⚽', x, y, r * 2);
  const D = {
    rubber: `<g transform="rotate(-20 50 50)"><rect x="12" y="32" width="76" height="36" rx="8" fill="#fff" ${S}/><path d="M20 32h26v36H20a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8z" fill="#ff8fbf" ${S}/><path d="M46 32h14v36H46z" fill="#6ba6f2" ${S}/></g>`,
    pencilcase: `<path d="M28 34l4-20 8 2-3 18M48 34V12h9v22M66 34l4-18 8 2-4 16" fill="#ffd84a" ${S}/><rect x="10" y="32" width="80" height="50" rx="14" fill="#2aa7a7" ${S}/><path d="M18 46h64" stroke="#fff" stroke-width="4" stroke-dasharray="4 4"/><circle cx="78" cy="46" r="4" fill="#ffd84a" ${S}/>`,
    bookcase: `<rect x="16" y="8" width="68" height="84" rx="4" fill="#d99f68" ${S}/><path d="M22 14h56v22H22zM22 42h56v20H22zM22 68h56v18H22z" fill="#b07a4c"/>` + [[24, 16, '#ff7280'], [33, 18, '#ffd84a'], [42, 16, '#6cc79a'], [58, 18, '#6ba6f2'], [67, 16, '#ff8fbf'], [26, 44, '#6ba6f2'], [35, 45, '#ffaa55'], [50, 44, '#b58af0'], [59, 45, '#ff7280'], [68, 44, '#7fd0a0'], [24, 70, '#ffd84a'], [33, 70, '#2aa7a7'], [54, 70, '#ff7280'], [63, 70, '#6cc79a']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="8" height="${y < 40 ? 36 - y : y < 66 ? 62 - y : 86 - y}" fill="${c}"/>`).join(''),
    window: `<rect x="16" y="12" width="68" height="70" rx="3" fill="#fff" ${S}/><path d="M23 19h24v25H23zM53 19h24v25H53zM23 50h24v25H23zM53 50h24v25H53z" fill="#a9dcf5" ${S}/><path d="M27 34l12-12M57 34l12-12" stroke="#fff" stroke-width="4"/><rect x="10" y="82" width="80" height="8" rx="3" fill="#d99f68" ${S}/>`,
    doll: `<path d="M26 40C20 8 80 8 74 40l4 16H22z" fill="#f0a43a" ${S}/><path d="M22 92l16-36h24l16 36z" fill="#ff8fbf" ${S}/><path d="M38 60L22 74M62 60l16 14" stroke="#fbd0ac" stroke-width="7" stroke-linecap="round"/><circle cx="50" cy="36" r="19" fill="#fbd0ac" ${S}/><path d="M31 34c4-20 34-20 38 0-12-2-24-4-38 0z" fill="#f0a43a" ${S}/><circle cx="43" cy="40" r="2.600" fill="#3a2d63"/><circle cx="57" cy="40" r="2.600" fill="#3a2d63"/><path d="M45 47q5 4 10 0" ${N}/><path d="M40 13l10 5 10-5v10l-10-5-10 5z" fill="#ff7280" ${S}/>`,
    face: face(''),
    eyebrow: face(ring(36, 42, 14, 9) + ring(64, 42, 14, 9) + '<path d="M27 44q9-7 18-2M55 42q9-5 18 2" stroke="#4a2a17" stroke-width="5" fill="none" stroke-linecap="round"/>'),
    eyes: face(ring(37, 54, 12, 10) + ring(63, 54, 12, 10)),
    ears: `<circle cx="13" cy="54" r="9" fill="#fbd0ac" ${S}/><circle cx="87" cy="54" r="9" fill="#fbd0ac" ${S}/>` + face(ring(12, 54, 11, 15) + ring(88, 54, 11, 15)),
    arms: body(ring(17, 52, 12, 24) + ring(83, 52, 12, 24)), legs: body(ring(50, 82, 24, 17)), shoulder: body(ring(33, 37, 10, 8) + ring(67, 37, 10, 8)),
    hands: em('✋', 27, 50, 48) + `<g transform="translate(100 0) scale(-1 1)">${em('✋', 27, 50, 48)}</g>`,
    fly: `<rect x="3" y="6" width="94" height="88" rx="10" fill="#cdeaff" ${S}/><path d="M12 84c-2-10 10-13 14-7 4-9 18-6 17 3 6 0 7 8 1 8H16c-3 0-4-2-4-4zM60 26c-1-7 7-9 10-5 3-6 13-4 12 3 5 0 5 6 1 6H64c-3 0-4-2-4-4z" fill="#fff"/><g transform="translate(50 52) rotate(62) scale(.8) translate(-50 -48)"><path d="M36 34h28l16 60q-30-12-60 0z" fill="#ff7280" ${S}/>${body('')}</g>`,
    fingers: em('🖐️', 50, 56, 72) + ring(50, 26, 44, 20),
    swing: `<path d="M16 92L30 10h40l14 82" ${N} stroke-width="5"/><path d="M40 12v56M60 12v56" ${N}/><rect x="33" y="66" width="34" height="7" rx="3" fill="#ff7280" ${S}/>`,
    slide: `<path d="M24 92V24M40 92V24M24 40h16M24 55h16M24 70h16" ${N} stroke-width="4"/><path d="M22 24h22c14 0 14 56 46 56v12C44 92 46 40 36 36H22z" fill="#ffd84a" ${S}/><path d="M22 24V10h20v14" ${N} stroke-width="4"/>`,
    seesaw: `<path d="M50 56L36 88h28z" fill="#6ba6f2" ${S}/><path d="M8 72L90 38l3 7L11 79z" fill="#ff7280" ${S}/><path d="M20 66l-3-13M82 41l-4-13M11 55l12-4M72 30l12-4" ${N} stroke-width="4"/>`,
    pool: `<ellipse cx="50" cy="58" rx="44" ry="26" fill="#ffd84a" ${S}/><ellipse cx="50" cy="54" rx="36" ry="18" fill="#6cc4f0" ${S}/><path d="M26 52q6-5 12 0t12 0 12 0M36 62q6-5 12 0t12 0" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    net: `<path d="M20 24h60l8 62H12z" fill="#eaf4ff"/><path d="M20 24l10 62M35 24l6 62M50 24v62M65 24l-6 62M80 24l-10 62M18 40h64M16 55h68M14 70h72" stroke="#8fa3b8" stroke-width="2"/><path d="M12 90V18h76v72" ${N} stroke="#ff7280" stroke-width="6"/>`,
    climb: `<path d="M14 92L28 18h44l14 74M50 18v74M25 36h50M21 54h58M18 72h64" fill="none" stroke="#6cc79a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 18h44" stroke="#ff7280" stroke-width="7" stroke-linecap="round"/>`,
    frisbee: `<ellipse cx="50" cy="54" rx="42" ry="21" fill="#b92f34" ${S}/><ellipse cx="50" cy="48" rx="42" ry="20" fill="#ff7280" ${S}/><ellipse cx="50" cy="46" rx="26" ry="11" fill="#ff8f8f" ${S}/><path d="M10 22q10-8 20-6M70 88q14-2 20-10" ${N}/>`,
    armbands: [28, 72].map((x, i) => `<g transform="rotate(${i ? 10 : -10} ${x} 50)"><rect x="${x - 19}" y="26" width="38" height="48" rx="15" fill="#ffaa55" ${S}/><ellipse cx="${x}" cy="34" rx="12" ry="6" fill="#fff" ${S}/><path d="M${x - 18} 54h36" stroke="#ffd84a" stroke-width="7"/></g>`).join(''),
    table: `<path d="M20 46v44M80 46v44" stroke="#b07a4c" stroke-width="8" stroke-linecap="round"/><rect x="8" y="36" width="84" height="12" rx="4" fill="#e8b27a" ${S}/>`,
    chair: `<path d="M30 58v34M70 58v34" stroke="#b07a4c" stroke-width="7" stroke-linecap="round"/><rect x="28" y="8" width="44" height="40" rx="6" fill="#e8a35f" ${S}/><path d="M42 12v34M58 12v34" ${N}/><rect x="22" y="48" width="56" height="12" rx="5" fill="#e8b27a" ${S}/>`,
    shorts: `<path d="M20 20h60l8 56H56l-6-28-6 28H12z" fill="#6ba6f2" ${S}/><path d="M20 20h60l1 9H19z" fill="#1c4f96" ${S}/><path d="M47 30l-3 12M53 30l3 12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    shoes: [0, 26].map(d => `<g transform="translate(${d ? 4 : 0} ${d})"><path d="M14 20h26c4 12 16 14 34 18 8 2 10 6 10 12H14z" fill="#ff7280" ${S}/><path d="M12 50h74v8H16c-3 0-4-3-4-8z" fill="#fff" ${S}/><path d="M42 26l-8 6M50 31l-7 7" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/></g>`).join(''),
    hat: `<path d="M4 66c10-12 24-10 24-12 0-46 44-46 44 0 0 2 14 0 24 12-20 18-72 18-92 0z" fill="#f1c659" ${S}/><path d="M28 50c10 9 34 9 44 0v10c-10 9-34 9-44 0z" fill="#ff7280" ${S}/>`,
    tracksuit: `<path d="M32 8l10 5h16l10-5 22 14-9 24-9-4v14H28V42l-9 4-9-24z" fill="#6cc79a" ${S}/><path d="M50 13v42" stroke="#fff" stroke-width="3"/><path d="M14 24l11 18M86 24L75 42" stroke="#fff" stroke-width="3"/><path d="M28 60h44l4 34H56l-6-22-6 22H24z" fill="#6cc79a" ${S}/><path d="M32 63l-3 29M68 63l3 29" stroke="#fff" stroke-width="3"/>`,
    cardigan: `<path d="M32 12l18 22 18-22 22 16-8 46-13-2v18H31V72l-13 2-8-46z" fill="#b58af0" ${S}/><path d="M50 34v56" ${N}/><path d="M32 82h36" stroke="#b98cec" stroke-width="5"/>${[46, 58, 70].map(y => `<circle cx="56" cy="${y}" r="3" fill="#ffd84a" ${S}/>`).join('')}`,
    lunchbox: `<path d="M36 34V20h28v14" ${N} stroke-width="5"/><rect x="10" y="32" width="80" height="54" rx="10" fill="#ffaa55" ${S}/><path d="M10 54h80" ${N}/><rect x="43" y="48" width="14" height="12" rx="3" fill="#ffd84a" ${S}/>${em('🍎', 27, 71, 17)}${em('🥪', 73, 71, 17)}`,
    seal: `<path d="M10 84c8-6 12-10 20-12 2-30 6-60 28-60 18 0 22 14 20 24-4 14-2 30-10 48z" fill="#8fa3b8" ${S}/><path d="M32 72c-14 0-18 8-26 8 4 8 16 10 30 4z" fill="#7488a0" ${S}/><path d="M60 66c14 4 22 12 28 20-10 2-22 0-32-6z" fill="#7488a0" ${S}/><circle cx="62" cy="28" r="3.400" fill="#3a2d63"/><ellipse cx="77" cy="32" rx="5" ry="4" fill="#3a2d63"/><path d="M70 40q6 3 9-2M66 38l-12 2M66 42l-10 6" ${N} stroke-width="2"/>`,
    polarbear: `<circle cx="24" cy="26" r="12" fill="#fff" ${S}/><circle cx="76" cy="26" r="12" fill="#fff" ${S}/><circle cx="24" cy="26" r="5" fill="#c9d6e6"/><circle cx="76" cy="26" r="5" fill="#c9d6e6"/><ellipse cx="50" cy="54" rx="38" ry="36" fill="#fff" ${S}/><ellipse cx="50" cy="67" rx="18" ry="14" fill="#e6eef7" ${S}/><ellipse cx="50" cy="60" rx="7" ry="5" fill="#3a2d63"/><path d="M50 65v5M43 73q7 5 14 0" ${N}/><circle cx="35" cy="46" r="3.800" fill="#3a2d63"/><circle cx="65" cy="46" r="3.800" fill="#3a2d63"/>`,
    yogurt: `<path d="M24 36h52l-7 54H31z" fill="#fff" ${S}/><path d="M26 52h48l-3 22H29z" fill="#ff8fbf"/>${em('🍓', 50, 63, 19)}<path d="M20 28c14-10 46-10 60 0v9H20z" fill="#eaf4ff" ${S}/><path d="M62 26L76 6" stroke="#8fa3b8" stroke-width="6" stroke-linecap="round"/>`,
    water: `<path d="M24 12h52l-7 78H31z" fill="#f2f9ff" ${S}/><path d="M27 36q12-6 23 0t23 0l-5 51H32z" fill="#6cc4f0"/><path d="M24 12h52l-7 78H31z" ${N}/><path d="M37 48l2 28" stroke="#fff" stroke-width="4" stroke-linecap="round"/>`,
    tea: `<path d="M36 26q-6-7 0-14M50 26q-6-7 0-14M64 26q-6-7 0-14" stroke="#8fa3b8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M74 44c20-4 20 26-4 24" ${N} stroke-width="5"/><path d="M20 36h56c0 30-8 44-28 44S20 66 20 36z" fill="#fff" ${S}/><path d="M25 41h46c0 5-2 8-3 8H28c-2 0-3-4-3-8z" fill="#c8752d"/><ellipse cx="48" cy="86" rx="38" ry="6" fill="#dbe8f5" ${S}/>`,
    pillow: `<path d="M12 28c10 4 66 4 76 0 6 0 6 8 2 12-2 8-2 16 0 24 4 6 2 12-4 12-14-4-58-4-72 0-6 0-8-6-4-12 2-8 2-16 0-24-4-4-4-12 2-12z" fill="#cfe5ff" ${S}/><path d="M30 42q10-4 18-2M34 62q14-4 30 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    blanket: `<path d="M12 26h70v50H12z" fill="#ffaa55" ${S}/><path d="M12 42h70M12 60h70M30 26v50M48 26v50M66 26v50" stroke="#ffd9a0" stroke-width="4"/><path d="M82 26c10 2 10 16 0 18v32c10-2 12-40 6-46z" fill="#d96a1a" ${S}/><path d="M16 76v8M26 76v8M36 76v8M46 76v8M56 76v8M66 76v8M76 76v8" ${N}/>`,
    cupboard: `<rect x="18" y="8" width="64" height="80" rx="4" fill="#e8b27a" ${S}/><rect x="24" y="14" width="24" height="68" rx="2" fill="#e8b27a" ${S}/><rect x="52" y="14" width="24" height="68" rx="2" fill="#e8b27a" ${S}/><circle cx="44" cy="48" r="3" fill="#3b2a7a"/><circle cx="56" cy="48" r="3" fill="#3b2a7a"/><path d="M26 88v6M74 88v6" ${N} stroke-width="5"/>`,
    shelf: `<rect x="6" y="58" width="88" height="9" rx="2" fill="#e8b27a" ${S}/><path d="M20 67v14l14-14M80 67v14L66 67" ${N}/><rect x="16" y="26" width="10" height="32" fill="#ff7280" ${S}/><rect x="27" y="30" width="10" height="28" fill="#6ba6f2" ${S}/><rect x="38" y="24" width="10" height="34" fill="#6cc79a" ${S}/>${em('🧸', 72, 43, 28)}`,
    rug: `<path d="M22 28h56l16 46H6z" fill="#ff7280" ${S}/><path d="M28 35h44l10 32H18z" fill="#ffd84a" ${S}/><path d="M50 40l16 11-16 11-16-11z" fill="#6ba6f2" ${S}/><path d="M8 74l-2 8M22 74l-1 8M36 74v8M50 74v8M64 74v8M78 74l1 8M92 74l2 8" ${N}/>`,
    sandcastle: `<path d="M4 90q46-12 92 0v6H4z" fill="#f1d28a" ${S}/><path d="M16 86V46h6v6h6v-6h6v6h32v-6h6v6h6v-6h6v40z" fill="#e9b65c" ${S}/><path d="M38 52V32h6v5h4v-5h5v5h4v-5h6v20z" fill="#e9b65c" ${S}/><path d="M43 86V72c0-9 14-9 14 0v14z" fill="#a87429" ${S}/><path d="M50 32V10l16 7-16 6" fill="#ff7280" ${S}/>`,
    hotchoc: `<path d="M38 20q-6-6 0-13M54 20q-6-6 0-13" stroke="#8fa3b8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M72 44c22-4 22 30 0 28" ${N} stroke-width="6"/><path d="M18 30h56v46c0 10-6 14-14 14H32c-8 0-14-4-14-14z" fill="#ff7280" ${S}/><ellipse cx="46" cy="31" rx="28" ry="9" fill="#6b3f1d" ${S}/><rect x="32" y="24" width="11" height="9" rx="3" fill="#fff" ${S}/><rect x="48" y="26" width="11" height="9" rx="3" fill="#fff" ${S}/>`,
    suncream: `<path d="M26 34h48l-4 58H30z" fill="#ffd84a" ${S}/><rect x="34" y="12" width="32" height="22" rx="4" fill="#ffaa55" ${S}/>${em('☀️', 50, 62, 32)}`,
    icelolly: `<rect x="44" y="66" width="12" height="28" rx="5" fill="#e8b27a" ${S}/><path d="M26 70V32c0-32 48-32 48 0v38z" fill="#ff8fbf" ${S}/><path d="M26 44h48v14H26z" fill="#ffd84a"/><path d="M26 58h48v12H26z" fill="#6cc4f0"/><path d="M26 70V32c0-32 48-32 48 0v38z" ${N}/><path d="M37 28v28" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
    bucket: `<path d="M18 36C20-4 80-4 82 36" ${N} stroke-width="5"/><path d="M14 36h72l-10 54H24z" fill="#ff7280" ${S}/><path d="M12 32h76v10H12z" fill="#b92f34" ${S}/><path d="M50 52l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#ffd84a"/>`,
    spade: `<path d="M50 14v42" stroke="#3b2a7a" stroke-width="13" stroke-linecap="round"/><path d="M50 14v42" stroke="#ffd84a" stroke-width="8"/><path d="M34 12h32" stroke="#3b2a7a" stroke-width="14" stroke-linecap="round"/><path d="M34 12h32" stroke="#ffd84a" stroke-width="9" stroke-linecap="round"/><path d="M30 52h40v18c0 14-12 20-20 26-8-6-20-12-20-26z" fill="#6ba6f2" ${S}/>`,
    draw: `<rect x="8" y="14" width="66" height="74" rx="4" fill="#fff" ${S}/><circle cx="30" cy="34" r="9" fill="#ffd84a"/><path d="M16 80l18-26 12 16 8-10 12 20z" fill="#6cc79a"/>${em('🖍️', 76, 58, 44)}`,
    fig: `<path d="M54 8c-4 8-4 14-4 20" ${N} stroke-width="5"/><path d="M50 24c8 10 34 26 28 48-4 14-14 20-28 20s-24-6-28-20c-6-22 20-38 28-48z" fill="#7b3f8f" ${S}/><path d="M50 32c-4 16-6 38-2 56M44 42c-10 12-14 26-10 40M58 42c10 12 12 26 8 40" stroke="#a86bbd" stroke-width="2.500" fill="none"/>`,
    ink: `<path d="M34 34h32c0 8 18 10 18 24v24c0 6-4 8-8 8H24c-4 0-8-2-8-8V58c0-14 18-16 18-24z" fill="#eaf4ff" ${S}/><path d="M20 62h60v20c0 3-2 4-4 4H24c-2 0-4-1-4-4z" fill="#4b2e9e"/><rect x="30" y="18" width="40" height="16" rx="4" fill="#4b2e9e" ${S}/>`,
    jam: `<path d="M22 32h56c6 6 6 48 0 54-4 6-52 6-56 0-6-6-6-48 0-54z" fill="#ff7280" ${S}/><rect x="22" y="14" width="56" height="18" rx="5" fill="#fff" ${S}/><path d="M30 14v18M42 14v18M54 14v18M66 14v18" stroke="#ff8f8f" stroke-width="4"/><rect x="28" y="44" width="44" height="28" rx="4" fill="#fff" ${S}/>${em('🍓', 50, 58, 22)}`,
    teeth: `<path d="M8 40c20-22 64-22 84 0-4 44-80 44-84 0z" fill="#ff7280" ${S}/><path d="M16 40c18-14 50-14 68 0l-3 10c-16 5-46 5-62 0z" fill="#fff" ${S}/><path d="M24 62c14 6 38 6 52 0-8 14-44 14-52 0z" fill="#fff" ${S}/><path d="M34 32v20M50 30v23M66 32v20M42 66v8M58 66v8" ${N} stroke-width="2"/>`,
    fan: `<path d="M50 60v28M32 92h36" ${N} stroke-width="6"/><circle cx="50" cy="38" r="31" fill="#eaf4ff" ${S}/>${[0, 120, 240].map(a => `<path transform="rotate(${a} 50 38)" d="M50 38c-12-8-10-26 2-27 10 0 10 18-2 27z" fill="#6ba6f2" ${S}/>`).join('')}<circle cx="50" cy="38" r="5" fill="#ffd84a" ${S}/>`,
    bin: `<path d="M22 32h56l-6 58H28z" fill="#6cc79a" ${S}/><path d="M38 42l2 38M50 42v38M62 42l-2 38" stroke="#fff" stroke-width="4" stroke-linecap="round"/><rect x="16" y="22" width="68" height="11" rx="4" fill="#23804a" ${S}/><path d="M40 22v-8h20v8" ${N} stroke-width="4"/>`,
    tin: `<path d="M22 22v56c0 14 56 14 56 0V22z" fill="#8fa3b8" ${S}/><path d="M22 36v32c0 13 56 13 56 0V36c0 13-56 13-56 0z" fill="#ff7280" ${S}/>${em('🍅', 50, 60, 26)}<ellipse cx="50" cy="22" rx="28" ry="10" fill="#dbe4ee" ${S}/><ellipse cx="50" cy="22" rx="19" ry="6" fill="none" stroke="#8fa3b8" stroke-width="2"/>`,
    log: `<path d="M22 30h56c14 0 14 42 0 42H22z" fill="#9a5f2e" ${S}/><path d="M42 42h26M48 54h28M40 64h20" stroke="#b07a4c" stroke-width="3" stroke-linecap="round"/><ellipse cx="22" cy="51" rx="14" ry="21" fill="#f0cf9a" ${S}/><ellipse cx="22" cy="51" rx="7" ry="12" ${N} stroke-width="2"/><path d="M62 30l6-14 8 4-4 11" fill="#9a5f2e" ${S}/>`,
    jug: `<path d="M68 36c26-4 24 38-2 36" ${N} stroke-width="6"/><path d="M22 14l8 6h36l4-6v14c-2 10 6 20 4 40-1 14-6 22-26 22S23 82 22 68c-2-20 6-30 4-40z" fill="#a9dcf5" ${S}/><path d="M23 54q12-6 25 0t25 0c2 26-6 33-25 33S21 80 23 54z" fill="#6cc4f0"/>`,
    sum: `<rect x="6" y="20" width="88" height="60" rx="8" fill="#2c5f4a" ${S}/><text x="50" y="58" font-size="23" text-anchor="middle" fill="#fff" font-family="Patrick Hand,sans-serif">1 + 2 = 3</text>`,
  };
  // Vi tri qua bong trong cau "It's on / under / in ..."
  const AT = { swing: [50, 56], slide: [66, 70, 9], seesaw: [50, 45, 9], pool: [50, 50, 12], net: [50, 66, 13], climb: [35, 82, 9], table: [50, 24, 13], chair: [50, 80, 12] };
  const box = (bg, floor, inner) => `<rect x="4" y="8" width="92" height="84" rx="7" fill="${bg}" ${S}/><path d="M5.300 66h89.400v19a6 6 0 0 1-6 6H11.300a6 6 0 0 1-6-6z" fill="${floor}"/>` + inner;
  const ROOM = {
    kitchen: box('#fff3c9', '#f0c98d', `<rect x="12" y="44" width="38" height="38" rx="3" fill="#fff" ${S}/><rect x="18" y="56" width="26" height="20" rx="2" fill="#5b6475"/><circle cx="20" cy="50" r="2.400" fill="#ff7280"/><circle cx="28" cy="50" r="2.400" fill="#ff7280"/>${em('🍳', 31, 36, 24)}<rect x="60" y="22" width="26" height="60" rx="4" fill="#a9dcf5" ${S}/><path d="M60 44h26M65 32v6M65 50v10" ${N}/>`),
    living: box('#e3f3e6', '#d8b48a', `${em('🛋️', 36, 62, 48)}${em('📺', 76, 38, 32)}`),
    dining: box('#ffe3df', '#d8b48a', `<path d="M28 62v22M72 62v22M14 50v34M86 50v34M14 68h10M86 68H76" ${N} stroke="#b07a4c" stroke-width="5"/><rect x="22" y="56" width="56" height="8" rx="3" fill="#e8b27a" ${S}/>${em('🍽️', 50, 42, 26)}`),
    bed: box('#e6e0fb', '#cdb8e8', `${em('🛏️', 46, 62, 56)}${em('🌙', 78, 26, 20)}`),
    bath: box('#d9f1fb', '#b6d8ea', `${em('🛁', 44, 64, 54)}${em('🧼', 78, 34, 22)}`),
    garden: box('#cdeaff', '#7cc576', `${em('🌳', 30, 46, 46)}${em('🌷', 64, 68, 24)}${em('🌻', 82, 64, 26)}`),
  };
  const house = up => `<path d="M6 40L50 6l44 34z" fill="#ff7280" ${S}/><rect x="14" y="40" width="72" height="54" fill="#fff3c9" ${S}/><rect x="14" y="${up ? 40 : 67}" width="72" height="27" fill="#ffd84a" ${S}/><path d="M14 67h72" ${N}/><path d="${up ? 'M50 63V46M42 53l8-8 8 8' : 'M50 71v17M42 81l8 8 8-8'}" fill="none" stroke="#ff7280" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const SHAPE = { square: '<rect x="18" y="18" width="64" height="64" rx="3" fill="#6ba6f2" ', circle: '<circle cx="50" cy="50" r="36" fill="#ff7280" ', triangle: '<path d="M50 14L90 84H10z" fill="#6cc79a" ', rectangle: '<rect x="8" y="28" width="84" height="44" rx="3" fill="#ffaa55" ', diamond: '<path d="M50 6L82 50 50 94 18 50z" fill="#b58af0" ' };

  function inner(p) {
    if (p[0] !== '#') return em(p);
    const [k, v, w] = p.slice(1).split(':');
    if (k === 'p') return person(v);
    if (k === 'colour') return `<path d="M50 8c20-2 24 12 34 20 12 10 6 26 2 36-6 16-18 28-38 26-18 0-34-6-38-24C6 50 8 38 20 28 28 20 34 10 50 8z" fill="#${v}" ${S}/><path d="M30 34q6-10 16-12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".8"/>`;
    if (k === 'num') return `<text x="50" y="${v.length > 2 ? 68 : 78}" font-size="${v.length > 2 ? 54 : v.length > 1 ? 76 : 86}" text-anchor="middle" fill="#4b2e9e" font-family="Patrick Hand,sans-serif">${v}</text>`;
    if (k === 'room') return ROOM[v];
    if (k === 'stairs') return house(v === 'up');
    if (k === 'say') return `<g transform="translate(-12 22) scale(.78)">${person('pupil2')}</g><path d="M50 6h40c5 0 7 3 7 7v24c0 4-2 7-7 7H70l-10 10 1-10H50c-5 0-7-3-7-7V13c0-4 2-7 7-7z" fill="#fff" ${S}/>${em(v, 70, 25, 28)}`;
    if (k === 'day') return `<rect x="12" y="16" width="76" height="74" rx="8" fill="#fff" ${S}/><path d="M12 38V24a8 8 0 0 1 8-8h60a8 8 0 0 1 8 8v14z" fill="#ff7280" ${S}/><path d="M32 8v16M68 8v16" ${N} stroke-width="5"/><text x="50" y="78" font-size="42" text-anchor="middle" fill="#4b2e9e" font-family="Patrick Hand,sans-serif">${v}</text>`;
    if (k === 'own') return `<g transform="translate(-10 4) scale(.82)">${person(v)}</g>${em(w, 78, 64, 40)}`;
    if (k === 'adj') return { big: em('🐘', 40, 46, 76) + em('🐁', 86, 80, 20), tall: `<g transform="translate(2 0) scale(.62 1)">${body('')}</g><g transform="translate(58 56) scale(.4 .42)">${body('')}</g><path d="M74 44V8M66 16l8-9 8 9" fill="none" stroke="#ff7280" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`, little: em('🐘', 28, 34, 40) + em('🐁', 70, 74, 34) + ring(70, 74, 25, 21) }[v];
    if (k === 'shape') return SHAPE[v] + S + '/>';
    if (k === 'at') return v === 'tree' ? em('🌳') + ball(72, 84, 11) : D[v] + ball(...AT[v]);
    return D[k];
  }
  window.pic = p => `<svg class="pic" viewBox="0 0 100 100" aria-hidden="true">${inner(p)}</svg>`;
})();
