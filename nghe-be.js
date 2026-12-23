// NGHE BE DOC: dung bo nhan giong noi co san cua trinh duyet (Chrome gui giong sang Google, Safari sang Apple).
// Chi bat khi bo me dong y (S.mic). Cham theo TU nghe duoc, khong phai cham tung am.
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let sr = null;
const NUMS = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty'.split(' ');
const SHORT = { "isn't": 'is not', "aren't": 'are not', "can't": 'can not', cannot: 'can not', "don't": 'do not', "doesn't": 'does not', "haven't": 'have not', "hasn't": 'has not', "i'm": 'i am', "let's": 'let us', lets: 'let us', its: 'it is', whats: 'what is', wheres: 'where is' };
// Tu dong am: may nghe ra tu nao trong nhom cung tinh la dung
const SAME = {}; ['sea see', 'two to too', 'four for', 'eye i', 'eyes ice', 'nose knows', 'hair hare', 'red read', 'blue blew', 'pear pair', 'bear bare', 'write right', 'one won', 'eight ate', 'meat meet', 'your youre', 'there their', 'mum mom', 'bye by', 'yogurt yoghurt', 'flour flower', 'colour color', 'sun son', 'tea t', 'yes yeah', 'grey gray', 'favourite favorite', 'an and'].forEach(g => { const w = g.split(' '); w.forEach(x => { SAME[x] = w[0]; }); });
const NAMES = new Set('anna ben kim tom sue max dan mia leo'.split(' ')), SOFT = new Set(['a', 'an', 'the']);
// Tach thanh cac tu don gian de so sanh
function toks(text) {
  return text.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\bt[- ]shirt/g, 'tshirt').replace(/\byoyo/g, 'yo yo').replace(/\d+/g, n => NUMS[n] || n).replace(/[^a-z' ]+/g, ' ').split(/\s+/).map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean)
    .flatMap(w => (SHORT[w] || w.replace(/^(what|it|he|she|who|where|there|that|here|how)'s$/, '$1 is').replace(/'re$/, ' are').replace(/'ve$/, ' have').replace(/'ll$/, ' will').replace(/'s$/, 's')).split(' ')).map(w => SAME[w] || w);
}
// words: cac tu tren man hinh; outs: cac cach may nghe duoc. Tra ve true / false cho tung tu
function score(words, outs) {
  const need = words.flatMap((w, i) => toks(w).map(t => ({ t, i }))), set = new Set(need.map(x => x.t)), good = words.map(() => false);
  const eq = (n, h) => n.t === h || (/'s\W*$/.test(words[n.i].replace(/\u2019/g, "'")) && n.t === h + 's');
  for (const out of outs) {
    const h = []; const raw = toks(out); for (let k = 0; k < raw.length; k++) { if (k + 1 < raw.length && set.has(raw[k] + raw[k + 1])) h.push(raw[k] + raw[++k]); else h.push(raw[k]); }
    const n = need.length, m = h.length, L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let x = n - 1; x >= 0; x--) for (let y = m - 1; y >= 0; y--) L[x][y] = eq(need[x], h[y]) ? 1 + L[x + 1][y + 1] : Math.max(L[x + 1][y], L[x][y + 1]);
    const hit = new Set(); let x = 0, y = 0; while (x < n && y < m) { if (eq(need[x], h[y])) { hit.add(x); x++; y++; } else if (L[x + 1][y] >= L[x][y + 1]) x++; else y++; }
    words.forEach((_, i) => { const mine = need.map((q, k) => [q, k]).filter(([q]) => q.i === i); if (mine.every(([, k]) => hit.has(k))) good[i] = true; });
  }
  // Ten rieng va a, an, the: may hay nghe sot nen khong bao do
  return words.map((w, i) => { const t = w.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/'s\W*$/, '').replace(/[^a-z]/g, ''); return good[i] || !t || NAMES.has(t) || SOFT.has(t); });
}
// Nghe mot lan. done(outs) tra ve true thi dung som. Ket qua: { outs, err }
function hear(done) {
  return new Promise(res => {
    const r = sr = new SR(); let outs = [], err = '', quiet, over = 0;
    const end = () => { if (over) return; over = 1; clearTimeout(quiet); clearTimeout(max); if (sr === r) sr = null; res({ outs, err }); };
    const stop = () => { try { r.stop(); } catch { /* da dung */ } setTimeout(end, 2500); };
    const max = setTimeout(stop, 20000); quiet = setTimeout(stop, 9000);
    r.lang = S.accent; r.continuous = true; r.interimResults = true; r.maxAlternatives = 4; r.finish = stop;
    r.onresult = e => {
      const rs = [...e.results]; outs = [0, 1, 2, 3].map(j => rs.map(x => x[Math.min(j, x.length - 1)].transcript).join(' ')).filter((x, k, a) => x.trim() && a.indexOf(x) === k);
      clearTimeout(quiet); if (outs.length && done(outs)) stop(); else quiet = setTimeout(stop, 2300);
    };
    r.onerror = e => { err = e.error; if (err !== 'no-speech' && err !== 'aborted') end(); }; r.onend = end;
    try { r.start(); } catch { err = 'start'; end(); }
  });
}
const HEAR_ERR = { 'not-allowed': 'Chưa được phép dùng micro. Bố mẹ cho phép micro trong cài đặt trình duyệt.', 'service-not-allowed': 'Máy chưa cho nhận giọng nói. Hãy mở app bằng Safari (iPhone) hoặc Chrome (Android).', network: 'Chấm phát âm cần có mạng.', 'audio-capture': 'Không tìm thấy micro.', 'language-not-supported': 'Máy này chưa nhận được giọng tiếng Anh.' };
const micAsk = () => new Promise(res => {
  const d = document.createElement('dialog'); d.className = 'ask-mic';
  d.innerHTML = `<h2>Bố mẹ đọc giúp bé</h2><p>Để chấm phát âm, trình duyệt sẽ gửi giọng đọc của bé tới dịch vụ nhận giọng nói của hãng (Google với Chrome, Apple với Safari). App không lưu giọng của bé.</p><p>Máy có thể nghe nhầm giọng trẻ nhỏ, chữ đỏ chỉ để bé luyện thêm. Có thể tắt ở mục Bố mẹ.</p><div class="row"><button class="big alt" value="0">Để sau</button><button class="big" value="1">Đồng ý, bật micro</button></div>`;
  document.body.append(d); d.querySelectorAll('button').forEach(b => b.onclick = () => d.close(b.value)); d.onclose = () => { d.remove(); if (d.returnValue === '1') { S.mic = 1; save(); } res(d.returnValue === '1'); }; d.showModal();
});