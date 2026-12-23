/**
 * pemilihan.js — Controller wizard, data dari API MySQL
 */

const KRITERIA = [
  { label: 'Harga',    satuan: 'Juta Rp', type: 'cost'    },
  { label: 'RAM',      satuan: 'GB',      type: 'benefit' },
  { label: 'Storage',  satuan: 'GB',      type: 'benefit' },
  { label: 'Prosesor', satuan: 'GHz',     type: 'benefit' },
  { label: 'Berat',    satuan: 'Kg',      type: 'cost'    },
  { label: 'Baterai',  satuan: 'Jam',     type: 'benefit' },
];

const ICONS = {
  kuliah       : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  office       : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  desain_ringan: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>`,
  desain       : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 9h6M9 12h6M9 15h4"/></svg>`,
  gaming       : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  all          : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/></svg>`,
};

let state = { profil: null, budgetMax: 15, hasil: null, filterFallback: false };

document.addEventListener('DOMContentLoaded', async () => {
  renderKategori();
  initCardTilt();

  // Jika dibuka dari kartu kategori beranda (?profil=kuliah, dst.)
  const paramProfil = new URLSearchParams(location.search).get('profil');
  if (paramProfil && PROFIL_KEBUTUHAN[paramProfil]) {
    setTimeout(() => pilihKat(paramProfil, false), 180);
  }

  await updateBudget();
});

/* ── Step 1 ─────────────────────────────────────────── */
function renderKategori() {
  const grid = document.getElementById('kat-grid');
  grid.innerHTML = Object.entries(PROFIL_KEBUTUHAN).map(([key, p]) => {
    const theme = KAT_THEMES[key] || KAT_THEMES.all;
    const svg   = KAT_CARTOONS[key] || KAT_CARTOONS.all;
    return `
      <div class="kat-card" id="kc-${key}" role="button" tabindex="0"
           aria-pressed="false" aria-label="Pilih kategori ${p.label}"
           style="--kat-bg:${theme.bg};--kat-accent:${theme.accent}"
           onclick="pilihKat('${key}')"
           onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();pilihKat('${key}');}">
        <div class="kat-card-inner">
          <!-- Sisi Depan -->
          <div class="kat-card-face kat-card-front">
            <div class="kat-sheen"></div>
            <div class="kat-card-top">
              <div class="kat-card-icon">${ICONS[key] || ICONS.all}</div>
            </div>
            <div class="kat-card-label">${p.label}</div>
            <div class="kat-card-desc">${p.desc}</div>
          </div>
          <!-- Sisi Belakang (Kartun 3D Beranimasi) -->
          <div class="kat-card-face kat-card-back">
            <div class="kat-sheen"></div>
            <div class="kat-back-top">
              <span class="kat-back-tag">${theme.tag}</span>
              <span class="kat-back-check" aria-hidden="true">✓</span>
            </div>
            <div class="kat-stage">${svg}</div>
            <div class="kat-back-label">${p.label}</div>
          </div>
        </div>
      </div>`;
  }).join('');
}

function initCardTilt() {
  document.querySelectorAll('.kat-card').forEach(card => {
    let tiltTimer = null;

    card.addEventListener('pointerenter', e => {
      if (e.pointerType === 'touch') return;
      clearTimeout(tiltTimer);
      tiltTimer = setTimeout(() => card.classList.add('is-ready-tilt'), 520);
    });

    card.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 16;   // max ±8deg
      const ry = (px - 0.5) * 18;   // max ±9deg
      card.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
      card.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
      card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
      card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
      card.classList.add('is-tilting');
    });

    card.addEventListener('pointerleave', () => {
      clearTimeout(tiltTimer);
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.classList.remove('is-tilting', 'is-ready-tilt');
    });
  });
}

function pilihKat(key, scrollPreview = false) {
  const card = document.getElementById(`kc-${key}`);
  if (!card) return;

  const sameCard = state.profil === key;
  state.profil = key;

  document.querySelectorAll('.kat-card').forEach(c => {
    const isSelected = c.id === `kc-${key}`;
    c.classList.toggle('selected', isSelected);
    c.setAttribute('aria-pressed', String(isSelected));
    if (!isSelected) c.classList.remove('kat-bounce');
  });

  // Re-trigger animasi pantul saat kartu diklik
  card.classList.remove('kat-bounce');
  void card.offsetWidth;
  card.classList.add('kat-bounce');

  if (!sameCard) {
    renderKatPreview(key);
  }

  document.getElementById('btn-next-1').disabled = false;

  if (scrollPreview) {
    document.getElementById('kat-preview-panel')
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function renderKatPreview(key) {
  const panel = document.getElementById('kat-preview-panel');
  const p     = PROFIL_KEBUTUHAN[key];
  const theme = KAT_THEMES[key] || KAT_THEMES.all;
  const svg   = KAT_CARTOONS[key] || KAT_CARTOONS.all;
  if (!panel || !p) return;

  const bobotBars = KRITERIA.map((k, i) => {
    const val = p.bobot[i];
    const pct = (val / 5) * 100;
    return `
      <div class="kp-bar-item">
        <span class="kp-bar-name">${k.label}</span>
        <div class="kp-bar-track">
          <div class="kp-bar-fill" style="--w:${pct}%"></div>
        </div>
        <span class="kp-bar-val">${val}/5</span>
      </div>`;
  }).join('');

  panel.style.setProperty('--kat-bg', theme.bg);
  panel.style.setProperty('--kat-accent', theme.accent);
  panel.innerHTML = `
    <div class="kp-avatar">${svg}</div>
    <div class="kp-info">
      <div class="kp-eyebrow">Kategori Dipilih • ${theme.tag}</div>
      <div class="kp-title">${p.label}</div>
      <p class="kp-desc">${p.desc}</p>
      <div class="kp-bars">${bobotBars}</div>
    </div>`;
  panel.classList.remove('hidden', 'kp-enter');
  void panel.offsetWidth;
  panel.classList.add('kp-enter');
}

function keStep2() {
  if (!state.profil) return;
  goTo(2);
}

/* ── Step 2 ─────────────────────────────────────────── */
async function updateBudget() {
  const v = parseFloat(document.getElementById('slider-budget').value);
  state.budgetMax = v;
  document.getElementById('budget-display').textContent = `Rp ${v.toFixed(1)} Juta`;

  try {
    const all = await dbGetAll({ max_harga: v });
    document.getElementById('budget-count').innerHTML = `
      <span class="budget-count-num">${all.length}</span>
      <span>laptop tersedia</span>`;
  } catch (_) {
    document.getElementById('budget-count').innerHTML =
      `<span>Tidak dapat memuat data.</span>`;
  }
}

function keStep1() { goTo(1); }

async function keStep3() {
  const profil = PROFIL_KEBUTUHAN[state.profil];

  document.getElementById('loading').classList.add('show');

  try {
    // Ambil semua laptop dalam budget dari API
    let pool = await dbGetAll({ max_harga: state.budgetMax });

    // Filter kategori di sisi client (lebih fleksibel)
    state.filterFallback = false;
    if (profil.kategori_filter) {
      const f = pool.filter(l => l.kategori.some(c => profil.kategori_filter.includes(c)));
      if (f.length >= 2) {
        pool = f;
      } else {
        state.filterFallback = true;
      }
    }

    if (pool.length < 2) {
      showToast('Terlalu sedikit laptop dalam budget ini. Coba naikkan budget.', 'error');
      document.getElementById('loading').classList.remove('show');
      return;
    }

    const alts  = pool.map(l => ({
      ...l,
      nilai: [
        parseFloat(l.harga),
        parseInt(l.ram),
        parseInt(l.storage),
        parseFloat(l.prosesor_ghz),
        parseFloat(l.berat),
        parseFloat(l.baterai),
      ],
    }));
    const types = KRITERIA.map(k => k.type);
    state.hasil = hitungTopsisLengkap(alts, profil.bobot, types);

    document.getElementById('loading').classList.remove('show');
    renderHasil();
    goTo(3);
  } catch (err) {
    document.getElementById('loading').classList.remove('show');
    showToast('Gagal memuat data: ' + err.message, 'error');
  }
}

/* ── Step 3 ─────────────────────────────────────────── */
function renderHasil() {
  const h    = state.hasil;
  const rank = h.preferensi;
  const p    = PROFIL_KEBUTUHAN[state.profil];

  const fallbackNote = state.filterFallback
    ? `<span class="rsep">|</span><span>Filter diperluas (semua kategori)</span>`
    : '';
  document.getElementById('result-summary').innerHTML = `
    <span>${p.label}</span><span class="rsep">|</span>
    <span>Budget s.d. Rp ${state.budgetMax.toFixed(1)} Juta</span>
    <span class="rsep">|</span>
    <span>${rank.length} laptop dianalisis</span>${fallbackNote}`;

  const best = rank[0];
  document.getElementById('result-top').innerHTML = `
    <div class="top-pick">
      <div class="top-crown">Rekomendasi Terbaik</div>
      <div class="top-body">
        <div class="top-img-wrap">
          <img src="${best.img || ''}" alt="${best.nama}" class="top-img"
               onerror="this.src='https://placehold.co/270x178/e2e8f0/64748b?text=${encodeURIComponent(best.nama)}'"/>
          <div class="top-badge">#1</div>
        </div>
        <div class="top-info">
          <div class="top-merek">${best.merek}</div>
          <div class="top-nama">${best.nama}</div>
          <div class="top-harga">Rp ${(+best.harga).toFixed(1)} Juta</div>
          <p class="top-desc">${best.deskripsi || ''}</p>
          <div class="top-specs">${chips(best)}</div>
          <div class="top-vi">
            <span class="vi-label">Skor TOPSIS</span>
            <div class="vi-track"><div class="vi-fill" style="width:${(best.Vi*100).toFixed(1)}%"></div></div>
            <span class="vi-pct">${(best.Vi*100).toFixed(1)}%</span>
          </div>
        </div>
      </div>
    </div>`;

  document.getElementById('result-others').innerHTML = rank.slice(1, 5).map(l => `
    <div class="other-card">
      <div class="other-rank">#${l.ranking}</div>
      <img src="${l.img || ''}" alt="${l.nama}" class="other-img"
           onerror="this.src='https://placehold.co/210x125/e2e8f0/64748b?text=${encodeURIComponent(l.nama)}'"/>
      <div class="other-merek">${l.merek}</div>
      <div class="other-nama">${l.nama}</div>
      <div class="other-harga">Rp ${(+l.harga).toFixed(1)} Juta</div>
      <div class="other-specs">${chips(l)}</div>
      <div class="other-vi">
        <div class="vi-track">
          <div class="vi-fill vi-fill-muted" style="width:${(l.Vi*100).toFixed(1)}%"></div>
        </div>
        <span class="vi-pct-sm">${(l.Vi*100).toFixed(1)}%</span>
      </div>
    </div>`).join('');

  renderDetail(h);
}

function chips(l) {
  return [
    `${l.ram} GB RAM`,
    `${l.storage} GB`,
    `${l.prosesor_ghz} GHz`,
    `${l.berat} kg`,
    `${l.baterai} jam`,
    `${l.layar ?? 15.6}"`,
  ].map(t => `<span class="spec-chip">${t}</span>`).join('');
}

/* ── Detail TOPSIS ──────────────────────────────────── */
function renderDetail(h) {
  const rank = h.preferensi;
  const f4   = v => (+v).toFixed(4);
  const f2   = v => (+v).toFixed(2);
  const thK  = KRITERIA.map(k =>
    `<th>${k.label}<br><small>${k.type==='benefit'?'↑':'↓'} ${k.satuan}</small></th>`).join('');

  document.getElementById('dt-ranking').innerHTML = `
    <p class="tbl-info">Formula: <code>Vᵢ = Dᵢ⁻ / (Dᵢ⁺ + Dᵢ⁻)</code></p>
    <div class="table-wrap"><table>
      <thead><tr><th>Rank</th><th>Laptop</th><th>Harga</th><th>D⁺</th><th>D⁻</th><th>Vi</th><th>Skor</th></tr></thead>
      <tbody>${rank.map(p => {
        const pct = (p.Vi*100).toFixed(1);
        return `<tr class="${p.ranking<=3?'row-top'+p.ranking:''}">
          <td class="tc">${p.ranking}</td>
          <td><strong>${p.nama}</strong></td>
          <td>Rp ${f2(p.harga)}Jt</td>
          <td class="tr dplus">${f4(p.Dplus)}</td>
          <td class="tr dminus">${f4(p.Dminus)}</td>
          <td class="tr"><strong>${f4(p.Vi)}</strong></td>
          <td class="td-bar">
            <div class="mini-bar"><div class="mini-fill" style="width:${pct}%"></div></div>
            <span>${pct}%</span>
          </td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;

  document.getElementById('dt-norm').innerHTML = `
    <p class="tbl-info">Formula: <code>rᵢⱼ = xᵢⱼ / √(Σxᵢⱼ²)</code> &nbsp;(diurutkan sesuai ranking)</p>
    <p class="tbl-info">Pembagi: ${KRITERIA.map((k, j) => {
      const div = h.pembagi ? h.pembagi[j] : Math.sqrt(rank.reduce((s, r) => s + r.nilai[j] ** 2, 0));
      return `${k.label} = ${div.toFixed(4)}`;
    }).join(' &nbsp;|&nbsp; ')}</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Rank</th><th>Laptop</th>${thK}</tr></thead>
      <tbody>${rank.map(p => {
        const row = h.R[p.origIndex] || [];
        return `<tr class="${p.ranking<=3?'row-top'+p.ranking:''}">
          <td class="tc">${p.ranking}</td>
          <td><strong>${p.nama}</strong></td>
          ${row.map(v => `<td class="tr">${f4(v)}</td>`).join('')}
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;

  const sumW = h.bobotNorm.reduce((s, w) => s + w, 0);
  document.getElementById('dt-bobot').innerHTML = `
    <p class="tbl-info">Formula: <code>vᵢⱼ = wⱼ × rᵢⱼ</code> &nbsp;(Σwⱼ = ${sumW.toFixed(4)}, diurutkan sesuai ranking)</p>
    <p class="tbl-info">Bobot: ${h.bobotNorm.map((w, j) =>
      `${KRITERIA[j].label} = ${f4(w)}`).join(' &nbsp;|&nbsp; ')}</p>
    <div class="table-wrap"><table>
      <thead><tr><th>Rank</th><th>Laptop</th>${thK}</tr></thead>
      <tbody>${rank.map(p => {
        const row = h.V[p.origIndex] || [];
        return `<tr class="${p.ranking<=3?'row-top'+p.ranking:''}">
          <td class="tc">${p.ranking}</td>
          <td><strong>${p.nama}</strong></td>
          ${row.map(v => `<td class="tr">${f4(v)}</td>`).join('')}
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;

  document.getElementById('dt-ideal').innerHTML = `
    <p class="tbl-info">A⁺: max (Benefit) / min (Cost) &nbsp;|&nbsp; A⁻: min (Benefit) / max (Cost)</p>
    <div class="ideal-boxes">
      <div class="ideal-box iplus">
        <div class="ideal-box-title">Solusi Ideal Positif (A⁺)</div>
        <div class="ideal-chips">${h.Aplus.map((v, j) => `
          <div class="ideal-chip">
            <div class="ic-label">${KRITERIA[j].label}</div>
            <div class="ic-val">${f4(v)}</div>
            <div class="ic-type">${KRITERIA[j].type==='benefit'?'max':'min'}</div>
          </div>`).join('')}</div>
      </div>
      <div class="ideal-box iminus">
        <div class="ideal-box-title">Solusi Ideal Negatif (A⁻)</div>
        <div class="ideal-chips">${h.Aminus.map((v, j) => `
          <div class="ideal-chip">
            <div class="ic-label">${KRITERIA[j].label}</div>
            <div class="ic-val">${f4(v)}</div>
            <div class="ic-type">${KRITERIA[j].type==='benefit'?'min':'max'}</div>
          </div>`).join('')}</div>
      </div>
    </div>`;

  document.getElementById('dt-jarak').innerHTML = `
    <p class="tbl-info">
      Formula: <code>Dᵢ⁺ = √Σ(vᵢⱼ−Aⱼ⁺)²</code> &nbsp;|&nbsp;
      <code>Dᵢ⁻ = √Σ(vᵢⱼ−Aⱼ⁻)²</code>
    </p>
    <div class="table-wrap"><table>
      <thead><tr>
        <th>Rank</th><th>Laptop</th><th>Harga</th><th>D⁺</th><th>D⁻</th><th>D⁺+D⁻</th><th>Vi</th>
      </tr></thead>
      <tbody>${rank.map(p => {
        const tot = p.Dplus + p.Dminus;
        return `<tr class="${p.ranking<=3?'row-top'+p.ranking:''}">
          <td class="tc">${p.ranking}</td>
          <td><strong>${p.nama}</strong></td>
          <td>Rp ${f2(p.harga)}Jt</td>
          <td class="tr dplus">${f4(p.Dplus)}</td>
          <td class="tr dminus">${f4(p.Dminus)}</td>
          <td class="tr">${f4(tot)}</td>
          <td class="tr"><strong>${f4(p.Vi)}</strong></td>
        </tr>`;
      }).join('')}</tbody>
    </table></div>`;
}

/* ── Helpers ────────────────────────────────────────── */
function goTo(n) {
  [1, 2, 3].forEach(i => {
    document.getElementById(`page-${i}`).classList.toggle('hidden', i !== n);
    const w = document.getElementById(`wiz${i}`);
    w.classList.toggle('active', i === n);
    w.classList.toggle('done',   i < n);
  });
  [1, 2].forEach(i =>
    document.getElementById(`wl${i}`)?.classList.toggle('done', i < n));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleDetail() {
  const el  = document.getElementById('detail-panel');
  const btn = document.getElementById('btn-detail');
  const hide = !el.classList.contains('hidden');
  el.classList.toggle('hidden', hide);
  btn.textContent = hide
    ? 'Lihat Detail Perhitungan TOPSIS'
    : 'Tutup Detail';
}

function switchTab(id, btn) {
  document.querySelectorAll('.dtab-content').forEach(t => t.classList.add('hidden'));
  document.querySelectorAll('.dtab').forEach(b => b.classList.remove('active'));
  document.getElementById(id).classList.remove('hidden');
  btn.classList.add('active');
}

async function resetPil() {
  state = { profil: null, budgetMax: 15, hasil: null, filterFallback: false };
  document.getElementById('slider-budget').value = 15;
  document.querySelectorAll('.kat-card').forEach(c => {
    c.classList.remove('selected', 'kat-bounce');
    c.setAttribute('aria-pressed', 'false');
  });
  document.getElementById('kat-preview-panel')?.classList.add('hidden');
  document.getElementById('btn-next-1').disabled = true;
  await updateBudget();
  goTo(1);
}
