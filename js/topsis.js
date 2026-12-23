/**
 * topsis.js — Algoritma TOPSIS murni
 * Input : alternatives [{nama, nilai:[]}], weights[], criteriaTypes[]
 * Output: objek hasil lengkap semua langkah
 */
function hitungTopsisLengkap(alternatives, weights, criteriaTypes) {
  const n = alternatives.length;
  const m = criteriaTypes.length;

  if (n === 0 || m === 0) {
    return { X: [], R: [], V: [], Aplus: [], Aminus: [], Dplus: [], Dminus: [], pembagi: [], bobotNorm: [], preferensi: [] };
  }

  // Normalisasi bobot
  const totalBobot = weights.reduce((s, w) => s + w, 0);
  const bobotNorm  = weights.map(w => totalBobot > 0 ? w / totalBobot : 1 / m);

  // Langkah 1: Matriks X
  const X = alternatives.map(a => [...a.nilai]);

  // Langkah 2: Normalisasi R = xij / √(Σxij²)
  const pembagi = [];
  for (let j = 0; j < m; j++) {
    let sq = 0;
    for (let i = 0; i < n; i++) sq += X[i][j] ** 2;
    pembagi[j] = Math.sqrt(sq);
  }
  const R = X.map(row => row.map((v, j) => pembagi[j] ? v / pembagi[j] : 0));

  // Langkah 3: Matriks terbobot V = wj × rij
  const V = R.map(row => row.map((v, j) => v * bobotNorm[j]));

  // Langkah 4: Solusi ideal A+ dan A-
  const Aplus = [], Aminus = [];
  for (let j = 0; j < m; j++) {
    const col = V.map(r => r[j]);
    const mx = Math.max(...col), mn = Math.min(...col);
    Aplus[j]  = criteriaTypes[j] === 'benefit' ? mx : mn;
    Aminus[j] = criteriaTypes[j] === 'benefit' ? mn : mx;
  }

  // Langkah 5: Jarak D+ dan D-
  const Dplus = [], Dminus = [];
  for (let i = 0; i < n; i++) {
    let sp = 0, sm = 0;
    for (let j = 0; j < m; j++) {
      sp += (V[i][j] - Aplus[j])  ** 2;
      sm += (V[i][j] - Aminus[j]) ** 2;
    }
    Dplus[i]  = Math.sqrt(sp);
    Dminus[i] = Math.sqrt(sm);
  }

  // Langkah 6: Nilai preferensi Vi (simpan origIndex agar R/V selalu sinkron dengan ranking)
  const preferensi = alternatives.map((a, i) => {
    const tot = Dplus[i] + Dminus[i];
    return {
      ...a,
      origIndex: i,
      Dplus    : Dplus[i],
      Dminus   : Dminus[i],
      Vi       : tot > 0 ? Dminus[i] / tot : 0,
    };
  }).sort((a, b) => b.Vi - a.Vi)
    .map((p, idx) => ({ ...p, ranking: idx + 1 }));

  return { X, R, V, Aplus, Aminus, Dplus, Dminus, pembagi, bobotNorm, preferensi };
}
