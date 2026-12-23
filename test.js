/**
 * test.js — Test suite LaptopFinder multi-page
 * Jalankan: node test.js (dari root project)
 */
const fs = require('fs');
const path = require('path');

const R = p => path.join(__dirname, p);
const read = p => fs.readFileSync(R(p), 'utf8');
const exists = p => fs.existsSync(R(p));

let pass = 0, fail = 0;
const ok = l => { console.log('  PASS', l); pass++; };
const bad = l => { console.log('  FAIL', l); fail++; };
const test = (l, c) => c ? ok(l) : bad(l);

/* ── Load modules ── */
const dataSrc = read('js/data.js').replace(/\bconst\b/g, 'var').replace(/\blet\b/g, 'var');
eval(dataSrc);
eval(read('js/topsis.js'));

const KRITERIA_TYPES = ['cost', 'benefit', 'benefit', 'benefit', 'cost', 'benefit'];
const toAlts = arr => arr.map(l => ({
  ...l, nilai: [l.harga, l.ram, l.storage, l.prosesor_ghz, l.berat, l.baterai],
}));

/* ═══ TEST 1: Struktur file ═══ */
console.log('\n[1] Struktur file');
[
  'index.html',
  'pages/pemilihan.html',
  'pages/perhitungan.html',
  'pages/admin.html',
  'css/main.css', 'css/index.css', 'css/pemilihan.css', 'css/perhitungan.css', 'css/admin.css',
  'js/data.js', 'js/topsis.js', 'js/storage.js', 'js/index.js', 'js/pemilihan.js', 'js/perhitungan.js', 'js/admin.js',
].forEach(f => test(`${f} ada`, exists(f)));
test('File lama js/app.js sudah dihapus', !exists('js/app.js'));
test('File lama css/style.css sudah dihapus', !exists('css/style.css'));

/* ═══ TEST 2: Database laptop ═══ */
console.log('\n[2] Database laptop');
test('Jumlah laptop >= 20', LAPTOP_DB.length >= 20);
test('Semua laptop punya field wajib',
  LAPTOP_DB.every(l =>
    l.id && l.nama && l.merek && l.harga > 0 && l.ram > 0 && l.storage > 0 &&
    l.prosesor_ghz > 0 && l.berat > 0 && l.baterai > 0 &&
    Array.isArray(l.kategori) && l.kategori.length > 0 &&
    typeof l.deskripsi === 'string' && l.deskripsi.length > 8 && l.img
  ));
const ids = LAPTOP_DB.map(l => l.id);
test('Semua id unik', new Set(ids).size === ids.length);
const katValid = ['kuliah','office','desain_ringan','desain','gaming','video_editing','3d'];
test('Semua kategori valid',
  LAPTOP_DB.every(l => l.kategori.every(k => katValid.includes(k))));

/* ═══ TEST 3: Profil kebutuhan ═══ */
console.log('\n[3] Profil kebutuhan');
const pk = Object.keys(PROFIL_KEBUTUHAN);
test('Ada 6 profil', pk.length === 6);
test('Semua profil punya 6 bobot 1-10',
  pk.every(k => PROFIL_KEBUTUHAN[k].bobot.length === 6 &&
               PROFIL_KEBUTUHAN[k].bobot.every(w => w >= 1 && w <= 10)));
test('Semua profil punya label & desc',
  pk.every(k => PROFIL_KEBUTUHAN[k].label && PROFIL_KEBUTUHAN[k].desc));

/* ═══ TEST 4: TOPSIS math ═══ */
console.log('\n[4] Kalkulasi TOPSIS');
pk.forEach(key => {
  const p = PROFIL_KEBUTUHAN[key];
  let pool = LAPTOP_DB.slice();
  if (p.kategori_filter) {
    const f = pool.filter(l => l.kategori.some(c => p.kategori_filter.includes(c)));
    if (f.length >= 2) pool = f;
  }
  const h = hitungTopsisLengkap(toAlts(pool), p.bobot, KRITERIA_TYPES);
  const viOK = h.preferensi.every(r => r.Vi >= 0 && r.Vi <= 1);
  const sorted = h.preferensi.every((r, i) => i === 0 || h.preferensi[i-1].Vi >= r.Vi);
  const rankOK = h.preferensi.every((r, i) => r.ranking === i + 1);
  const wSum = h.bobotNorm.reduce((s, w) => s + w, 0);
  const wOK = Math.abs(wSum - 1) < 1e-9;
  test(`[${key.padEnd(13)}] Vi 0-1 / urut / ranking / Σw=1`,
    viOK && sorted && rankOK && wOK);
});

/* Verifikasi manual satu rumus normalisasi */
console.log('\n[5] Verifikasi rumus manual');
{
  const sample = toAlts(LAPTOP_DB.slice(0, 3));
  const h = hitungTopsisLengkap(sample, [1,1,1,1,1,1], KRITERIA_TYPES);
  // kolom harga: normalisasi = harga / √Σharga²
  const harga = sample.map(l => l.harga);
  const div = Math.sqrt(harga.reduce((s, v) => s + v*v, 0));
  const expected = harga[0] / div;
  test('Normalisasi kolom harga benar',
    Math.abs(h.R[0][0] - expected) < 1e-9);
  // bobot seragam 1/6
  test('Bobot ternormalisasi seragam = 1/6',
    h.bobotNorm.every(w => Math.abs(w - 1/6) < 1e-9));
}

/* ═══ TEST 6: Referensi lintas file (script/link) ═══ */
console.log('\n[6] Referensi script & css di tiap halaman');
const pages = [
  ['index.html', ['js/data.js','js/storage.js','js/index.js'],
                 ['css/main.css','css/index.css']],
  ['pages/pemilihan.html', ['../js/data.js','../js/topsis.js','../js/storage.js','../js/pemilihan.js'],
                           ['../css/main.css','../css/pemilihan.css']],
  ['pages/perhitungan.html', ['../js/data.js','../js/storage.js','../js/perhitungan.js'],
                             ['../css/main.css','../css/perhitungan.css']],
  ['pages/admin.html', ['../js/data.js','../js/storage.js','../js/admin.js'],
                       ['../css/main.css','../css/admin.css']],
];
pages.forEach(([pg, scripts, css]) => {
  const html = read(pg);
  scripts.forEach(s => test(`${pg} memuat ${s}`, html.includes(`src="${s}"`)));
  css.forEach(c => test(`${pg} memuat ${c}`, html.includes(`href="${c}"`)));
});

/* ═══ TEST 7: Link antar halaman valid ═══ */
console.log('\n[7] Navigasi antar halaman');
const allPages = pages.map(p => p[0]);
allPages.forEach(pg => {
  const html = read(pg);
  const hrefs = [...html.matchAll(/href="([^"]+\.html)"/g)].map(m => m[1]);
  hrefs.forEach(href => {
    const target = path.join(path.dirname(R(pg)), href);
    const label = `${pg} → ${href}`;
    test(`${label} target ada`, fs.existsSync(target));
  });
});
// Setiap halaman punya link kembali ke beranda
pages.slice(1).forEach(([pg]) =>
  test(`${pg} punya link beranda`, read(pg).includes('href="../index.html"')));

/* ═══ TEST 8: ID elemen JS ↔ HTML (pemilihan & admin) ═══ */
console.log('\n[8] ID elemen yang dipakai JS tersedia di HTML');
const pilHtml = read('pages/pemilihan.html');
['kat-grid','btn-next-1','page-1','page-2','page-3','wiz1','wiz2','wiz3','wl1','wl2',
 'slider-budget','budget-display','budget-count','loading','result-summary','result-top',
 'result-others','btn-detail','detail-panel','dt-ranking','dt-norm','dt-bobot','dt-ideal','dt-jarak',
].forEach(id => test(`pemilihan.html #${id}`, pilHtml.includes(`id="${id}"`)));

const admHtml = read('pages/admin.html');
['admin-stats','admin-tbody','admin-count','search-input','filter-kat',
 'modal-backdrop','del-backdrop','del-nama','modal-title','kat-checks',
 'f-id','f-nama','f-merek','f-harga','f-ram','f-storage','f-prosesor','f-prosesor-nama',
 'f-berat','f-baterai','f-layar','f-gpu','f-deskripsi',
].forEach(id => test(`admin.html #${id}`, admHtml.includes(`id="${id}"`)));

const hitHtml = read('pages/perhitungan.html');
['tbl-bobot'].forEach(id => test(`perhitungan.html #${id}`, hitHtml.includes(`id="${id}"`)));

/* ═══ TEST 9: storage.js API tersedia ═══ */
console.log('\n[9] API storage.js');
const store = read('js/storage.js');
['dbGetAll','dbGetById','dbAdd','dbUpdate','dbDelete','dbReset','dbIsApi','showToast'].forEach(fn =>
  test(`window.${fn} ada`, new RegExp(`window\\.${fn}\\s*=`).test(store)));
['initNav','initReveal'].forEach(fn =>
  test(`fungsi ${fn}() ada`, new RegExp(`function ${fn}\\b`).test(store)));

/* ═══ TEST 10: Sinkronisasi tabel detail TOPSIS ═══ */
console.log('\n[10] Sinkronisasi matriks R/V dengan ranking');
{
  const pilJs = read('js/pemilihan.js');
  test('pemilihan.js menggunakan p.origIndex untuk R dan V',
    pilJs.includes('h.R[p.origIndex]') && pilJs.includes('h.V[p.origIndex]'));
  test('pemilihan.js tidak memasangkan rank[i] dengan R/V',
    !pilJs.includes('h.R.map((row, i)') && !pilJs.includes('h.V.map((row, i)'));

  const pool = LAPTOP_DB.filter(l => l.harga <= 15 && l.kategori.some(c => PROFIL_KEBUTUHAN.kuliah.kategori_filter.includes(c)));
  const h = hitungTopsisLengkap(toAlts(pool), PROFIL_KEBUTUHAN.kuliah.bobot, KRITERIA_TYPES);
  const allAligned = h.preferensi.every(p => {
    const rRow = h.R[p.origIndex];
    const vRow = h.V[p.origIndex];
    const expectedR0 = p.nilai[0] / h.pembagi[0];
    const expectedV0 = expectedR0 * h.bobotNorm[0];
    return Math.abs(rRow[0] - expectedR0) < 1e-12 && Math.abs(vRow[0] - expectedV0) < 1e-12;
  });
  test('Setiap baris preferensi sinkron dengan h.R/h.V lewat origIndex', allAligned);
}

/* ═══ TEST 11: Tidak ada emoji decoratif di HTML ═══ */
console.log('\n[11] Kebersihan UI (tanpa emoji slop)');
const emojiRe = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
allPages.forEach(pg => {
  const html = read(pg);
  const found = html.match(emojiRe);
  test(`${pg} bebas emoji`, !found);
});

/* ═══ SUMMARY ═══ */
console.log('\n' + '='.repeat(56));
console.log(`  Hasil: ${pass} PASS | ${fail} FAIL`);
console.log(fail === 0 ? '  Semua test LULUS.' : '  Ada test yang gagal — periksa output.');
console.log('='.repeat(56));
process.exit(fail ? 1 : 0);
