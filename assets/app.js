/* Mesin situs Ilmu Material: routing hash, sidebar, kuis, flashcard, glosarium, kalkulator, generator soal hitungan */
{
const P = window.PAGES || [], QZ = window.QZ || {}, FC = window.FC || {}, GL = window.GL || [];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {get(k, d) {try {const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v)} catch (e) {return d}}, set(k, v) {try {localStorage.setItem(k, JSON.stringify(v))} catch (e) {}}};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
let cur = null;

/* ---------- navigasi ---------- */
const tabs = $('#tabs');
{let g0 = ''; tabs.innerHTML = P.filter(p => !p.hidden).map(p => {const g = p.g || ''; const lab = g && g !== g0 ? `<span class="grp grp-${g.toLowerCase()}">${g}</span>` : ''; g0 = g; return lab + `<a href="#${p.id}" data-id="${p.id}" style="--c:${p.color}">${p.label}</a>`}).join('');}

function render(id, anchor) {
  const p = P.find(x => x.id === id) || P[0];
  if (cur !== p.id) {
    cur = p.id;
    document.documentElement.style.setProperty('--acc', p.color);
    $('#main').innerHTML = p.html;
    $$('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.id === p.id));
    const on = $('#tabs a.on'); if (on) on.scrollIntoView({block: 'nearest', inline: 'center'});
    const hs = $$('#main .sec');
    $('#side').innerHTML = hs.length ? '<b>Daftar isi</b>' + hs.map(h => `<a href="#${h.id}">${esc(h.dataset.t || h.querySelector('h2')?.textContent || h.id)}</a>`).join('') : '';
    $('#side').style.display = hs.length ? '' : 'none';
    document.title = (p.title || p.label) + ' · Ilmu Material';
    init($('#main'));
  }
  if (anchor) {const el = document.getElementById(anchor); if (el) el.scrollIntoView(); }
  else window.scrollTo(0, 0);
}
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h) return render(P[0].id);
  if (P.some(p => p.id === h)) return render(h);
  const p = P.find(x => x.html.includes(`id="${h}"`));
  if (p) return render(p.id, h);
  render(P[0].id);
}
addEventListener('hashchange', route);

/* sorot daftar isi */
addEventListener('scroll', () => {
  const hs = $$('#main .sec'); let act = null;
  for (const h of hs) if (h.getBoundingClientRect().top < 140) act = h.id;
  $$('#side a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + act));
}, {passive: true});

/* ---------- pencarian global ---------- */
const idx = [];
P.forEach(p => {
  const d = document.createElement('div'); d.innerHTML = p.html;
  d.querySelectorAll('.sec').forEach(s => idx.push({page: p, id: s.id, t: s.dataset.t || s.querySelector('h2')?.textContent || '', txt: s.textContent.toLowerCase()}));
});
const sr = $('#srch'), box = $('#srchres');
sr.addEventListener('input', () => {
  const v = sr.value.trim().toLowerCase();
  if (v.length < 3) {box.style.display = 'none'; return}
  const hits = idx.filter(x => x.txt.includes(v)).slice(0, 25);
  const g = GL.filter(x => (x[0] + ' ' + x[1]).toLowerCase().includes(v)).slice(0, 8);
  box.innerHTML = (hits.map(x => `<a href="#${x.id}">${esc(x.t)}<small>${esc(x.page.label)}</small></a>`).join('') +
    g.map(x => `<a href="#glosarium">${esc(x[0])}<small>Glosarium: ${esc(x[1].slice(0, 90))}…</small></a>`).join('')) || '<a>Tidak ada hasil</a>';
  box.style.display = 'block';
});
document.addEventListener('click', e => {if (!box.contains(e.target) && e.target !== sr) box.style.display = 'none'});
box.addEventListener('click', () => {box.style.display = 'none'; sr.value = ''});

/* ---------- komponen ---------- */
function init(root) {
  $$('[data-quiz]', root).forEach(quiz);
  $$('[data-fc]', root).forEach(flash);
  $$('[data-gloss]', root).forEach(gloss);
  $$('[data-calc]', root).forEach(calc);
  $$('[data-gen]', root).forEach(gen);
  $$('table.stack', root).forEach(t => {const hs = [...t.querySelectorAll('thead th')].map(th => th.textContent); t.querySelectorAll('tbody tr').forEach(tr => {let i = 0; [...tr.cells].forEach(td => {if (!td.dataset.l) td.dataset.l = hs[i] || ''; i += td.colSpan || 1})})});
  $$('.done-chk input', root).forEach(c => {
    const k = 'im-done-' + c.dataset.k; c.checked = store.get(k, false);
    c.addEventListener('change', () => {store.set(k, c.checked); progress()});
  });
  progress();
}
function progress() {
  const all = []; P.forEach(p => {const m = p.html.match(/data-k="[^"]+"/g); if (m) all.push(...m.map(s => s.slice(8, -1)))});
  const done = all.filter(k => store.get('im-done-' + k, false)).length;
  $$('.prog.me i').forEach(i => i.style.width = (all.length ? done / all.length * 100 : 0) + '%');
  $$('.progtxt').forEach(t => t.textContent = `${done} dari ${all.length} bab ditandai paham`);
}

/* kuis */
function quiz(el) {
  const id = el.dataset.quiz, data = QZ[id]; if (!data) {el.textContent = 'Kuis belum tersedia'; return}
  data.forEach(q => {
    if (q._m || !Array.isArray(q.o) || typeof q.a !== 'number') return;
    q._m = 1; let h = 11; for (const c of q.q) h = (h * 31 + c.charCodeAt(0)) % 2147483647;
    const ans0 = q.o[q.a], o = q.o.slice();
    for (let i = o.length - 1; i > 0; i--) {h = (h * 16807) % 2147483647; const j = h % (i + 1); [o[i], o[j]] = [o[j], o[i]]}
    q.o = o; q.a = o.indexOf(ans0);
  });
  let order = data.map((_, i) => i);
  const saved = store.get('im-q-' + id, {});
  const tagsOf = q => q.t ? q.t.split(',').map(t => t.trim()) : [];
  const tags = [...new Set(data.flatMap(tagsOf))]; let tf = '';
  el.classList.add('quiz');
  const draw = () => {
    el.innerHTML = `<div class="qbar"><button class="btn f" data-a="shuf">Acak urutan</button><button class="btn" data-a="rev">Tampilkan semua pembahasan</button><button class="btn" data-a="reset">Ulangi</button>${tags.length > 1 ? `<select class="tf" aria-label="Saring per topik"><option value="">Semua topik</option>${tags.map(t => `<option${t === tf ? ' selected' : ''}>${t}</option>`).join('')}</select>` : ''}<span class="score"></span></div>` +
      order.filter(i => !tf || tagsOf(data[i]).includes(tf)).map((i, n) => {
        const q = data[i], opts = q.o || ['Benar', 'Salah'];
        return `<div class="q" data-i="${i}"><div class="qt"><b class="no">${q.no || n + 1}</b>${q.t ? q.t.split(',').map(t => `<span class="tag">${t.trim()}</span>`).join('') : ''}${q.d ? '<span class="tag dbt">perlu dicermati</span>' : ''}<div>${q.q}</div></div>${q.img || ''}
        <div class="opts">${opts.map((o, j) => `<button class="opt" data-j="${j}">${String.fromCharCode(65 + j)}. ${o}</button>`).join('')}</div>
        <div class="exp"><span class="k">Jawaban: ${ans(q, opts)}</span><div>${q.e || ''}</div>${q.d ? `<span class="dbtn"><b>Catatan:</b> ${q.d}</span>` : ''}</div></div>`;
      }).join('');
    $$('.q', el).forEach(qe => {const i = +qe.dataset.i; if (saved[i] != null) mark(qe, i, saved[i], false)});
    score();
  };
  const ok = (q, j) => Array.isArray(q.a) ? q.a.includes(j) : (typeof q.a === 'boolean' ? (q.a ? 0 : 1) === j : q.a === j);
  function ans(q, opts) {
    if (typeof q.a === 'boolean') return q.a ? 'A. Benar' : 'B. Salah';
    const arr = Array.isArray(q.a) ? q.a : [q.a];
    return arr.map(j => String.fromCharCode(65 + j) + '. ' + opts[j]).join(' / ');
  }
  function mark(qe, i, j, save = true) {
    const q = data[i]; qe.classList.add('done');
    $$('.opt', qe).forEach(b => {const k = +b.dataset.j; if (ok(q, k)) b.classList.add('ok'); else if (k === j) b.classList.add('no')});
    if (save) {saved[i] = j; store.set('im-q-' + id, saved)}
  }
  function score() {
    const n = Object.keys(saved).length, c = Object.entries(saved).filter(([i, j]) => data[i] && ok(data[i], j)).length;
    $('.score', el).textContent = `Skor ${c}/${n} dijawab · total ${data.length} soal`;
  }
  el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('opt')) {const qe = b.closest('.q'), i = +qe.dataset.i; if (qe.classList.contains('done')) return; mark(qe, i, +b.dataset.j); score(); return}
    if (b.dataset.a === 'shuf') {order.sort(() => Math.random() - .5); draw()}
    if (b.dataset.a === 'rev') {el.classList.toggle('reveal'); b.textContent = el.classList.contains('reveal') ? 'Sembunyikan pembahasan' : 'Tampilkan semua pembahasan'}
    if (b.dataset.a === 'reset') {for (const k in saved) delete saved[k]; store.set('im-q-' + id, saved); order = data.map((_, i) => i); draw()}
  });
  el.addEventListener('change', e => {if (e.target.classList.contains('tf')) {tf = e.target.value; draw()}});
  draw();
}

/* flashcard */
function flash(el) {
  const d = FC[el.dataset.fc] || [];
  el.classList.add('fc');
  el.innerHTML = `<p class="fchint">Klik kartu untuk membalik.</p>` + d.map(([a, b]) => `<div class="fcard" role="button" tabindex="0" data-a="${esc(a)}" data-b="${esc(b)}">${a}</div>`).join('');
  el.addEventListener('click', e => {const c = e.target.closest('.fcard'); if (!c) return; const f = c.classList.toggle('flip'); c.innerHTML = f ? c.dataset.b : c.dataset.a});
  el.addEventListener('keydown', e => {if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('fcard')) {e.preventDefault(); e.target.click()}});
}

/* glosarium */
function gloss(el) {
  const cats = [...new Set(GL.map(g => g[2]))];
  el.innerHTML = `<div class="calc" style="grid-template-columns:2fr 1fr"><div><label for="gq">Cari istilah</label><input id="gq" placeholder="contoh: anil, termoset, piezoelektrik"></div><div><label for="gc">Kelompok</label><select id="gc"><option value="">Semua (${GL.length})</option>${cats.map(c => `<option>${c}</option>`).join('')}</select></div></div><div class="tw"><table class="stack"><thead><tr><th>Istilah</th><th>Arti sederhana</th><th>Bab</th></tr></thead><tbody></tbody></table></div>`;
  const tb = $('tbody', el), q = $('#gq', el), c = $('#gc', el);
  const f = () => {const v = q.value.toLowerCase(), cc = c.value;
    const r = GL.filter(g => (!cc || g[2] === cc) && (g[0] + ' ' + g[1]).toLowerCase().includes(v)).sort((a, b) => a[0].localeCompare(b[0], 'id'));
    tb.innerHTML = r.map(g => `<tr><td data-l="Istilah"><b>${g[0]}</b></td><td data-l="Arti">${g[1]}</td><td data-l="Bab">${g[2]}</td></tr>`).join('') || '<tr><td colspan="3">Tidak ditemukan</td></tr>'};
  q.addEventListener('input', f); c.addEventListener('change', f); f();
}

/* ---------- format angka ---------- */
const sci = (x, d = 2) => {if (!isFinite(x)) return '–'; if (x === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(x))); if (e >= -3 && e < 5) return x.toLocaleString('id-ID', {maximumSignificantDigits: 5}); const m = x / 10 ** e; return `${m.toFixed(d).replace('.', ',')} × 10<sup>${e}</sup>`};
const fx = (x, d = 2) => (+x).toLocaleString('id-ID', {minimumFractionDigits: 0, maximumFractionDigits: d});
const num = v => parseFloat(String(v).replace(',', '.'));
const SIG = 5.67e-8, FAR = 96485;
/* ---------- helper UTS: kisi kubik & indeks Miller ---------- */
const KISI = {
  SC: {n: 1, nt: '8 × 1/8', cn: 6, a: r => 2 * r, at: 'a = 2R', d: a => a, dt: 'a'},
  BCC: {n: 2, nt: '8 × 1/8 + 1', cn: 8, a: r => 4 * r / Math.sqrt(3), at: '4R = a√3 (diagonal ruang)', d: a => Math.sqrt(3) * a / 2, dt: '√3 a / 2'},
  FCC: {n: 4, nt: '8 × 1/8 + 6 × 1/2', cn: 12, a: r => 2 * Math.sqrt(2) * r, at: '4R = a√2 (diagonal muka)', d: a => Math.sqrt(2) * a / 2, dt: '√2 a / 2'}
};
const gcd = (a, b) => {a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1};
const frac = t => {t = String(t).trim().replace(',', '.').replace(/\s/g, ''); if (/^(\u221e|inf|~|tak)/i.test(t)) return null;
  let m = t.match(/^(-?\d+)\/(\d+)$/); if (m) return [+m[1], +m[2]];
  const x = parseFloat(t); if (isNaN(x)) return 'x'; for (let d = 1; d <= 1000; d++) {const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return [n, d]} return 'x'};
const fs = f => f === null ? '\u221e' : f[1] === 1 ? String(f[0]) : `${f[0]}/${f[1]}`;
function millerOf(arr) {const F = arr.map(frac); if (F.some(f => f === 'x' || (f && f[0] === 0)) || F.every(f => f === null)) return null;
  const rec = F.map(f => f === null ? [0, 1] : [f[1] * Math.sign(f[0]), Math.abs(f[0])]);
  const L = rec.reduce((l, r) => l * r[1] / gcd(l, r[1]), 1), ints = rec.map(r => r[0] * L / r[1]), g = ints.reduce((a, b) => gcd(a, b));
  return {raw: F.map(fs), rec: rec.map(r => r[1] === 1 ? String(r[0]) : `${r[0]}/${r[1]}`), L: L / g === 1 ? 1 : L / g, hkl: ints.map(v => v / g)}}
const bar = n => n < 0 ? `<span class="ov">${-n}</span>` : String(n);


/* ---------- kalkulator ---------- */
const SKALA = {C: [0, 100, '°C'], R: [0, 80, '°R'], F: [32, 212, '°F'], K: [273, 373, 'K']};
const POL = {PE: [28, 'Polietilena (C₂H₄)'], PP: [42, 'Polipropilena (C₃H₆)'], PVC: [62.5, 'PVC (C₂H₃Cl)'], PS: [104, 'Polistirena (C₈H₈)'], PTFE: [100, 'Teflon/PTFE (C₂F₄)'], PMMA: [100, 'PMMA/akrilik (C₅H₈O₂)']};
const CALC = {
  suhu: {t: 'Konversi suhu (°C, °R, °F, K)', f: [['x', 'Nilai suhu', 30], ['s', 'Skala asal', 'C', [['C', 'Celsius (°C)'], ['R', 'Reamur (°R)'], ['F', 'Fahrenheit (°F)'], ['K', 'Kelvin (K)']]]],
    run: ({x, s}) => {const [t0, ta] = SKALA[s], r = (x - t0) / (ta - t0);
      const out = Object.entries(SKALA).map(([k, [a, b, u]]) => `${fx(a + r * (b - a))} ${u}`);
      return {big: out.join(' = '), steps: [`Rumus slide: (T − T₀) ÷ (Tₐ − T₀) sama untuk semua skala. T₀ = titik beku air, Tₐ = titik didih air.`, `Skala asal ${s}: (${fx(x)} − ${t0}) ÷ (${ta} − ${t0}) = ${fx(r, 4)}`, `Lalu tiap skala: T = T₀ + ${fx(r, 4)} × (Tₐ − T₀)`, `Cek cepat: C : R : (F − 32) : (K − 273) = 5 : 4 : 9 : 5`]}}},
  muai: {t: 'Pemuaian panjang, luas, volume', f: [['j', 'Jenis pemuaian', '1', [['1', 'Panjang (α)'], ['2', 'Luas (β = 2α)'], ['3', 'Volume (γ = 3α)']]], ['x0', 'Ukuran awal (m, m² atau m³)', 25], ['a', 'Koefisien muai panjang α (× 10⁻⁶ /°C)', 12], ['dt', 'Perubahan suhu ΔT (°C)', 30]],
    run: ({j, x0, a, dt}) => {const k = +j, co = k * a * 1e-6, dx = x0 * co * dt, nm = ['', 'ΔL = L₀ α ΔT', 'ΔA = A₀ β ΔT', 'ΔV = V₀ γ ΔT'][k], un = ['', 'm', 'm²', 'm³'][k];
      return {big: `Δ = ${sci(dx, 3)} ${un}`, steps: [`Rumus: ${nm}${k > 1 ? `, dengan koefisien = ${k} × α` : ''}`, `Koefisien dipakai = ${k} × ${fx(a)} × 10⁻⁶ = ${sci(co, 3)} /°C`, `Δ = ${fx(x0)} × ${sci(co, 3)} × ${fx(dt)} = ${sci(dx, 3)} ${un}${k === 1 ? ` = ${fx(dx * 1000, 2)} mm` : ''}`, `Ukuran akhir = ${fx(x0)} + ${sci(dx, 3)} = ${fx(x0 + dx, 6)} ${un}`]}}},
  kalor: {t: 'Kalor untuk menaikkan suhu (Q = m c ΔT)', f: [['m', 'Massa m (gram)', 500], ['c', 'Kalor jenis c (kal/g°C)', 1], ['dt', 'Perubahan suhu ΔT (°C)', 40]],
    run: ({m, c, dt}) => {const q = m * c * dt; return {big: `Q = ${sci(q)} kal`, steps: [`Q = m × c × ΔT = ${fx(m)} × ${fx(c, 3)} × ${fx(dt)} = ${sci(q)} kal`, `Dalam joule: × 4,186 = ${sci(q * 4.186)} J`, `Kapasitas kalor C = m × c = ${sci(m * c)} kal/°C`, 'Air c = 1; es 0,5; aluminium 0,22; besi 0,11; tembaga 0,093 kal/g°C']}}},
  fasa: {t: 'Es → air → uap (kalor total dengan perubahan wujud)', f: [['m', 'Massa (gram)', 100], ['t1', 'Suhu awal (°C)', -10], ['t2', 'Suhu akhir (°C)', 100], ['uap', 'Wujud akhir di 100 °C', '0', [['0', 'Masih air (belum menguap)'], ['1', 'Sudah jadi uap semua']]], ['lv', 'Kalor uap air dipakai', '540', [['540', '540 kal/g (buku umum)'], ['530', '530 kal/g (angka slide)']]]],
    run: ({m, t1, t2, uap, lv}) => {
      const lo = Math.min(t1, t2), hi = Math.max(t1, t2), st = [], L = +lv; let q = 0;
      const pr = v => v < 0 ? `(${fx(v)})` : fx(v), seg = (a, b, c, nama) => {const x = Math.max(lo, a), y = Math.min(hi, b); if (y > x) {const v = m * c * (y - x); q += v; st.push(`${nama}: ${fx(m)} × ${fx(c)} × (${pr(y)} − ${pr(x)}) = ${sci(v)} kal`)}};
      seg(-1e9, 0, 0.5, 'Es naik suhu (c es 0,5)');
      if (lo < 0 && hi >= 0 || lo === 0 && hi > 0) {const v = m * 80; q += v; st.push(`Es melebur di 0 °C: Q = m L = ${fx(m)} × 80 = ${sci(v)} kal`)}
      seg(0, 100, 1, 'Air naik suhu (c air 1)');
      if (hi > 100 || (hi === 100 && uap === '1')) {const v = m * L; q += v; st.push(`Air menguap di 100 °C: Q = m L = ${fx(m)} × ${L} = ${sci(v)} kal`)}
      seg(100, 1e9, 0.48, 'Uap naik suhu (c uap 0,48)');
      st.push(`Total = ${sci(q)} kal = ${sci(q * 4.186)} J (${t2 >= t1 ? 'diserap' : 'dilepas'})`);
      return {big: `${sci(q)} kal`, steps: st}}},
  konduksi: {t: 'Konduksi lewat dinding (H = k A ΔT / L)', f: [['k', 'Konduktivitas k (W/m·K)', 0.8], ['a', 'Luas A (m²)', 10], ['dt', 'Beda suhu ΔT (°C)', 8], ['l', 'Tebal L (m)', 0.15]],
    run: ({k, a, dt, l}) => {const h = k * a * dt / l; return {big: `H = ${sci(h)} W`, steps: [`H = k × A × ΔT ÷ L = ${fx(k, 3)} × ${fx(a)} × ${fx(dt)} ÷ ${fx(l, 3)}`, `= ${sci(h)} watt (joule per detik)`, `Selama 1 jam = ${sci(h * 3600 / 1000)} kJ = ${fx(h / 1000, 3)} kWh`, 'Makin kecil k atau makin tebal L, makin sedikit panas yang lewat (prinsip isolasi).']}}},
  radiasi: {t: 'Radiasi Stefan-Boltzmann (P = e σ A T⁴)', f: [['e', 'Emisivitas e (0–1)', 0.9], ['a', 'Luas permukaan A (m²)', 1], ['t', 'Suhu benda (°C)', 60], ['ts', 'Suhu sekitar (°C), isi sama dengan suhu benda bila tidak perlu', 30]],
    run: ({e, a, t, ts}) => {const T = t + 273, Ts = ts + 273, p = e * SIG * a * T ** 4, pn = e * SIG * a * (T ** 4 - Ts ** 4);
      return {big: `P = ${sci(p)} W`, steps: [`Ubah ke kelvin: T = ${fx(t)} + 273 = ${fx(T)} K`, `P = e σ A T⁴ = ${fx(e, 3)} × 5,67 × 10⁻⁸ × ${fx(a)} × ${fx(T)}⁴ = ${sci(p)} W`, `Radiasi bersih (pengayaan) = e σ A (T⁴ − T_sekitar⁴) dengan T_sekitar = ${fx(Ts)} K → ${sci(pn)} W`, 'Suhu dipangkatkan 4: suhu (K) naik 2× → daya naik 16×.']}}},
  tegangan: {t: 'Tegangan termal & risiko kejut termal (σ = E α ΔT)', f: [['e', 'Modulus elastisitas E (GPa)', 30], ['a', 'α (× 10⁻⁶ /°C)', 10], ['dt', 'ΔT (°C)', 40], ['s', 'Kekuatan tarik material (MPa)', 3]],
    run: ({e, a, dt, s}) => {const sg = e * 1e3 * a * 1e-6 * dt; return {big: `σ = ${fx(sg, 2)} MPa`, steps: [`σ = E × α × ΔT = ${fx(e)} × 10³ MPa × ${fx(a)} × 10⁻⁶ × ${fx(dt)}`, `= ${fx(sg, 2)} MPa (untuk benda yang tidak bebas memuai)`, sg > s ? `${fx(sg, 2)} > ${fx(s)} MPa → tegangan melebihi kekuatan tarik → RETAK (kejut termal)` : `${fx(sg, 2)} ≤ ${fx(s)} MPa → masih aman`, 'Pemicu kejut termal: α tinggi, k rendah, E tinggi.']}}},
  bunyi: {t: 'Kecepatan rambat bunyi di padatan (v = √(E/ρ))', f: [['e', 'Modulus elastisitas E (GPa)', 200], ['r', 'Massa jenis ρ (kg/m³)', 7850], ['d', 'Jarak tempuh (m)', 100]],
    run: ({e, r, d}) => {const v = Math.sqrt(e * 1e9 / r); return {big: `v = ${fx(v, 0)} m/s`, steps: [`E = ${fx(e)} GPa = ${sci(e * 1e9)} Pa`, `v = √(E ÷ ρ) = √(${sci(e * 1e9)} ÷ ${fx(r)}) = ${fx(v, 0)} m/s`, `Waktu tempuh ${fx(d)} m = ${fx(d)} ÷ ${fx(v, 0)} = ${sci(d / v, 3)} s (di udara 343 m/s: ${sci(d / 343, 3)} s)`, 'Kaku (E besar) → cepat. Berat (ρ besar) → lambat.']}}},
  apung: {t: 'Archimedes: berapa bagian benda yang tercelup?', f: [['rb', 'Massa jenis benda (kg/m³)', 917], ['rf', 'Massa jenis fluida (kg/m³)', 1025]],
    run: ({rb, rf}) => {const fr = rb / rf; return {big: fr < 1 ? `${fx(fr * 100, 1)}% tercelup` : fr === 1 ? 'Melayang' : 'Tenggelam', steps: [`Rumus slide: V tercelup ÷ V benda = ρ benda ÷ ρ fluida`, `= ${fx(rb)} ÷ ${fx(rf)} = ${fx(fr, 4)}`, fr < 1 ? `Benda terapung, ${fx(fr * 100, 1)}% di bawah permukaan dan ${fx(100 - fr * 100, 1)}% muncul` : fr === 1 ? 'ρ benda = ρ fluida → melayang' : 'ρ benda > ρ fluida → tenggelam']}}},
  korosi: {t: 'Laju korosi hukum Faraday (R = I / nFA)', f: [['i', 'Arus korosi I (mA)', 2], ['n', 'Valensi n (Fe → Fe²⁺: 2)', 2], ['a', 'Luas permukaan A (cm²)', 10], ['m', 'Massa molar logam (g/mol), Fe = 55,85', 55.85]],
    run: ({i, n, a, m}) => {const I = i / 1000, A = a / 1e4, r = I / (n * FAR * A), g = r * m * 86400;
      return {big: `R = ${sci(r)} mol/(m²·s)`, steps: [`I = ${fx(i)} mA = ${sci(I)} A; A = ${fx(a)} cm² = ${sci(A)} m²; F = 96.485 C/mol`, `R = I ÷ (n F A) = ${sci(I)} ÷ (${fx(n)} × 96.485 × ${sci(A)}) = ${sci(r)} mol/(m²·s)`, `Kehilangan massa = R × M × 86.400 detik = ${sci(g)} g/(m²·hari)`, 'Arus korosi makin besar → logam makin cepat habis.']}}},
  dp: {t: 'Derajat polimerisasi (DP = Mn / m)', f: [['mn', 'Berat molekul rata-rata Mn (g/mol)', 28000], ['p', 'Jenis polimer', 'PE', Object.entries(POL).map(([k, v]) => [k, v[1]])]],
    run: ({mn, p}) => {const m = POL[p][0], d = mn / m; return {big: `DP = ${fx(d, 0)}`, steps: [`Unit ulang ${POL[p][1]} punya m = ${fx(m, 1)} g/mol`, `DP = Mn ÷ m = ${fx(mn)} ÷ ${fx(m, 1)} = ${fx(d, 1)}`, `Artinya rata-rata satu rantai berisi ±${fx(d, 0)} unit monomer`, 'DP tinggi = high polymer; DP rendah = oligomer.']}}},
  mnmw: {t: 'Mn dan Mw dari tiga kelompok rantai', f: [['n1', 'Jumlah rantai kelompok 1', 10], ['m1', 'Berat molekul kelompok 1 (g/mol)', 10000], ['n2', 'Jumlah rantai kelompok 2', 20], ['m2', 'Berat molekul kelompok 2 (g/mol)', 20000], ['n3', 'Jumlah rantai kelompok 3', 10], ['m3', 'Berat molekul kelompok 3 (g/mol)', 40000]],
    run: ({n1, m1, n2, m2, n3, m3}) => {const N = n1 + n2 + n3, W = n1 * m1 + n2 * m2 + n3 * m3, mn = W / N, mw = (n1 * m1 ** 2 + n2 * m2 ** 2 + n3 * m3 ** 2) / W;
      return {big: `Mn = ${fx(mn, 0)}; Mw = ${fx(mw, 0)}`, steps: [`Fraksi jumlah xᵢ = Nᵢ ÷ ${fx(N)} → ${[n1, n2, n3].map(v => fx(v / N, 3)).join(' ; ')}`, `Mn = Σ xᵢ Mᵢ = ${fx(mn, 0)} g/mol`, `Fraksi berat wᵢ = NᵢMᵢ ÷ ${fx(W)} → ${[n1 * m1, n2 * m2, n3 * m3].map(v => fx(v / W, 3)).join(' ; ')}`, `Mw = Σ wᵢ Mᵢ = ${fx(mw, 0)} g/mol`, `Indeks polidispersitas Mw/Mn = ${fx(mw / mn, 3)} (selalu ≥ 1, pengayaan)`]}}},
  nano: {t: 'Luas permukaan saat kubus dipotong kecil-kecil', f: [['l', 'Sisi kubus awal (cm)', 1], ['a', 'Sisi partikel hasil potongan (nm)', 10]],
    run: ({l, a}) => {const ac = a * 1e-7, k = l / ac, n = k ** 3, A0 = 6 * l * l, A1 = n * 6 * ac * ac;
      return {big: `${sci(k)}× lebih luas`, steps: [`Sisi partikel = ${fx(a)} nm = ${sci(ac)} cm`, `Jumlah partikel = (${fx(l)} ÷ ${sci(ac)})³ = ${sci(n)}`, `Luas awal = 6 × ${fx(l)}² = ${sci(A0)} cm²; luas total baru = ${sci(A1)} cm² = ${sci(A1 / 1e4)} m²`, `Perbandingan = sisi awal ÷ sisi partikel = ${sci(k)} kali. Inilah alasan katalis nano jauh lebih efisien.`]}}},
  komposit: {t: 'Aturan campuran komposit serat (pengayaan)', f: [['ef', 'Modulus serat Ef (GPa)', 230], ['vf', 'Fraksi volume serat Vf (%)', 60], ['em', 'Modulus matriks Em (GPa)', 3.5]],
    run: ({ef, vf, em}) => {const v = vf / 100, up = ef * v + em * (1 - v), lo = 1 / (v / ef + (1 - v) / em);
      return {big: `E sejajar serat = ${fx(up, 1)} GPa`, steps: [`Beban sejajar serat (isostrain): E = Ef Vf + Em Vm = ${fx(ef)} × ${fx(v, 2)} + ${fx(em)} × ${fx(1 - v, 2)} = ${fx(up, 1)} GPa`, `Beban tegak lurus serat (isostress): 1/E = Vf/Ef + Vm/Em → E = ${fx(lo, 2)} GPa`, 'Komposit serat sangat kuat searah serat dan jauh lebih lemah di arah melintang.']}}}
,
  kisi: {t: 'Kisi kubik SC / BCC / FCC: dari jari-jari atom ke a, APF, dan massa jenis', f: [['s', 'Jenis struktur', 'FCC', [['SC', 'SC (kubus sederhana)'], ['BCC', 'BCC (kubus pusat badan)'], ['FCC', 'FCC (kubus pusat muka)']]], ['r', 'Jari-jari atom R (nm)', 0.128], ['m', 'Massa atom relatif M (g/mol), contoh Cu = 63,55', 63.55]],
    run: ({s, r, m}) => {const K = KISI[s], a = K.a(r), n = K.n, apf = n * 4 / 3 * Math.PI * r ** 3 / a ** 3, rho = n * m / (6.022e23 * (a * 1e-7) ** 3);
      return {big: `a = ${fx(a, 4)} nm · ρ = ${fx(rho, 2)} g/cm³`, steps: [`${s}: atom per sel n = ${K.nt} = ${n}; bilangan koordinasi = ${K.cn}`, `Hubungan rusuk dan jari-jari: ${K.at} → a = ${fx(a, 4)} nm`, `Volume sel = a³ = ${sci(a ** 3, 3)} nm³ = ${sci((a * 1e-7) ** 3, 3)} cm³`, `APF = n × (4/3)πR³ ÷ a³ = ${fx(apf, 4)} (≈ ${fx(apf * 100, 2)}% ruang terisi atom)`, `ρ = n × M ÷ (N_A × a³) = ${n} × ${fx(m, 2)} ÷ (6,022 × 10²³ × ${sci((a * 1e-7) ** 3, 3)}) = ${fx(rho, 2)} g/cm³`, `Jarak tetangga terdekat = ${K.dt} = ${fx(K.d(a), 4)} nm`]}}},
  miller: {t: 'Indeks Miller dari titik potong (tulis 1/2, 2/3, -1, atau ∞)', f: [['x', 'Titik potong sumbu a (x)', '1/4', 'text'], ['y', 'Titik potong sumbu b (y)', '2/3', 'text'], ['z', 'Titik potong sumbu c (z)', '1/2', 'text']],
    run: ({x, y, z}) => {const r = millerOf([x, y, z]); if (!r) return {big: 'Cek isian', steps: ['Isi pecahan (1/2), bilangan (2, -1), atau ∞ / inf untuk sumbu yang sejajar bidang. Titik potong 0 tidak boleh: geser titik asal dulu.']};
      return {big: `(${r.hkl.map(bar).join(' ')})`, steps: [`Langkah 1, titik potong: ${r.raw.join(', ')}`, `Langkah 2, dibalik (resiprok): ${r.rec.join(', ')} (∞ dibalik jadi 0)`, `Langkah 3, kalikan ${r.L} agar jadi bilangan bulat terkecil: ${r.hkl.join(', ')}`, `Hasil: (${r.hkl.map(bar).join(' ')}). Angka negatif ditulis dengan garis di atasnya.`]}}},
  tarik: {t: 'Uji tarik: UTS, perpanjangan, dan reduksi penampang', f: [['f', 'Beban maksimum F maks (N)', 20000], ['a0', 'Luas penampang awal A₀ (mm²)', 50], ['l0', 'Panjang ukur awal L₀ (mm)', 50], ['lf', 'Panjang ukur setelah patah L_f (mm)', 62], ['af', 'Luas penampang setelah patah A_f (mm²)', 30]],
    run: ({f, a0, l0, lf, af}) => {const u = f / a0, e = (lf - l0) / l0 * 100, ra = (a0 - af) / a0 * 100;
      return {big: `UTS = ${fx(u, 1)} MPa`, steps: [`UTS = F maks ÷ A₀ = ${fx(f)} N ÷ ${fx(a0)} mm² = ${fx(u, 1)} N/mm² = ${fx(u, 1)} MPa`, `Perpanjangan ε = (L_f − L₀) ÷ L₀ × 100% = (${fx(lf)} − ${fx(l0)}) ÷ ${fx(l0)} × 100% = ${fx(e, 1)}%`, `Reduksi penampang R = (A₀ − A_f) ÷ A₀ × 100% = (${fx(a0)} − ${fx(af)}) ÷ ${fx(a0)} × 100% = ${fx(ra, 1)}%`, e > 5 ? 'Perpanjangan di atas ±5% → bahan cenderung ULET (ada necking)' : 'Perpanjangan kecil (≤ ±5%) → bahan cenderung GETAS']}}},
  modulus: {t: 'Modulus Young & modulus kelentingan (E = σ/ε, Ur = σy²/2E)', f: [['s', 'Tegangan di daerah elastis σ (MPa)', 250], ['e', 'Regangan pada tegangan itu ε (%)', 0.125]],
    run: ({s, e}) => {const E = s / (e / 100), ur = s * s / (2 * E);
      return {big: `E = ${fx(E / 1000, 1)} GPa`, steps: [`ε = ${fx(e, 4)}% = ${sci(e / 100, 3)} (tanpa satuan)`, `E = σ ÷ ε = ${fx(s)} ÷ ${sci(e / 100, 3)} = ${fx(E, 0)} MPa = ${fx(E / 1000, 1)} GPa`, `Bila ${fx(s)} MPa adalah tegangan luluh: Ur = σy² ÷ (2E) = ${fx(s)}² ÷ (2 × ${fx(E, 0)}) = ${fx(ur, 3)} MJ/m³ (luas segitiga daerah elastis)`, 'Pembanding: baja ±200 GPa, aluminium ±70 GPa, kayu ±10 GPa.']}}},
  brinell: {t: 'Kekerasan Brinell (BHN)', f: [['p', 'Beban P (kg)', 3000], ['dd', 'Diameter bola D (mm)', 10], ['d', 'Diameter jejak d (mm)', 4]],
    run: ({p, dd, d}) => {if (d >= dd) return {big: 'd harus < D', steps: ['Diameter jejak tidak mungkin lebih besar dari bolanya.']}; const k = Math.sqrt(dd * dd - d * d), b = 2 * p / (Math.PI * dd * (dd - k));
      return {big: `BHN = ${fx(b, 1)}`, steps: [`√(D² − d²) = √(${fx(dd)}² − ${fx(d)}²) = ${fx(k, 4)}`, `D − √(D² − d²) = ${fx(dd - k, 4)}`, `BHN = 2P ÷ [πD(D − √(D² − d²))] = ${fx(2 * p)} ÷ (3,1416 × ${fx(dd)} × ${fx(dd - k, 4)}) = ${fx(b, 1)} kg/mm²`, 'Jejak makin kecil → BHN makin besar → bahan makin keras.']}}},
  vickers: {t: 'Kekerasan Vickers (VHN)', f: [['p', 'Beban P (kg)', 30], ['d', 'Diagonal rata-rata jejak d (mm)', 0.5]],
    run: ({p, d}) => {const v = 1.854 * p / (d * d); return {big: `VHN = ${fx(v, 1)}`, steps: [`VHN = 1,854 × P ÷ d² = 1,854 × ${fx(p)} ÷ ${fx(d, 3)}²`, `= ${fx(1.854 * p, 3)} ÷ ${fx(d * d, 4)} = ${fx(v, 1)} kg/mm²`, 'Indentor intan piramida 136°, jejaknya bujur sangkar.']}}},
  impak: {t: 'Uji impak: energi serap dan harga impak (HI = E/A)', f: [['m', 'Massa bandul m (kg)', 20], ['h', 'Tinggi awal bandul h (m)', 1.5], ['h2', 'Tinggi ayunan akhir h′ (m)', 0.6], ['a', 'Luas penampang di bawah takik A (mm²)', 80]],
    run: ({m, h, h2, a}) => {const E = m * 9.81 * (h - h2), hi = E / a;
      return {big: `E = ${fx(E, 1)} J · HI = ${fx(hi, 3)} J/mm²`, steps: [`E = m g (h − h′) = ${fx(m)} × 9,81 × (${fx(h, 2)} − ${fx(h2, 2)}) = ${fx(E, 1)} J`, `HI = E ÷ A = ${fx(E, 1)} ÷ ${fx(a)} = ${fx(hi, 3)} J/mm²`, 'h′ makin RENDAH → energi yang ditelan benda uji makin BESAR → bahan makin TANGGUH.']}}},
  fec: {t: 'Baca diagram Fe-Fe₃C: baja apa ini?', f: [['c', 'Kadar karbon (% berat)', 0.4], ['v', 'Angka acuan', '0', [['0', 'Slide dosen (eutektoid 0,83%, batas baja 2%)'], ['1', 'Callister (eutektoid 0,76%, batas baja 2,14%)']]]],
    run: ({c, v}) => {const [eu, bt, fa] = v === '1' ? [0.76, 2.14, 0.022] : [0.83, 2, 0.025]; let k, st;
      if (c <= 0.008) {k = 'Besi (hampir murni)'; st = 'ferit (α) saja'} else if (c < eu) {k = 'Baja HIPOEUTEKTOID'; st = 'ferit + perlit'} else if (c === eu) {k = 'Baja EUTEKTOID'; st = '100% perlit (lapisan ferit + sementit)'} else if (c <= bt) {k = 'Baja HIPEREUTEKTOID'; st = 'perlit + sementit'} else if (c < 6.67) {k = 'BESI TUANG (cast iron)'; st = 'mengandung ledeburit / sementit, getas'} else {k = 'Sementit (Fe₃C)'; st = 'senyawa Fe₃C murni, 6,67% C'}
      const s = [`Batas acuan: eutektoid ${fx(eu, 2)}% C, batas baja-besi tuang ${fx(bt, 2)}% C`, `${fx(c, 3)}% C → ${k}`, `Struktur pada suhu kamar (pendinginan lambat): ${st}`];
      if (c > fa && c < eu) {const wp = (c - fa) / (eu - fa); s.push(`Pengayaan (aturan tuas): fraksi perlit ≈ (${fx(c, 3)} − ${fa}) ÷ (${eu} − ${fa}) = ${fx(wp * 100, 1)}%, sisanya ferit ${fx(100 - wp * 100, 1)}%`)}
      s.push('Makin banyak karbon → makin banyak sementit → makin keras tapi makin getas.');
      return {big: k, steps: s}}},
  kontak: {t: 'Sudut kontak & persamaan Young (γs = γsl + γl cos θ)', f: [['t', 'Sudut kontak θ (derajat)', 110], ['gl', 'Tegangan permukaan cairan γl (mN/m), air = 72,8', 72.8], ['gsl', 'Energi antarmuka padat-cair γsl (mN/m)', 20]],
    run: ({t, gl, gsl}) => {const c = Math.cos(t * Math.PI / 180), gs = gsl + gl * c, kl = t < 5 ? 'SUPERHIDROFILIK' : t < 90 ? 'HIDROFILIK (suka air, membasahi)' : t <= 150 ? 'HIDROFOBIK (takut air)' : 'SUPERHIDROFOBIK (seperti daun talas)';
      return {big: kl, steps: [`θ = ${fx(t)}° → ${kl}`, `cos θ = ${fx(c, 4)}`, `γs = γsl + γl cos θ = ${fx(gsl)} + ${fx(gl)} × ${fx(c, 4)} = ${fx(gs, 2)} mN/m`, 'Batas slide: < 5° superhidrofilik; 5–90° hidrofilik; 90–150° hidrofobik; 150–180° superhidrofobik.']}}},
  lc: {t: 'Panjang kritis serat komposit (l_c = σf* d / 2τc)', f: [['sf', 'Kekuatan tarik serat σf* (GPa)', 3.5], ['d', 'Diameter serat d (µm)', 7], ['tc', 'Kekuatan ikatan serat-matriks τc (MPa)', 50], ['l', 'Panjang serat yang dipakai l (mm)', 2]],
    run: ({sf, d, tc, l}) => {const lc = sf * 1e9 * d * 1e-6 / (2 * tc * 1e6) * 1000;
      return {big: `l_c = ${fx(lc, 3)} mm`, steps: [`l_c = σf* × d ÷ (2τc) = ${fx(sf)} × 10⁹ × ${fx(d)} × 10⁻⁶ ÷ (2 × ${fx(tc)} × 10⁶) m`, `= ${fx(lc, 3)} mm`, l < lc ? `l = ${fx(l)} mm < l_c → serat TIDAK pernah dibebani penuh, penguatan lemah` : l > 15 * lc ? `l = ${fx(l)} mm > 15 l_c (${fx(15 * lc, 2)} mm) → dianggap serat KONTINU, penguatan maksimal` : `l_c ≤ l ≤ 15 l_c → serat DISKONTINU (pendek) tapi masih efektif`]}}},
  svr: {t: 'Rasio luas permukaan / volume bola (S/V = 3/r)', f: [['r', 'Jari-jari partikel r (nm)', 10]],
    run: ({r}) => {const sv = 3 / r, big = 3 / 1e7; return {big: `S/V = ${fx(sv, 4)} nm⁻¹`, steps: [`S/V = 4πr² ÷ (4/3 πr³) = 3 ÷ r = 3 ÷ ${fx(r)} = ${fx(sv, 4)} per nm`, `Bandingkan bola 1 cm (10⁷ nm): 3 ÷ 10⁷ = 3 × 10⁻⁷ per nm`, `Jadi partikel ${fx(r)} nm punya rasio ${sci(sv / big)} kali lebih besar. Makin kecil, makin "banyak kulit".`]}}}
};
function calc(el) {
  const name = el.dataset.calc, c = CALC[name]; if (!c) return;
  const sv = store.get('im-c-' + name, {});
  el.innerHTML = `<div class="card calcbox"><h4>Kalkulator: ${c.t}</h4><div class="calc"><div>${c.f.map(([k, l, d, op]) => {const id = `c-${name}-${k}`, val = sv[k] ?? d;
    return `<label for="${id}">${l}</label>` + (op && op !== 'text' ? `<select id="${id}" data-k="${k}" data-s="1">${op.map(([v, t]) => `<option value="${v}"${String(v) === String(val) ? ' selected' : ''}>${t}</option>`).join('')}</select>` : (op === 'text' ? `<input id="${id}" data-k="${k}" data-s="1" value="${esc(val)}">` : `<input id="${id}" data-k="${k}" inputmode="decimal" value="${esc(val)}">`))}).join('')}</div><div class="res"><span>Hasil</span><span class="big"></span><ol></ol></div></div></div>`;
  const run = () => {const v = {}, raw = {}; $$('input,select', el).forEach(i => {raw[i.dataset.k] = i.value; v[i.dataset.k] = i.dataset.s ? i.value : num(i.value)});
    store.set('im-c-' + name, raw);
    if (Object.values(v).some(x => typeof x === 'number' && isNaN(x))) {$('.big', el).textContent = 'Isi semua kolom dengan angka'; $('ol', el).innerHTML = ''; return}
    const r = c.run(v); $('.big', el).innerHTML = r.big; $('ol', el).innerHTML = r.steps.map(s => `<li>${s}</li>`).join('')};
  el.addEventListener('input', run); el.addEventListener('change', run); run();
}

/* ---------- generator soal hitungan acak ---------- */
const R = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a, pick = a => a[R(0, a.length - 1)];
const MAT = [['aluminium', 24], ['tembaga', 17], ['baja', 12], ['beton', 10], ['kaca biasa', 9], ['kuningan', 19]];
const VOLTA = ['Li', 'K', 'Ba', 'Ca', 'Na', 'Mg', 'Al', 'Mn', 'Zn', 'Cr', 'Fe', 'Cd', 'Co', 'Ni', 'Sn', 'Pb', 'H', 'Cu', 'Hg', 'Ag', 'Pt', 'Au'];
const GARAM = {Mg: 'MgSO₄', Al: 'Al₂(SO₄)₃', Zn: 'ZnSO₄', Fe: 'FeSO₄', Ni: 'NiSO₄', Sn: 'SnCl₂', Pb: 'Pb(NO₃)₂', Cu: 'CuSO₄', Ag: 'AgNO₃', Au: 'AuCl₃'};
const GEN = {
  suhu() {const ks = Object.keys(SKALA), a = pick(ks); let b = pick(ks); while (b === a) b = pick(ks); const [t0, ta, ua] = SKALA[a], [s0, sa, ub] = SKALA[b], x = a === 'K' ? R(250, 400) : a === 'F' ? R(-4, 250) : R(-20, 120), r = (x - t0) / (ta - t0);
    return [`Sebuah termometer menunjukkan ${x} ${ua}. Berapa nilainya dalam ${ub}?`, [`(T − T₀) ÷ (Tₐ − T₀) skala ${a} = (${x < 0 ? `(${x})` : x} − ${t0}) ÷ (${ta} − ${t0}) = ${fx(r, 4)}`, `T ${b} = ${s0} + ${fx(r, 4)} × (${sa} − ${s0}) = ${fx(s0 + r * (sa - s0))} ${ub}`]]},
  muai() {const [nm, a] = pick(MAT), l = pick([2, 5, 10, 12, 25, 40]), dt = R(10, 60), dl = l * a * 1e-6 * dt;
    return [`Batang ${nm} (α = ${a} × 10⁻⁶ /°C) sepanjang ${l} m dipanaskan sehingga suhunya naik ${dt} °C. Berapa pertambahan panjangnya?`, [`ΔL = L₀ × α × ΔT = ${l} × ${a} × 10⁻⁶ × ${dt}`, `= ${sci(dl, 3)} m = ${fx(dl * 1000, 2)} mm`]]},
  muai2() {const [nm, a] = pick(MAT), s = pick([1, 2, 0.5]), dt = R(20, 80), A0 = s * s, dA = A0 * 2 * a * 1e-6 * dt;
    return [`Pelat ${nm} persegi bersisi ${fx(s)} m (α = ${a} × 10⁻⁶ /°C) dipanaskan ${dt} °C. Berapa pertambahan luasnya?`, [`β = 2α = ${2 * a} × 10⁻⁶ /°C; A₀ = ${fx(A0, 2)} m²`, `ΔA = A₀ × β × ΔT = ${fx(A0, 2)} × ${2 * a} × 10⁻⁶ × ${dt} = ${sci(dA, 3)} m² = ${fx(dA * 1e4, 2)} cm²`]]},
  kalor() {const [nm, c] = pick([['air', 1], ['aluminium', 0.22], ['besi', 0.11], ['tembaga', 0.093]]), m = pick([100, 200, 250, 500, 1000]), dt = R(10, 70), q = m * c * dt;
    return [`Berapa kalor yang dibutuhkan untuk menaikkan suhu ${m} g ${nm} (c = ${String(c).replace('.', ',')} kal/g°C) sebesar ${dt} °C? Nyatakan juga dalam joule.`, [`Q = m c ΔT = ${m} × ${String(c).replace('.', ',')} × ${dt} = ${fx(q, 1)} kal`, `Q = ${fx(q, 1)} × 4,186 = ${fx(q * 4.186, 1)} J`]]},
  fasa() {const m = pick([10, 20, 50, 100, 200]), t1 = -R(2, 20), q1 = m * 0.5 * -t1, q2 = m * 80, t2 = R(20, 90), q3 = m * t2;
    return [`${m} g es bersuhu ${t1} °C dipanaskan sampai menjadi air bersuhu ${t2} °C. Berapa kalor totalnya? (c es 0,5; L lebur 80 kal/g; c air 1)`, [`Es naik ke 0 °C: ${m} × 0,5 × ${-t1} = ${fx(q1)} kal`, `Es melebur: ${m} × 80 = ${fx(q2)} kal`, `Air 0 → ${t2} °C: ${m} × 1 × ${t2} = ${fx(q3)} kal`, `Total = ${fx(q1 + q2 + q3)} kal = ${fx((q1 + q2 + q3) * 4.186, 0)} J`]]},
  konduksi() {const [nm, k] = pick([['bata merah', 0.7], ['beton', 1.4], ['bata ringan AAC', 0.16], ['kaca', 0.9], ['kayu', 0.13]]), a = pick([4, 6, 10, 12]), l = pick([0.1, 0.12, 0.15, 0.2]), dt = R(4, 12), h = k * a * dt / l;
    return [`Dinding ${nm} (k = ${String(k).replace('.', ',')} W/m·K) seluas ${a} m² dan tebal ${String(l).replace('.', ',')} m memisahkan ruang 24 °C dan luar ${24 + dt} °C. Berapa laju aliran panasnya?`, [`H = k A ΔT ÷ L = ${String(k).replace('.', ',')} × ${a} × ${dt} ÷ ${String(l).replace('.', ',')}`, `= ${fx(h, 1)} W`]]},
  radiasi() {const e = pick([0.5, 0.8, 0.9, 1]), a = pick([0.5, 1, 2]), t = pick([27, 127, 227, 327]), T = t + 273, p = e * SIG * a * T ** 4;
    return [`Permukaan dengan emisivitas ${String(e).replace('.', ',')} dan luas ${String(a).replace('.', ',')} m² bersuhu ${t} °C. Berapa daya radiasinya? (σ = 5,67 × 10⁻⁸ W/m²K⁴)`, [`T = ${t} + 273 = ${T} K`, `P = e σ A T⁴ = ${String(e).replace('.', ',')} × 5,67 × 10⁻⁸ × ${String(a).replace('.', ',')} × ${T}⁴ = ${fx(p, 1)} W`]]},
  tegangan() {const [nm, E, a, s] = pick([['beton', 30, 10, 3], ['kaca', 70, 9, 50], ['baja', 200, 12, 400], ['keramik alumina', 380, 8, 250]]), dt = R(20, 150), sg = E * 1e3 * a * 1e-6 * dt;
    return [`Material ${nm} (E = ${E} GPa, α = ${a} × 10⁻⁶ /°C, kekuatan tarik ±${s} MPa) ditahan agar tidak memuai lalu suhunya berubah ${dt} °C. Hitung tegangan termalnya dan apakah retak.`, [`σ = E α ΔT = ${E} × 10³ × ${a} × 10⁻⁶ × ${dt} = ${fx(sg, 1)} MPa`, sg > s ? `${fx(sg, 1)} > ${s} MPa → retak (kejut termal)` : `${fx(sg, 1)} ≤ ${s} MPa → aman`]]},
  bunyi() {const [nm, E, r] = pick([['baja', 200, 7850], ['aluminium', 70, 2700], ['beton', 30, 2400], ['kayu (searah serat)', 12, 600], ['kaca', 70, 2500]]), v = Math.sqrt(E * 1e9 / r);
    return [`Hitung kecepatan rambat bunyi di dalam batang ${nm} (E = ${E} GPa, ρ = ${r} kg/m³).`, [`v = √(E ÷ ρ) = √(${E} × 10⁹ ÷ ${r})`, `= ${fx(v, 0)} m/s (bandingkan udara ±343 m/s)`]]},
  apung() {const [nm, rb] = pick([['balok kayu', R(5, 8) * 100], ['es', 917], ['gabus', 240], ['bola PE', 950], ['balok HDPE', 960]]), [fl, rf] = pick([['air tawar', 1000], ['air laut', 1025]]), fr = rb / rf;
    return [`${nm[0].toUpperCase() + nm.slice(1)} (ρ = ${rb} kg/m³) diletakkan di ${fl} (ρ = ${rf} kg/m³). Berapa persen volumenya yang tercelup?`, [`V tercelup ÷ V benda = ρ benda ÷ ρ fluida = ${rb} ÷ ${rf} = ${fx(fr, 4)}`, `Jadi ${fx(fr * 100, 1)}% tercelup, ${fx(100 - fr * 100, 1)}% muncul di atas permukaan`]]},
  rho() {const [nm, rho] = pick([['baja', 7850], ['aluminium', 2700], ['tembaga', 8960], ['beton', 2400]]), V = pick([0.002, 0.005, 0.01, 0.02]), m = rho * V;
    return [`Sebuah balok ${nm} bervolume ${String(V).replace('.', ',')} m³ bermassa ${fx(m, 1)} kg. Berapa massa jenisnya dan apakah tenggelam di air?`, [`ρ = m ÷ V = ${fx(m, 1)} ÷ ${String(V).replace('.', ',')} = ${fx(rho)} kg/m³`, `${fx(rho)} > 1000 kg/m³ → tenggelam di air`]]},
  korosi() {const i = pick([0.5, 1, 2, 5]), a = pick([5, 10, 20, 50]), I = i / 1000, A = a / 1e4, r = I / (2 * FAR * A);
    return [`Sepotong baja (Fe → Fe²⁺, n = 2) seluas ${a} cm² mengalami arus korosi ${String(i).replace('.', ',')} mA. Hitung laju korosinya dengan R = I ÷ (nFA).`, [`I = ${sci(I)} A; A = ${sci(A)} m²; F = 96.485 C/mol`, `R = ${sci(I)} ÷ (2 × 96.485 × ${sci(A)}) = ${sci(r)} mol/(m²·s)`, `Setara ${sci(r * 55.85 * 86400)} g besi per m² per hari`]]},
  dp() {const k = pick(Object.keys(POL)), [m, nm] = POL[k], d = pick([500, 800, 1000, 1500, 2000, 5000]), mn = d * m;
    return [`${nm} memiliki Mn = ${fx(mn)} g/mol. Berapa derajat polimerisasinya?`, [`Massa unit ulang m = ${fx(m, 1)} g/mol`, `DP = Mn ÷ m = ${fx(mn)} ÷ ${fx(m, 1)} = ${fx(d)}`]]},
  mnmw() {const n = [R(1, 5) * 5, R(1, 5) * 5], M = [R(1, 4) * 10000, R(5, 9) * 10000], N = n[0] + n[1], W = n[0] * M[0] + n[1] * M[1], mn = W / N, mw = (n[0] * M[0] ** 2 + n[1] * M[1] ** 2) / W;
    return [`Sampel polimer berisi ${n[0]} rantai dengan M = ${fx(M[0])} g/mol dan ${n[1]} rantai dengan M = ${fx(M[1])} g/mol. Hitung Mn dan Mw.`, [`Mn = Σ NᵢMᵢ ÷ Σ Nᵢ = ${fx(W)} ÷ ${N} = ${fx(mn, 0)} g/mol`, `Mw = Σ NᵢMᵢ² ÷ Σ NᵢMᵢ = ${fx(mw, 0)} g/mol`, `Mw ≥ Mn (${fx(mw / mn, 3)})`]]},
  volta() {const t = R(0, 2), met = VOLTA.filter(x => x !== 'H');
    if (t === 0) {const g = Object.keys(GARAM), y = pick(g); let x = pick(['Mg', 'Al', 'Zn', 'Fe', 'Ni', 'Sn', 'Pb', 'Cu', 'Ag']); while (x === y) x = pick(['Mg', 'Al', 'Zn', 'Fe', 'Ni', 'Sn', 'Pb', 'Cu', 'Ag']); const ok = VOLTA.indexOf(x) < VOLTA.indexOf(y);
      return [`Logam ${x} dicelupkan ke larutan ${GARAM[y]}. Apakah reaksi berlangsung spontan?`, [`Posisi deret Volta: ${x} ke-${VOLTA.indexOf(x) + 1}, ${y} ke-${VOLTA.indexOf(y) + 1}`, ok ? `${x} di KIRI ${y} → ${x} lebih reaktif → bisa mendesak ion ${y}: reaksi BERLANGSUNG (${y} mengendap)` : `${x} di KANAN ${y} → kurang reaktif → TIDAK bereaksi`]]}
    if (t === 1) {const x = pick(met), ok = VOLTA.indexOf(x) < VOLTA.indexOf('H');
      return [`Apakah logam ${x} bereaksi dengan HCl encer menghasilkan gas H₂?`, [ok ? `${x} berada di kiri H pada deret Volta → bereaksi, menghasilkan garam + gas H₂` : `${x} berada di kanan H → tidak mendesak H dari asam encer (perlu asam pengoksidasi kuat seperti HNO₃ pekat, tanpa gas H₂)`]]}
    const x = pick(['Li', 'K', 'Na', 'Ca', 'Ba', 'Mg', 'Al', 'Zn', 'Fe', 'Cu', 'Ag', 'Au']), g1 = ['Li', 'K', 'Ba', 'Ca', 'Na'].includes(x), g2 = ['Mg', 'Al', 'Zn', 'Fe'].includes(x);
    return [`Bagaimana logam ${x} bereaksi dengan air?`, [g1 ? `${x} termasuk logam sangat reaktif → bereaksi dengan air dingin menghasilkan basa + gas H₂` : g2 ? `${x} logam sedang → tidak bereaksi cepat dengan air dingin, tetapi bereaksi dengan uap air panas menghasilkan oksida logam + H₂` : `${x} logam kurang reaktif → tidak bereaksi dengan air maupun uap air`]]},
  nano() {const l = pick([1, 2, 5]), a = pick([1, 10, 50, 100, 1000]), k = l / (a * 1e-7);
    return [`Kubus padat bersisi ${l} cm dipotong menjadi kubus kecil bersisi ${a} nm. Berapa kali luas permukaan totalnya bertambah?`, [`Sisi kecil = ${a} nm = ${sci(a * 1e-7)} cm`, `Luas total naik sebanding sisi awal ÷ sisi kecil = ${l} ÷ ${sci(a * 1e-7)} = ${sci(k)} kali`]]},
  komposit() {const [nm, ef] = pick([['serat karbon', 230], ['serat kaca', 72], ['serat aramid (Kevlar)', 124]]), vf = pick([40, 50, 60, 70]), em = pick([3, 3.5, 4]), up = ef * vf / 100 + em * (1 - vf / 100);
    return [`Komposit epoksi (Em = ${String(em).replace('.', ',')} GPa) diperkuat ${nm} (Ef = ${ef} GPa) dengan fraksi volume ${vf}%. Hitung modulus searah serat.`, [`E = Ef Vf + Em Vm = ${ef} × ${vf / 100} + ${String(em).replace('.', ',')} × ${fx(1 - vf / 100, 2)}`, `= ${fx(up, 1)} GPa`]]}
,
  miller() {const pool = ['1', '2', '3', '1/2', '1/3', '2/3', '1/4', '3/4', '\u221e', '\u221e', '-1', '-1/2'];
    let v, r; do {v = [pick(pool), pick(pool), pick(pool)]; r = millerOf(v)} while (!r);
    return [`Sebuah bidang kristal memotong sumbu a, b, c di titik ${v.join(', ')} (dalam satuan rusuk sel). Tentukan indeks Millernya.`, [`Titik potong: ${r.raw.join(', ')}`, `Dibalik: ${r.rec.join(', ')} (∞ → 0)`, `Kalikan ${r.L} → bilangan bulat terkecil: ${r.hkl.join(', ')}`, `Indeks Miller = (${r.hkl.map(bar).join(' ')})`]]},
  kisi() {const [nm, s, r, m] = pick([['Besi-α (Fe)', 'BCC', 0.124, 55.85], ['Tembaga (Cu)', 'FCC', 0.128, 63.55], ['Aluminium (Al)', 'FCC', 0.143, 26.98], ['Kromium (Cr)', 'BCC', 0.125, 52.0], ['Polonium (Po)', 'SC', 0.167, 209], ['Emas (Au)', 'FCC', 0.144, 196.97], ['Natrium (Na)', 'BCC', 0.186, 22.99], ['Nikel (Ni)', 'FCC', 0.125, 58.69]]), K = KISI[s], a = K.a(r), rho = K.n * m / (6.022e23 * (a * 1e-7) ** 3);
    return [`${nm} berstruktur ${s} dengan jari-jari atom ${String(r).replace('.', ',')} nm dan M = ${String(m).replace('.', ',')} g/mol. Hitung rusuk sel a dan massa jenisnya.`, [`${s}: n = ${K.n} atom/sel, ${K.at}`, `a = ${fx(a, 4)} nm = ${sci(a * 1e-7, 4)} cm → a³ = ${sci((a * 1e-7) ** 3, 3)} cm³`, `ρ = nM ÷ (N_A a³) = ${K.n} × ${fx(m, 2)} ÷ (6,022 × 10²³ × ${sci((a * 1e-7) ** 3, 3)}) = ${fx(rho, 2)} g/cm³`]]},
  apf() {const s = pick(['SC', 'BCC', 'FCC']), K = KISI[s], ap = K.n * 4 / 3 * Math.PI / (K.a(1) ** 3);
    return [`Buktikan faktor tumpukan atom (APF) struktur ${s}.`, [`Atom per sel n = ${K.nt} = ${K.n}`, `${K.at} → a = ${fx(K.a(1), 4)} R`, `APF = n × (4/3)πR³ ÷ a³ = ${K.n} × 4,18879 R³ ÷ ${fx(K.a(1) ** 3, 4)} R³ = ${fx(ap, 4)} (${fx(ap * 100, 2)}%)`]]},
  tarik() {const a0 = pick([20, 25, 50, 78.5, 100]), u = R(25, 60) * 10, f = u * a0, l0 = pick([50, 65.87, 100]), e = R(3, 35), lf = l0 * (1 + e / 100), ra = R(10, 60), af = a0 * (1 - ra / 100);
    return [`Benda uji tarik ber-A₀ = ${fx(a0)} mm² dan L₀ = ${fx(l0)} mm putus setelah beban maksimum ${fx(f)} N. Panjang akhirnya ${fx(lf, 2)} mm dan luas penampang akhirnya ${fx(af, 2)} mm². Hitung UTS, perpanjangan, dan reduksi penampang.`, [`UTS = F ÷ A₀ = ${fx(f)} ÷ ${fx(a0)} = ${fx(u)} MPa`, `ε = (${fx(lf, 2)} − ${fx(l0)}) ÷ ${fx(l0)} × 100% = ${fx(e, 1)}%`, `R = (${fx(a0)} − ${fx(af, 2)}) ÷ ${fx(a0)} × 100% = ${fx(ra, 1)}%`]]},
  modulus() {const [nm, E] = pick([['baja', 200], ['aluminium', 70], ['tembaga', 110], ['titanium', 105]]), s = R(5, 25) * 10, e = s / (E * 1000);
    return [`Batang ${nm} ditarik dengan tegangan ${s} MPa dan regangannya ${fx(e * 100, 4)}% (masih elastis). Berapa modulus Young-nya?`, [`ε = ${fx(e * 100, 4)}% = ${sci(e, 3)}`, `E = σ ÷ ε = ${s} ÷ ${sci(e, 3)} = ${fx(E * 1000)} MPa = ${E} GPa`]]},
  brinell() {const [P, D] = pick([[3000, 10], [500, 10], [1000, 10]]), d = pick([2.5, 3, 3.5, 4, 4.5, 5]), k = Math.sqrt(D * D - d * d), b = 2 * P / (Math.PI * D * (D - k));
    return [`Uji Brinell memakai bola ${D} mm dan beban ${P} kg menghasilkan jejak berdiameter ${String(d).replace('.', ',')} mm. Hitung BHN.`, [`√(D² − d²) = √(${D * D} − ${fx(d * d, 2)}) = ${fx(k, 4)}`, `BHN = 2 × ${P} ÷ [π × ${D} × (${D} − ${fx(k, 4)})] = ${fx(b, 1)}`]]},
  vickers() {const P = pick([10, 20, 30, 50]), d = pick([0.2, 0.3, 0.4, 0.5, 0.6]), v = 1.854 * P / (d * d);
    return [`Uji Vickers dengan beban ${P} kg menghasilkan diagonal jejak rata-rata ${String(d).replace('.', ',')} mm. Hitung VHN.`, [`VHN = 1,854 × P ÷ d² = 1,854 × ${P} ÷ ${fx(d * d, 3)}`, `= ${fx(v, 1)}`]]},
  impak() {const m = pick([10, 15, 20, 25]), h = pick([1, 1.2, 1.5]), h2 = +(h * R(2, 8) / 10).toFixed(2), A = 80, E = m * 9.81 * (h - h2);
    return [`Bandul ${m} kg dilepas dari ketinggian ${fx(h, 2)} m, mematahkan benda uji Charpy (luas di bawah takik ${A} mm²), lalu terayun sampai ${fx(h2, 2)} m. Hitung energi serap dan harga impak.`, [`E = m g (h − h′) = ${m} × 9,81 × (${fx(h, 2)} − ${fx(h2, 2)}) = ${fx(E, 1)} J`, `HI = E ÷ A = ${fx(E, 1)} ÷ ${A} = ${fx(E / A, 3)} J/mm²`]]},
  fec() {const c = pick([0.1, 0.2, 0.4, 0.6, 0.83, 1.0, 1.4, 3.0, 4.3]), k = c < 0.83 ? 'baja hipoeutektoid (ferit + perlit)' : c === 0.83 ? 'baja eutektoid (100% perlit)' : c <= 2 ? 'baja hipereutektoid (perlit + sementit)' : 'besi tuang (C > 2%)';
    return [`Paduan besi-karbon mengandung ${fx(c, 2)}% C. Termasuk apa, dan apa strukturnya pada suhu kamar setelah didinginkan lambat? (pakai angka slide)`, [`Batas slide: eutektoid 0,83% C (723 °C), batas baja 2% C`, `${fx(c, 2)}% C → ${k}`]]},
  lc() {const [nm, sf, d] = pick([['karbon', 3.5, 7], ['kaca', 3.4, 10], ['aramid', 3.6, 12]]), tc = pick([20, 40, 50, 80]), lc = sf * 1e9 * d * 1e-6 / (2 * tc * 1e6) * 1000;
    return [`Serat ${nm} (σf* = ${String(sf).replace('.', ',')} GPa, d = ${d} µm) di matriks dengan τc = ${tc} MPa. Hitung panjang kritisnya dan panjang minimum agar dianggap serat kontinu.`, [`l_c = σf* d ÷ 2τc = ${String(sf).replace('.', ',')} × 10⁹ × ${d} × 10⁻⁶ ÷ (2 × ${tc} × 10⁶) = ${fx(lc, 3)} mm`, `Serat kontinu bila l > 15 l_c = ${fx(15 * lc, 2)} mm`]]},
  svr() {const r = pick([1, 2, 5, 10, 50, 100]); return [`Berapa rasio luas permukaan terhadap volume sebuah nanopartikel bola berjari-jari ${r} nm? Bandingkan dengan bola 1 cm.`, [`S/V = 3/r = 3 ÷ ${r} = ${fx(3 / r, 3)} nm⁻¹`, `Bola 1 cm: 3 ÷ 10⁷ nm = 3 × 10⁻⁷ nm⁻¹ → nanopartikel ${sci(1e7 / r)} kali lebih "berkulit"`]]}
};
function gen(el) {
  const types = el.dataset.gen.split(',').filter(t => GEN[t]);
  el.innerHTML = `<div class="genbox"><div class="qbar"><button class="btn f">Buat soal baru</button><span class="score">Soal hitungan acak tak terbatas</span></div><div class="gl"></div></div>`;
  const gl = $('.gl', el);
  const mk = () => {const [q, s] = GEN[pick(types)](); gl.insertAdjacentHTML('afterbegin', `<div class="q"><div class="qt">${q}</div><details><summary>Lihat pembahasan langkah demi langkah</summary><ol>${s.map(x => `<li>${x}</li>`).join('')}</ol></details></div>`); const all = $$('.q', gl); if (all.length > 12) all.at(-1).remove()};
  $('button', el).addEventListener('click', mk); mk(); mk();
}

route();
}
