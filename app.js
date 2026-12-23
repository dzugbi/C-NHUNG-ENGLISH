// APP CHINH. Moi tien do luu trong trinh duyet cua may (localStorage), khong gui di dau.
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wait = ms => new Promise(r => setTimeout(r, ms));
const app = $('#app');

// ---- Luu tien do ----
const KEY = 'vo-tieng-anh-1';
const S = Object.assign({ name: '', stars: {}, letters: {}, off: {}, rate: 0.8, accent: 'en-GB', last: '', doc: {}, mic: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Máy không cho lưu tiến độ. Hãy tắt chế độ ẩn danh.'); } };

// ---- Bieu tuong ----
const I = {
  back: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>', ear: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/>', slow: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  book: '<path d="M5 4h12a2 2 0 0 1 2 2v14H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h12M9 8h6"/>', pen: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M13 20h7"/>', people: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c0-4 3-6 6.500-6s6.500 2 6.500 6"/><circle cx="17" cy="10" r="2.500"/><path d="M17.500 14.500c2.500 0 4 2 4 4.500"/>',
  cards: '<rect x="4" y="7" width="11" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3"/>', listen: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/>',
  memory: '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/>', spell: '<path d="M3 17l4-11 4 11M4.500 13h5"/><path d="M15 8v9M15 13.500a3 3 0 1 1 0 .5"/>',
  sent: '<path d="M4 5h16v11H11l-4 4v-4H4z"/><path d="M8 9h8M8 12h5"/>', speak: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', stop: '<rect x="7" y="7" width="10" height="10" rx="2"/>', play: '<path d="M8 5l11 7-11 7z"/>', again: '<path d="M4 12a8 8 0 1 0 3-6.200M4 4v4h4"/>',
};
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const star = on => `<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4l2.500 5.200 5.600.7-4.100 4 1.100 5.700L12 16.800l-5.100 2.800L8 13.900l-4.100-4 5.600-.7z" fill="${on ? '#ffd02e' : '#fff'}" stroke="${on ? '#b98500' : '#b9d4ee'}" stroke-width="2.400" stroke-linejoin="round"/></svg>`;
const stars = n => `<span class="stars" role="img" aria-label="${n} trên 3 sao">${[1, 2, 3].map(i => star(i <= n)).join('')}</span>`;
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 4200); };

// ---- Doc tieng Anh (giong co san cua may) ----
const synth = window.speechSynthesis; let voices = [];
const loadVoices = () => { voices = synth ? synth.getVoices().filter(v => /^en[-_]/i.test(v.lang)) : []; };
if (synth) { loadVoices(); synth.addEventListener?.('voiceschanged', loadVoices); }
const lang = v => v.lang.replace('_', '-').toLowerCase();
function voice() {
  if (S.voice) { const v = voices.find(v => v.voiceURI === S.voice); if (v) return v; }
  const good = v => (/natural|enhanced|premium|siri/i.test(v.name) ? 4 : 0) + (/google/i.test(v.name) ? 3 : 0) + (/female|kate|serena|martha|sonia|libby|samantha|zira|hazel|susan|aria|jenny/i.test(v.name) ? 1 : 0) + (lang(v) === S.accent.toLowerCase() ? 10 : 0) - (/eloquence|fred|albert|bells|zarvox|trinoids|whisper|novelty|grandma|grandpa|rocko|shelley|reed|sandy|flo|eddy/i.test(v.name) ? 20 : 0);
  return [...voices].sort((a, b) => good(b) - good(a))[0];
}
let talk = 0, warned = 0;
function say(text, rate = 1) {
  if (!synth) { if (!warned++) toast('Máy này không đọc được tiếng Anh. Hãy thử bằng Chrome hoặc Safari.'); return Promise.resolve(); }
  const id = ++talk; synth.cancel();
  return new Promise(done => {
    const u = new SpeechSynthesisUtterance(text), v = voice(); let over = 0;
    const end = () => { if (over) return; over = 1; $$('.ear,.round').forEach(e => e.classList.remove('on')); done(); };
    if (v) u.voice = v; u.lang = v ? v.lang : S.accent; u.rate = S.rate * rate; u.pitch = 1.05;
    u.onstart = () => $('.ear')?.classList.add('on'); u.onend = end;
    u.onerror = e => { if (!/interrupted|canceled/.test(e.error) && !warned++) toast('Chưa có giọng tiếng Anh. Xem cách cài ở mục Bố mẹ.'); end(); };
    window._u = u; setTimeout(() => { if (id === talk) synth.speak(u); else end(); }, 40); setTimeout(end, 2500 + text.length * 170);
  });
}
// iPhone can mot cu cham dau tien moi cho phat tieng
addEventListener('pointerdown', () => { if (synth) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } }, { once: true });

let ac, mt; function beep(ok) {
  $$('[data-mas]').forEach(m => { m.innerHTML = mascot(ok ? 'vui' : 'oi'); m.classList.remove('hop'); void m.offsetWidth; if (ok) m.classList.add('hop'); });
  clearTimeout(mt); mt = setTimeout(() => $$('[data-mas]').forEach(m => { m.innerHTML = mascot(); }), 1500);
  try {
    ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume();
    (ok ? [660, 880] : [220]).forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1; o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .18); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .2); });
  } catch { /* khong co am thanh thi thoi */ }
}

// ---- Du lieu bai ----
const COLORS = ['#7fb2f5', '#ff9db3', '#7fd1a8', '#ffc069', '#b99af0', '#7accd0'];
const unit = id => UNITS.find(u => u.id === id);
const W = a => ({ en: a[0], vi: a[1], pic: a[2], s: a[3], sv: a[4], sp: a[5] || a[2] });
const wordsOf = u => u.review ? u.review.flatMap(id => wordsOf(unit(id))) : u.words.filter(w => !(S.off[u.id] || []).includes(w[0])).map(W);
const clash = (a, b) => a.en === b.en || a.pic === b.pic || CONFUSE.some(g => g.includes(a.en) && g.includes(b.en));
const ACT = { cards: 'Thẻ từ', listen: 'Nghe và chọn hình', memory: 'Lật thẻ tìm cặp', spell: 'Ghép chữ', sent: 'Nghe câu', letters: 'Tập tô chữ', sound: 'Nghe âm', abc: 'Thứ tự chữ cái', book: 'Nghe và đọc', read: 'Bài đọc theo sách', speak: 'Bé tập nói' };
const ACTIC = { book: 'book', letters: 'pen', sound: 'ear', abc: 'spell', read: 'book' };
const spellable = w => /^[a-z]{2,8}$/i.test(w.en);
function actsOf(u) {
  if (u.acts) return u.acts;
  const n = wordsOf(u).length;
  return ['cards', n >= 4 && 'listen', n >= 4 && 'memory', wordsOf(u).some(spellable) && 'spell', n >= 4 && 'sent', u.letters && 'letters', u.sound && 'sound', u.abc && 'abc', (BAI_SACH[u.id] || S.doc[u.id]) && 'book', BAI_DOC[u.id] && 'read', 'speak'].filter(a => a && !(u.review && a === 'cards'));
}
const got = (u, a) => a === 'letters' ? (n => n === u.letters.length ? 3 : n ? 1 : 0)([...u.letters].filter(c => S.letters[c]).length) : (S.stars[u.id] || {})[a] || 0;
const doneN = u => actsOf(u).filter(a => got(u, a)).length;
const full = u => doneN(u) === actsOf(u).length;
const total = () => UNITS.reduce((t, u) => t + actsOf(u).reduce((s, a) => s + got(u, a), 0), 0);
// Chon n tu, khong co hai tu de nham nhau
function pickClear(list, n) { const r = []; for (const w of shuffle(list)) if (r.length < n && !r.some(x => clash(x, w))) r.push(w); return r; }
const optsFor = (w, all, n = 4) => shuffle([w, ...pickClear(all.filter(x => !clash(x, w)), n - 1)]);

// ---- Khung man hinh ----
const go = h => { location.hash = '#/' + h; };
let from = 'abc', alive = 0; // alive: huy viec dang cho khi doi man hinh
const isBig = s => (s.length > 11 ? 'en long' : 'en');
function topBar(title, sub, back) { return `<header class="top"><button class="round" data-go="${back}" aria-label="Quay lại">${ic('back')}</button><div class="t"><h1 lang="en">${esc(title)}</h1>${sub ? `<p>${esc(sub)}</p>` : ''}</div></header>`; }
function play(back, body) { document.body.classList.add('play'); app.innerHTML = `<header class="top"><button class="round" data-go="${back}" aria-label="Quay lại">${ic('back')}</button><div class="prog"><i style="width:0"></i></div></header><div class="stage">${body || ''}</div>`; }
const prog = p => { const i = $('.prog i'); if (i) i.style.width = p * 100 + '%'; };
const earBtn = (sm = '') => `<button class="ear ${sm}" data-ear aria-label="Nghe lại">${ic('ear')}</button>`;
const slowBtn = `<button class="round" data-slow aria-label="Nghe chậm"><span style="width:32px;height:32px">${pic('🐢')}</span></button>`;
const ears = text => { $$('[data-ear]').forEach(b => b.onclick = () => say(text)); $$('[data-slow]').forEach(b => b.onclick = () => say(text, .65)); };

function finish(u, act, n) {
  const before = full(u), m = S.stars[u.id] ||= {}; m[act] = Math.max(m[act] || 0, n); S.last = u.id; save(); prog(1); beep(1);
  const acts = actsOf(u), nx = acts.slice(acts.indexOf(act) + 1).find(a => !got(u, a)) || acts.find(a => !got(u, a)), won = !before && full(u);
  $('.stage').className = 'stage end';
  $('.stage').innerHTML = `<div class="masbig hop">${mascot('vui')}</div>${stars(n)}<p class="en">${['', 'Good!', 'Great!', 'Excellent!'][n]}</p>${won ? `<div class="ngoan"><b>Phiếu bé ngoan</b>${S.name ? esc(S.name) + ' đã' : 'Bé đã'} học xong: ${esc(u.name)}</div>` : ''}
    <div class="row"><button class="big alt" data-again>${ic('again')}Làm lại</button>${nx ? `<button class="big" data-go="u/${u.id}/${nx}">${ACT[nx]}${ic('next')}</button>` : `<button class="big" data-go="">Chọn bài khác${ic('next')}</button>`}</div>`;
  $('[data-again]').onclick = render; say(['', 'Good!', 'Great!', 'Excellent!'][n]);
}
const grade = miss => miss <= 1 ? 3 : miss <= 4 ? 2 : 1;

// ---- Man hinh ----
function home() {
  const cur = unit(S.last) && !full(unit(S.last)) ? unit(S.last) : UNITS[(UNITS.indexOf(unit(S.last)) + 1) % UNITS.length] || UNITS[0], started = !!S.last, n = UNITS.filter(full).length;
  const num = u => typeof u.no === 'number' ? 'Bài ' + u.no : u.no;
  const groups = [['Mở đầu', 0, 4], ['Bài 1 đến 3', 4, 8], ['Bài 4 đến 6', 8, 12], ['Bài 7 đến 9', 12, 16], ['Bài 10 đến 12', 16, 20], ['Bài 13 đến 15', 20, 25]];
  app.innerHTML = `<div class="hi"><div class="hello"><span class="masbig">${mascot(started ? 'vui' : '')}</span><h1>${S.name ? 'Chào ' + esc(S.name) + '!' : 'Chào bé!'}<small>${started ? 'Dơi Tím nhớ bé quá, học tiếp nhé' : 'Mình là Dơi Tím, học cùng mình nhé'}</small></h1></div><div class="count" aria-label="${total()} sao, ${n} phiếu bé ngoan">${star(1)}${total()}</div></div>
    <button class="go" data-go="u/${cur.id}"><span class="p">${pic(cur.cover)}</span><span>${started ? 'Học tiếp' : 'Bắt đầu'}<b>${esc(cur.name)}</b></span>${ic('next')}</button>` +
    groups.map(([t, a, b], g) => `<h2 class="part">${t}</h2><div class="books">${UNITS.slice(a, b).map(u => `<button class="book" style="--c:${COLORS[g]}" data-go="u/${u.id}"><span class="p">${pic(u.cover)}</span><span class="label"><small>${num(u)}</small><b>${esc(u.name)}</b></span><span class="bar"><i style="width:${doneN(u) / actsOf(u).length * 100}%"></i></span></button>`).join('')}</div>`).join('');
}
function unitPage(u) {
  app.innerHTML = topBar(u.title, `${typeof u.no === 'number' ? 'Bài ' + u.no : u.no}: ${u.name}. Sách trang\u00a0${u.page}`, '') + (full(u) ? `<div class="ngoan"><b>Phiếu bé ngoan</b>${esc(S.name || 'Bé')} đã học xong bài này</div>` : '') +
    `<div class="acts">${actsOf(u).map(a => `<button class="act ${got(u, a) ? 'done' : ''}" data-go="u/${u.id}/${a}"><span class="ic">${ic(ACTIC[a] || a)}</span><b>${ACT[a]}</b>${stars(got(u, a))}</button>`).join('')}</div>` +
    (u.review ? '' : `<h2 class="part">Từ trong bài</h2><div class="words">${wordsOf(u).map(w => `<button class="w" data-say="${esc(w.en)}" lang="en"><span class="p" style="display:block">${pic(w.pic)}</span>${esc(w.en)}</button>`).join('')}</div>`);
}

const PLAY = {
  cards(u) {
    const ws = wordsOf(u); let i = 0; play('u/' + u.id);
    const show = () => {
      const w = ws[i]; prog(i / ws.length);
      $('.stage').innerHTML = `<div class="card"><div class="p">${pic(w.pic)}</div><div><p class="${isBig(w.en)}" lang="en">${esc(w.en)}</p><p class="vi">${esc(w.vi)}</p>${w.s === w.en ? '' : `<button class="sen" data-say="${esc(w.s)}" lang="en">${esc(w.s)}<small lang="vi">${esc(w.sv)}</small></button>`}</div></div>
        <div class="row"><button class="round" id="p" aria-label="Từ trước" ${i ? '' : 'style="visibility:hidden"'}>${ic('back')}</button>${slowBtn}${earBtn('sm')}<button class="big" id="n">Tiếp${ic('next')}</button></div>`;
      ears(w.en); say(w.en);
      $('#p').onclick = () => { i--; show(); }; $('#n').onclick = () => { if (++i < ws.length) show(); else finish(u, 'cards', 3); };
    }; show();
  },
  listen(u, sent) {
    const all = wordsOf(u), ws = shuffle(all).slice(0, sent ? 6 : 8), me = alive; let i = 0, miss = 0; play('u/' + u.id); $('.stage').classList.add('side');
    const P = w => sent ? w.sp : w.pic;
    const show = () => {
      const w = ws[i], o = optsFor(w, all), text = sent ? w.s : w.en; let lock = 0; prog(i / ws.length);
      $('.stage').innerHTML = `<div class="row">${slowBtn}${earBtn()}<span class="mas" data-mas>${mascot()}</span></div><div class="four">${o.map((x, k) => `<button class="tile" data-k="${k}" aria-label="Hình ${k + 1}">${pic(P(x))}</button>`).join('')}</div><div class="after"><span>${sent ? 'Nghe câu rồi chọn hình đúng' : 'Nghe rồi chọn hình đúng'}</span></div>`;
      $('.after span').style.cssText = 'font:600 17px var(--ui)'; ears(text); say(text);
      $$('.tile').forEach(b => b.onclick = async () => {
        if (lock || b.classList.contains('no')) return;
        if (o[b.dataset.k] !== w) { miss++; beep(0); b.classList.add('no'); say(text, .85); return; }
        lock = 1; beep(1); b.classList.add('yes'); $('.after').innerHTML = `<span lang="en">${esc(text)}<small lang="vi">${esc(sent ? w.sv : w.vi)}</small></span>`;
        await wait(350); await say(text); await wait(500); if (me !== alive) return;
        if (++i < ws.length) show(); else finish(u, sent ? 'sent' : 'listen', grade(miss));
      });
    }; show();
  },
  sent(u) { PLAY.listen(u, 1); },
  memory(u) {
    const ws = pickClear(wordsOf(u), 6), me = alive; play('u/' + u.id); let open = [], left = ws.length, miss = 0, busy = 0;
    const cs = shuffle(ws.flatMap(w => [{ w, h: pic(w.pic) }, { w, h: `<span lang="en">${esc(w.en)}</span>`, t: 1 }]));
    $('.stage').innerHTML = `<div class="row ask2"><span class="mas" data-mas>${mascot()}</span><p class="ask">Tìm hình và chữ giống nhau</p></div><div class="mem">${cs.map((c, k) => `<button class="tile shut" data-k="${k}" aria-label="Thẻ ${k + 1}">${c.h}</button>`).join('')}</div>`;
    $$('.tile').forEach(b => b.onclick = async () => {
      if (busy || !b.classList.contains('shut')) return; const c = cs[b.dataset.k]; b.classList.remove('shut'); open.push([b, c]); say(c.w.en);
      if (open.length < 2) return; busy = 1; const [[a, x], [d, y]] = open; open = [];
      await wait(900); if (me !== alive) return;
      if (x.w === y.w) { beep(1); a.classList.add('yes'); d.classList.add('yes'); prog(1 - --left / ws.length); if (!left) { await wait(700); if (me === alive) finish(u, 'memory', miss <= 7 ? 3 : miss <= 12 ? 2 : 1); } }
      else { miss++; a.classList.add('shut'); d.classList.add('shut'); }
      busy = 0;
    });
  },
  spell(u) {
    const ws = shuffle(wordsOf(u).filter(spellable)).slice(0, 6), me = alive; let i = 0, miss = 0; play('u/' + u.id);
    const show = () => {
      const w = ws[i], L = [...w.en], ghost = i < 3; let k = 0, bad = 0, lock = 0; prog(i / ws.length); let keys = shuffle(L); if (keys.join('') === w.en) keys.reverse();
      $('.stage').innerHTML = `<div class="spic">${pic(w.pic)}</div><div class="row">${slowBtn}${earBtn('sm')}<span class="mas" data-mas>${mascot()}</span></div><div class="slots" lang="en">${L.map(c => `<span class="slot">${ghost ? c : ''}</span>`).join('')}</div><div class="keys" lang="en">${keys.map(c => `<button class="key">${c}</button>`).join('')}</div>`;
      ears(w.en); say(w.en);
      $$('.key').forEach(b => b.onclick = async () => {
        if (lock) return;
        if (b.textContent !== L[k]) { miss++; beep(0); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); if (++bad > 1) $$('.key').find(x => !x.classList.contains('used') && x.textContent === L[k]).classList.add('hint'); return; }
        const s = $$('.slot')[k]; s.textContent = L[k]; s.classList.add('ok'); b.classList.add('used'); $$('.hint').forEach(x => x.classList.remove('hint')); bad = 0; beep(1);
        if (++k < L.length) return; lock = 1; await wait(250); await say(w.en); await wait(500); if (me !== alive) return;
        if (++i < ws.length) show(); else finish(u, 'spell', grade(miss));
      });
    }; show();
  },
  letters(u) { from = `u/${u.id}/letters`; app.innerHTML = topBar('Tập tô chữ', 'Chọn một chữ để tô', 'u/' + u.id) + az(u.letters); },
  sound(u) { soundGame(u.sound, u); },
  abc(u) {
    const A = 'abcdefghijklmnopqrstuvwxyz', me = alive; let i = 0, miss = 0; const at = shuffle([...Array(23).keys()]).slice(0, 6); play('u/' + u.id);
    const show = () => {
      const s = at[i], hole = 1 + (Math.random() * 3 | 0), c = A[s + hole], o = shuffle([c, ...shuffle([...A].filter(x => !A.slice(s, s + 4).includes(x))).slice(0, 2)]); let lock = 0; prog(i / 6);
      const seq = f => [0, 1, 2, 3].map(k => k === hole && !f ? '<u>&nbsp;&nbsp;</u>' : A[s + k]).join(' ');
      $('.stage').innerHTML = `<div class="row ask2"><span class="mas" data-mas>${mascot()}</span><p class="ask">Chữ nào còn thiếu?</p></div><div class="gap" lang="en">${seq()}</div><div class="keys pick" lang="en">${o.map(x => `<button class="key">${x}</button>`).join('')}</div>`;
      $$('.key').forEach(b => b.onclick = async () => { if (lock) return; if (b.textContent !== c) { miss++; beep(0); b.style.opacity = .3; return; } lock = 1; beep(1); $('.gap').innerHTML = seq(1); await say([0, 1, 2, 3].map(k => A[s + k].toUpperCase()).join(', ')); await wait(400); if (me !== alive) return; if (++i < 6) show(); else finish(u, 'abc', grade(miss)); });
    }; show();
  },
  // Bai doc: nghe, doc tung cau (may cham tu nao chua dung), roi tra loi cau hoi
  read(u, act = 'read', d = BAI_DOC[u.id]) {
    const me = alive, P = p => p === '@' ? mascot() : pic(p), WD = d.l.map(x => x[1].split(/\s+/)), res = d.l.map(() => null);
    let i = 0, miss = 0, run = 0, vi = 0, cur = 0, tw = null, busy = 0; play('u/' + u.id); // cur: cau dang doc, tw: tu dang doc lai
    leave = () => { try { sr?.abort(); } catch { /* da dung */ } };
    const story = () => {
      run++; prog(i / (d.q.length + 1));
      $('.stage').innerHTML = `<div class="story ${vi ? 'vi-on' : ''}">${d.k ? `<p class="kind">${esc(d.k)}</p>` : ''}<h2 lang="en">${esc(d.t)}${d.v ? `<small lang="vi">${esc(d.v)}</small>` : ''}</h2>${d.l.map(([p, , v, who, fr], k) => `${fr ? `<div class="fr" role="img" aria-label="Tranh ${fr}" style="background-image:url(tranh/t-${u.id}.webp);background-position:${fr % 2 ? 0 : 100}% ${fr < 3 ? 0 : 100}%"><b>${fr}</b></div>` : ''}<button class="ln ${who ? 'talk' : ''}" data-k="${k}"><span class="p">${P(p)}${who ? `<b lang="en">${who}</b>` : ''}</span><span class="tx" lang="en">${WD[k].map((w, n) => `<i class="wd" data-w="${n}">${esc(w)}</i>`).join(' ')}${v ? `<small lang="vi">${esc(v)}</small>` : ''}</span></button>`).join('')}</div>
        <p class="note" role="status"></p><div class="row ctl"><button class="big alt" id="all">${ic('ear')}Nghe</button>${d.v ? `<button class="big alt" id="vi" aria-pressed="${!!vi}">Nghĩa</button>` : ''}<button class="big rec" id="mic"></button><button class="big" id="q">${d.q.length ? 'Câu hỏi' : 'Xong'}${ic('next')}</button></div>`;
      const ls = $$('.ln'), note = m => { const n = $('.note'); if (n) n.textContent = m; };
      const mark = k => ls.forEach((b, n) => b.classList.toggle('now', n === k)), see = k => ls[k]?.scrollIntoView({ block: 'nearest' });
      const bare = w => w.replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, '');
      const label = () => { const m = $('#mic'); if (m) m.innerHTML = busy ? ic('stop') + 'Xong' : ic('speak') + (tw !== null ? 'Đọc lại từ' : cur < ls.length ? 'Bé đọc' : 'Đọc lại'); };
      const paint = () => ls.forEach((b, k) => $$('.wd', b).forEach((e, n) => { const r = res[k]?.[n]; e.className = 'wd' + (r === true ? ' ok' : r === false ? ' bad' : '') + (tw !== null && k === cur && n === tw ? ' on' : ''); }));
      const next = () => { const k = res.findIndex(r => !r); return k < 0 ? ls.length : k; };
      const sum = () => { const a = res.flat(), g = a.filter(Boolean).length; note(g === a.length ? `Tuyệt vời! Bé đọc đúng cả ${g} từ.` : `Bé đọc đúng ${g} trên ${a.length} từ. Chạm chữ đỏ để nghe rồi đọc lại.`); };
      const read = async (k, on) => { const id = ++run; for (; k < ls.length; k++) { mark(k); if (on) see(k); await say(d.l[k][1]); if (id !== run || me !== alive) return; if (!on) break; await wait(350); if (id !== run || me !== alive) return; } mark(cur); };
      const word = (k, n) => { run++; cur = k; tw = n; mark(k); paint(); label(); note(`Nghe từ "${bare(WD[k][n])}" rồi bấm Đọc lại từ.`); say(bare(WD[k][n]), .85); };
      ls.forEach((b, k) => b.onclick = e => {
        if (busy) return; const w = e.target.closest('.wd.bad'); if (w) return word(k, +w.dataset.w);
        cur = k; tw = null; paint(); label(); read(k);
      });
      $('#all').onclick = () => { if (busy) return; $('.story').scrollTop = 0; read(0, 1); };
      if ($('#vi')) $('#vi').onclick = e => { vi = !vi; $('.story').classList.toggle('vi-on', vi); e.currentTarget.setAttribute('aria-pressed', vi); };
      $('#mic').onclick = async () => {
        if (busy) return sr?.finish();
        if (!SR) return toast('Máy này chưa chấm phát âm được. Hãy mở app bằng Chrome (Android, máy tính) hoặc Safari (iPhone, iPad).');
        if (!S.mic) { if (!await micAsk() || me !== alive || !$('#mic')) return; }
        if (cur >= ls.length) { res.fill(null); cur = 0; tw = null; paint(); }
        run++; synth?.cancel(); talk++; busy = 1; const k = cur, n = tw, ws = n === null ? WD[k] : [WD[k][n]]; mark(k); see(k); label(); note(n === null ? 'Đang nghe... Bé đọc to câu đang sáng nhé.' : `Đang nghe... Bé đọc từ "${bare(ws[0])}".`);
        const { outs, err } = await hear(o => score(ws, o).every(Boolean)); busy = 0; if (me !== alive || !ls[0].isConnected) return;
        if (!outs.length) { label(); return note(HEAR_ERR[err] || 'Chưa nghe rõ. Bé đọc to hơn chút nhé.'); }
        const r = score(ws, outs), ok = r.every(Boolean); beep(ok);
        if (n !== null) { res[k][n] = r[0]; if (!ok) { paint(); label(); note('Gần đúng rồi! Nghe lại rồi đọc lại nhé.'); return say(bare(ws[0]), .85); } tw = null; }
        else res[k] = r;
        cur = next(); paint(); mark(cur); see(cur); label();
        if (cur >= ls.length) sum(); else note(ok ? 'Đúng rồi! Đọc câu tiếp theo nào.' : 'Chữ đỏ chưa đúng, lát nữa bé luyện lại. Đọc câu tiếp theo nào.');
      };
      $('#q').onclick = () => { if (busy) return; run++; synth?.cancel(); if (d.q.length) ask(); else finish(u, act, 3); };
      paint(); label(); if (cur >= ls.length) sum(); else note('Nghe trước, rồi bấm Bé đọc và đọc từng câu.');
    };
    const ask = () => {
      const [q, v, ok, ...no] = d.q[i], txt = ok[0] === '=', o = txt && no.length === 1 ? ['=Yes', '=No'] : shuffle([ok, ...no]); let lock = 0; prog((i + 1) / (d.q.length + 1));
      $('.stage').innerHTML = `<div class="row">${slowBtn}${earBtn('sm')}<span class="mas" data-mas>${mascot()}</span></div><div class="qs" lang="en">${esc(q)}<small lang="vi">${esc(v)}</small></div>
        <div class="${txt ? 'keys pick' : 'ops'}">${o.map((x, k) => `<button class="${txt ? 'key' : 'tile'}" data-k="${k}" ${txt ? 'lang="en"' : `aria-label="Hình ${k + 1}"`}>${txt ? esc(x.slice(1)) : P(x)}</button>`).join('')}</div><div class="row"><button class="big alt" id="re">${ic('book')}Xem lại bài</button></div>`;
      ears(q); say(q); $('#re').onclick = story;
      $$('[data-k]').forEach(b => b.onclick = async () => {
        if (lock || b.classList.contains('no')) return;
        if (o[b.dataset.k] !== ok) { miss++; beep(0); b.classList.add('no'); say(q, .85); return; }
        lock = 1; beep(1); b.classList.add('yes'); $('#re').disabled = true; if (txt) await say(ok.slice(1)); await wait(900); if (me !== alive) return;
        if (++i < d.q.length) ask(); else finish(u, act, miss === 0 ? 3 : miss <= 2 ? 2 : 1);
      });
    }; story();
  },
  // Bai doc theo sach: bai co san cua app, hoac bai bo me tu nhap (chi luu trong may)
  book(u) {
    if (!S.doc[u.id]) { const d = BAI_SACH[u.id]; return PLAY.read(u, 'book', { ...d, l: d.f.flatMap(([, ...say], n) => say.map(([w, en, v], k) => [AI[w][0], en, v, AI[w][1], k ? 0 : n + 1])) }); }
    const b = S.doc[u.id], ws = [...u.words].sort((x, y) => y[0].length - x[0].length);
    const hit = s => ws.find(w => new RegExp('\\b' + w[0].replace(/[^a-z -]/gi, '').replace(/s$/, '') + '(s|es)?\\b', 'i').test(s));
    const l = b.x.split(/\n+/).flatMap(s => s.trim().length <= 80 ? [s.trim()] : s.match(/[^.!?]+[.!?]+["'\u201d\u2019]*|[^.!?]+$/g) || []).map(s => s.trim()).filter(s => /[a-z]/i.test(s));
    PLAY.read(u, 'book', { t: b.t || u.title, v: '', q: [], l: l.map(s => [hit(s)?.[2] || '@', s, '']) });
  },
  speak(u) {
    const ws = u.acts ? wordsOf(u) : shuffle(wordsOf(u)).slice(0, 6), me = alive; let i = 0, rec, stream, url, timer; play('u/' + u.id);
    const stopMic = () => { clearTimeout(timer); stream?.getTracks().forEach(t => t.stop()); stream = null; };
    leave = () => { try { rec?.state === 'recording' && rec.stop(); } catch { /* da dung */ } stopMic(); if (url) URL.revokeObjectURL(url); };
    const show = () => {
      const w = ws[i]; prog(i / ws.length); if (url) URL.revokeObjectURL(url); url = null;
      $('.stage').innerHTML = `<div class="card"><div class="p">${pic(w.sp)}</div><div><p class="${isBig(w.en)}" lang="en">${esc(w.en)}</p>${w.s === w.en ? '' : `<button class="sen" data-say="${esc(w.s)}" lang="en">${esc(w.s)}</button>`}</div></div>
        <div class="row"><button class="big alt" id="m">${ic('ear')}Nghe mẫu</button><button class="big rec" id="r">${ic('speak')}Bé nói</button><button class="big alt" id="b" disabled>${ic('play')}Nghe lại</button></div><div class="row"><button class="big" id="n">Tiếp${ic('next')}</button></div>`;
      say(w.en); $('#m').onclick = () => say(w.en); $('#n').onclick = () => { leave(); url = null; if (++i < ws.length) show(); else finish(u, 'speak', 3); };
      const label = on => { const r = $('#r'); if (r) r.innerHTML = on ? ic('stop') + 'Xong' : ic('speak') + 'Bé nói'; };
      $('#r').onclick = async () => {
        if (rec?.state === 'recording') return rec.stop();
        if (!navigator.mediaDevices || !window.MediaRecorder) return toast('Máy này chưa ghi âm được. Bé cứ đọc to theo mẫu rồi bấm Tiếp.');
        synth?.cancel(); talk++;
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { return toast('Chưa được phép dùng micro. Bố mẹ cho phép micro trong cài đặt trình duyệt, hoặc bé đọc to rồi bấm Tiếp.'); }
        if (me !== alive || ws[i] !== w || !$('#r')) return stopMic();
        const bits = []; rec = new MediaRecorder(stream); rec.ondataavailable = e => bits.push(e.data);
        rec.onstop = () => { stopMic(); label(0); if (me !== alive || ws[i] !== w || !$('#b')) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(bits, { type: rec.mimeType })); $('#b').disabled = false; $('#b').click(); };
        rec.start(); label(1); timer = setTimeout(() => rec.state === 'recording' && rec.stop(), 6000);
      };
      $('#b').onclick = () => { if (url) new Audio(url).play().catch(() => toast('Không phát lại được, bé thử nói lại nhé.')); };
    }; show();
  },
};

// Nghe tu, chon am con thieu
function soundGame(id, u) {
  const me = alive, s = SOUNDS.find(x => x.id === id), grp = SOUNDS.filter(x => x.id.length === id.length), others = shuffle(grp.filter(x => x !== s).flatMap(x => x.words.map(w => [w, x.id])));
  const qs = shuffle([...s.words.map(w => [w, id]), ...others.slice(0, 3)]); let i = 0, miss = 0; play(u ? 'u/' + u.id : 'abc');
  const show = () => {
    const [[en, vi, p], a] = qs[i], o = shuffle([a, ...shuffle([...new Set([id, ...grp.map(x => x.id)])].filter(x => x !== a)).slice(0, 2)]); let lock = 0; prog(i / qs.length);
    if (a !== id && !o.includes(id)) o[o.findIndex(x => x !== a)] = id;
    const word = f => en.replace(a, f ? `<u>${a}</u>` : '<u>' + '&nbsp;'.repeat(a.length * 2) + '</u>');
    $('.stage').innerHTML = `<div class="spic">${pic(p)}</div><div class="row">${slowBtn}${earBtn('sm')}<span class="mas" data-mas>${mascot()}</span></div><div class="gap" lang="en">${word()}</div><div class="keys pick" lang="en">${o.map(x => `<button class="key">${x}</button>`).join('')}</div>`;
    ears(en); say(en);
    $$('.key').forEach(b => b.onclick = async () => { if (lock) return; if (b.textContent !== a) { miss++; beep(0); b.style.opacity = .3; return say(en, .7); } lock = 1; beep(1); $('.gap').innerHTML = word(1); await wait(250); await say(en, .8); await wait(500); if (me !== alive) return; if (++i < qs.length) show(); else if (u) finish(u, 'sound', grade(miss)); else go('abc'); });
  }; show();
}

// ---- Chu cai ----
const az = L => `<div class="az">${[...L].map(c => `<button class="${S.letters[c] ? 'done' : ''}" data-go="abc/${c}" lang="en" aria-label="Chữ ${c}">${c.toUpperCase()}${c}<span class="p" style="display:block">${pic(LETTER_WORDS[c][2])}</span></button>`).join('')}</div>`;
function abc() {
  from = 'abc';
  app.innerHTML = `<div class="hi"><h1>Chữ cái</h1><button class="big alt" id="sing">${ic('ear')}Nghe A đến Z</button></div>${az('abcdefghijklmnopqrstuvwxyz')}<h2 class="part">Nghe âm</h2><div class="acts">${SOUNDS.map(s => `<button class="act" data-go="am/${s.id}"><span class="ic" style="font:400 32px var(--hand)" lang="en">${s.id}</span><b lang="en">${s.words.map(w => w[0]).join(', ')}</b></button>`).join('')}</div>`;
  $('#sing').onclick = async () => { const me = alive, my = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'], bs = $$('.az button'); $('#sing').disabled = true; for (let k = 0; k < 26 && me === alive; k++) { bs[k].style.background = '#ffd02e'; await say(my[k]); bs[k].style.background = ''; } if (me === alive) $('#sing').disabled = false; };
}
function trace(c) {
  const [en, vi, p] = LETTER_WORDS[c], me = alive; let ch = c.toUpperCase();
  const NS = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  document.body.classList.add('play');
  app.innerHTML = `<header class="top"><button class="round" data-go="${from}" aria-label="Quay lại">${ic('back')}</button><div class="t" style="display:flex;justify-content:center"><span class="seg" lang="en"><button data-c="${ch}">${ch}</button><button data-c="${c}">${c}</button></span></div><button class="round" data-ear aria-label="Nghe">${ic('ear')}</button></header>
    <div class="stage"><button class="lw" data-say="${en}" lang="en"><span class="p">${pic(p)}</span><span>${en}<small lang="vi">${vi}</small></span></button><svg class="trace" viewBox="0 0 100 142" role="img" aria-label="Khung tô chữ"></svg><div class="row"><button class="big alt" id="demo">${ic('play')}Xem mẫu</button><button class="big alt" id="redo">${ic('again')}Tô lại</button><button class="big" id="nx" hidden>Chữ tiếp${ic('next')}</button></div></div>`;
  const svg = $('.trace'), nx = $('#nx'), L = from === 'abc' ? 'abcdefghijklmnopqrstuvwxyz' : unit(from.split('/')[1]).letters;
  let paths, inks, dot, num, cur, idx, pts, last, demoing = 0;
  const say1 = () => say(`${c.toUpperCase()}. ${en}.`);
  function draw() {
    demoing++; svg.innerHTML = ''; cur = 0; $$('.seg button').forEach(b => b.classList.toggle('on', b.dataset.c === ch));
    for (let y = 10; y <= 130; y += 20) svg.append(el('path', { d: `M0 ${y}H100`, stroke: y === 90 ? '#e5484d' : '#b9d4ee', 'stroke-width': y === 90 ? .8 : .5 }));
    for (let x = 10; x < 100; x += 20) svg.append(el('path', { d: `M${x} 0V142`, stroke: '#d9e8f7', 'stroke-width': .5 }));
    const st = { fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    paths = STROKES[ch].map(d => { const e = el('path', { ...st, d, stroke: '#ddd4f3', 'stroke-width': 12 }); svg.append(e); return e; });
    inks = STROKES[ch].map(d => { const e = el('path', { ...st, d, stroke: '#6a48c8', 'stroke-width': 10, visibility: 'hidden' }); svg.append(e); return e; });
    dot = el('circle', { r: 6.5, fill: '#2e9e5b', stroke: '#fff', 'stroke-width': 1.5 }); num = el('text', { 'font-size': 8, fill: '#fff', 'text-anchor': 'middle', 'font-family': 'BVP', 'font-weight': 700, 'pointer-events': 'none' }); svg.append(dot, num); start();
  }
  function start() {
    const e = paths[cur]; if (!e) { dot.remove(); num.remove(); return ok(); }
    const len = e.getTotalLength(), n = Math.max(2, Math.round(len / 2)); pts = [...Array(n + 1)].map((_, k) => e.getPointAtLength(len * k / n)); idx = 0; num.textContent = cur + 1; mark();
  }
  function ink(k, f) { const l = paths[k].getTotalLength(); inks[k].setAttribute('visibility', f > 0 ? 'visible' : 'hidden'); inks[k].setAttribute('stroke-dasharray', `${l * f} ${l + 20}`); }
  function mark() { const q = pts[Math.min(idx, pts.length - 1)]; dot.setAttribute('cx', q.x); dot.setAttribute('cy', q.y); num.setAttribute('x', q.x); num.setAttribute('y', q.y + 2.8); ink(cur, idx / (pts.length - 1)); }
  function ok() {
    beep(1); S.trace = S.trace || {}; S.trace[ch] = 1; if (S.trace[c] && S.trace[c.toUpperCase()]) S.letters[c] = 1; save(); say1();
    if (ch !== c && !S.trace[c]) setTimeout(() => { if (me === alive && ch !== c) { ch = c; fresh(); } }, 1500); else if (S.letters[c]) nx.hidden = false;
  }
  function at(x, y) { let hit = 0; for (let k = Math.min(idx + 5, pts.length - 1); k >= idx; k--) if (Math.hypot(pts[k].x - x, pts[k].y - y) < 13) { idx = k + 1; hit = 1; break; } if (hit) { if (idx >= pts.length) { ink(cur, 1); cur++; last = null; start(); return 0; } mark(); } return 1; }
  const pos = e => { const m = svg.getScreenCTM().inverse(); return new DOMPoint(e.clientX, e.clientY).matrixTransform(m); };
  svg.onpointerdown = e => { if (demoing % 2 === 0 || cur >= paths.length) return; svg.setPointerCapture(e.pointerId); last = pos(e); at(last.x, last.y); };
  svg.onpointermove = e => { if (!last || cur >= paths.length) return; const p = pos(e), a = last, n = Math.ceil(Math.hypot(p.x - a.x, p.y - a.y) / 3); for (let k = 1; k <= n; k++) if (!at(a.x + (p.x - a.x) * k / n, a.y + (p.y - a.y) * k / n)) return; last = p; };
  svg.onpointerup = svg.onpointercancel = () => { last = null; };
  async function demo() { demoing = 0; draw(); demoing = 2; const my = {}; svg._d = my; for (let k = 0; k < paths.length; k++) { cur = k; start(); for (idx = 0; idx < pts.length; idx++) { mark(); await wait(22); if (me !== alive || svg._d !== my || demoing !== 2) return; } await wait(250); } if (me !== alive || svg._d !== my || demoing !== 2) return; await wait(500); demoing = 0; draw(); }
  const fresh = () => { svg._d = null; demoing = 0; draw(); };
  $$('.seg button').forEach(b => b.onclick = () => { ch = b.dataset.c; fresh(); }); $('#redo').onclick = fresh; $('#demo').onclick = demo; $('[data-ear]').onclick = say1;
  nx.onclick = () => { const k = L.indexOf(c) + 1; go(k < L.length ? 'abc/' + L[k] : from); };
  fresh(); say1(); if (S.letters[c]) nx.hidden = false;
}

// ---- Bo me ----
function parents(want) {
  const done = UNITS.filter(full).length;
  app.innerHTML = `<div class="hi"><h1>Dành cho bố mẹ</h1></div>
  <section class="box"><h2>Bé của bạn</h2><label class="f">Tên bé<input type="text" id="nm" maxlength="20" value="${esc(S.name)}" placeholder="Gõ tên bé" autocomplete="off"></label><p>${total()} sao, ${done} phiếu bé ngoan, ${Object.keys(S.letters).length} trên 26 chữ cái đã tô.</p></section>
  <section class="box"><h2>Giọng đọc tiếng Anh</h2><label class="f">Giọng<select id="ac"><option value="en-GB">Anh (giống sách)</option><option value="en-US">Mỹ</option></select></label><label class="f">Tốc độ<input type="range" id="rt" min="0.5" max="1.1" step="0.1" value="${S.rate}"></label><div class="f"><span id="vn"></span><button class="big alt" id="ts">${ic('ear')}Nghe thử</button></div>
    <details><summary>Không nghe thấy gì?</summary><p>iPhone, iPad: gạt nút im lặng ở cạnh máy sang chế độ có chuông. Muốn giọng hay hơn, vào Cài đặt, Trợ năng, Nội dung được đọc, Giọng nói, Tiếng Anh rồi tải một giọng Anh.</p><p>Android: vào Cài đặt, tìm "Chuyển văn bản thành giọng nói", chọn Google rồi cài dữ liệu giọng English (United Kingdom).</p></details></section>
  <section class="box" id="bk"><h2>Bài đọc của riêng bé</h2><p>Mục Nghe và đọc đã có sẵn truyện tranh do app tự viết. Muốn bé đọc đúng bài trong quyển sách của bé, bố mẹ gõ vào đây, mỗi câu một dòng, bài này sẽ thay bài có sẵn. iPhone và Android có thể chụp trang sách rồi chép chữ trong ảnh để dán. Bài chỉ lưu trong máy này, không gửi lên mạng.</p>
    <label class="f">Bài<select id="bu">${UNITS.filter(u => BAI_SACH[u.id]).map(u => `<option value="${u.id}">${u.id === 'hello' ? 'Mở đầu' : 'Bài ' + u.no}: ${esc(u.name)}</option>`).join('')}</select></label><label class="f">Tên bài<input type="text" id="bt" maxlength="60" lang="en" autocomplete="off"></label><label class="fx">Nội dung tiếng Anh<textarea id="bx" rows="7" maxlength="3000" lang="en" spellcheck="false"></textarea></label><div class="row"><button class="big" id="bs">Lưu bài đọc</button><button class="big alt" id="bd">Xoá bài này</button></div></section>
  <section class="box"><h2>Chấm phát âm</h2><label class="ck"><input type="checkbox" id="mc" ${S.mic ? 'checked' : ''}> Cho phép chấm khi bé đọc bài</label><p>Cần có mạng. Khi chấm, trình duyệt gửi giọng đọc của bé tới Google (Chrome) hoặc Apple (Safari) để nhận ra chữ. App không lưu giọng của bé. Máy có thể nghe nhầm giọng trẻ nhỏ.</p></section>
  <section class="box"><h2>Từ trong từng bài</h2><p>Chạm vào từ để bật hoặc tắt. Từ bị gạch sẽ không hiện trong bài học và trò chơi.</p>${UNITS.filter(u => !u.review).map(u => `<details><summary>${typeof u.no === 'number' ? 'Bài ' + u.no : u.no}: ${esc(u.name)} (sách trang ${u.page})</summary><div class="chips" lang="en">${u.words.map(w => `<button class="chip ${(S.off[u.id] || []).includes(w[0]) ? 'off' : ''}" data-u="${u.id}" data-w="${esc(w[0])}">${esc(w[0])}</button>`).join('')}</div></details>`).join('')}</section>
  <section class="box"><h2>Cài lên màn hình chính</h2><p>iPhone, iPad: mở bằng Safari, bấm nút Chia sẻ, chọn Thêm vào MH chính.</p><p>Android: mở bằng Chrome, bấm dấu ba chấm, chọn Thêm vào màn hình chính.</p></section>
  <section class="box"><h2>Nên biết</h2><p>Sao và tiến độ chỉ lưu trong máy này. Đổi máy hoặc xoá dữ liệu trình duyệt là mất. Giọng bé ghi âm ở mục Bé tập nói không được lưu và không gửi đi đâu.</p><p>Bài học theo thứ tự, từ vựng và mẫu câu của sách Family and Friends 1, dùng kèm sách. App làm riêng cho gia đình, không phải sản phẩm của Oxford University Press, và không có tranh, truyện, bài hát của sách. Các bài đọc được viết riêng cho app, chỉ theo chủ đề, từ vựng và mẫu câu trong mục lục sách.</p><button class="big alt" id="rs">Xoá hết sao, học lại từ đầu</button></section>`;
  $('#nm').oninput = e => { S.name = e.target.value.trim(); save(); };
  const vn = () => { const v = voice(); $('#vn').textContent = v ? 'Đang dùng: ' + v.name : 'Chưa thấy giọng tiếng Anh trên máy'; }; vn(); setTimeout(() => $('#vn') && vn(), 800);
  $('#ac').value = S.accent; $('#ac').onchange = e => { S.accent = e.target.value; save(); vn(); say('Hello!'); }; $('#rt').onchange = e => { S.rate = +e.target.value; save(); say('This is my teddy.'); }; $('#ts').onclick = () => say("Hello! What's this? It's a pen.");
  $$('.chip').forEach(b => b.onclick = () => { const a = S.off[b.dataset.u] ||= [], k = a.indexOf(b.dataset.w); if (k >= 0) a.splice(k, 1); else { if (a.length >= unit(b.dataset.u).words.length - 1) return toast('Mỗi bài cần giữ lại ít nhất một từ.'); a.push(b.dataset.w); } b.classList.toggle('off'); save(); });
  const bu = $('#bu'), load = () => { const b = S.doc[bu.value]; $('#bt').value = b?.t || ''; $('#bx').value = b?.x || ''; $('#bd').hidden = !b; };
  if (S.doc[want] || BAI_SACH[want]) { bu.value = want; setTimeout(() => $('#bk')?.scrollIntoView()); } load(); bu.onchange = load;
  $('#bs').onclick = () => { const x = $('#bx').value.trim(); if (!/[a-z]/i.test(x)) return toast('Bố mẹ gõ nội dung tiếng Anh trước nhé.'); S.doc[bu.value] = { t: $('#bt').value.trim(), x }; save(); load(); toast('Đã lưu. Bài nằm trong mục Nghe và đọc.'); };
  let sd = 0; $('#bd').onclick = e => { if (!sd++) { e.target.textContent = 'Bấm lần nữa để xoá'; setTimeout(() => { sd = 0; if (e.target.isConnected) e.target.textContent = 'Xoá bài này'; }, 4000); return; } sd = 0; e.target.textContent = 'Xoá bài này'; delete S.doc[bu.value]; if (S.stars[bu.value]) delete S.stars[bu.value].book; save(); load(); toast('Đã xoá. App dùng lại bài có sẵn.'); };
  $('#mc').onchange = e => { S.mic = e.target.checked ? 1 : 0; save(); };
  let sure = 0; $('#rs').onclick = e => { if (!sure++) { e.target.textContent = 'Bấm lần nữa để xoá, không lấy lại được'; setTimeout(() => { sure = 0; if (e.target.isConnected) e.target.textContent = 'Xoá hết sao, học lại từ đầu'; }, 4000); return; } S.stars = {}; S.letters = {}; S.trace = {}; S.last = ''; save(); parents(); toast('Đã xoá. Bé học lại từ đầu nhé.'); };
}

// ---- Dieu huong ----
let leave = null;
function render() {
  alive++; talk++; synth?.cancel(); if (leave) { leave(); leave = null; }
  const [a, b, c] = location.hash.replace(/^#\/?/, '').split('/'); document.body.classList.remove('play'); scrollTo(0, 0);
  const u = a === 'u' && unit(b);
  if (u && c && actsOf(u).includes(c)) PLAY[c](u); else if (u) unitPage(u); else if (a === 'abc' && STROKES[b] && LETTER_WORDS[b]) trace(b); else if (a === 'abc') abc(); else if (a === 'am' && SOUNDS.some(s => s.id === b)) soundGame(b); else if (a === 'bome') parents(b); else home();
  const tab = a === 'abc' || a === 'am' ? 'abc' : a === 'bome' ? 'bome' : '';
  $('#nav').innerHTML = [['', 'book', 'Bài học'], ['abc', 'pen', 'Chữ cái'], ['bome', 'people', 'Bố mẹ']].map(([h, i, t]) => `<a href="#/${h}" class="${tab === h ? 'on' : ''}" ${tab === h ? 'aria-current="page"' : ''}>${ic(i)}${t}</a>`).join('');
}
document.addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go); const s = e.target.closest('[data-say]'); if (s) say(s.dataset.say); });
addEventListener('hashchange', render); render();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
