/* perhitungan.js — kartu kriteria 3D flip & tabel bobot per profil */

const K_LABEL = ['Harga', 'RAM', 'Storage', 'Prosesor', 'Berat', 'Baterai'];

const KRITERIA_CARDS = [
  {
    code: 'C1',
    name: 'Harga',
    satuan: 'Juta Rupiah',
    type: 'cost',
    bg: '#FFB3B8',
    hint: '↓ Lebih murah lebih baik',
    svg: `
      <svg class="kc-svg" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="109" rx="52" ry="7" fill="#111" opacity=".15"/>
        <!-- Label harga bergoyang -->
        <g class="kc-swing" style="transform-origin:52px 28px">
          <polygon points="36,30 78,30 92,50 78,70 36,70" fill="#FFFDF5" stroke="#111" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="48" cy="50" r="4.5" fill="#FFB3B8" stroke="#111" stroke-width="2"/>
          <text x="68" y="55" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="14" fill="#111">Rp</text>
          <path d="M52 28 Q52 12 68 12" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <!-- Koin lucu memantul -->
        <g class="kc-bounce">
          <circle cx="118" cy="68" r="24" fill="#FFDC58" stroke="#111" stroke-width="2.8"/>
          <circle cx="118" cy="68" r="17" fill="none" stroke="#111" stroke-width="1.8" stroke-dasharray="4 3"/>
          <circle cx="112" cy="65" r="2.6" fill="#111" class="kc-blink" style="transform-origin:118px 65px"/>
          <circle cx="124" cy="65" r="2.6" fill="#111" class="kc-blink" style="transform-origin:118px 65px"/>
          <path d="M113 74 Q118 79 123 74" fill="none" stroke="#111" stroke-width="2.3" stroke-linecap="round"/>
        </g>
        <!-- Panah turun (COST) -->
        <g class="kc-arrow-down">
          <path d="M153 24 L153 56 M145 48 L153 58 L161 48" fill="none" stroke="#111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <!-- Sparkle -->
        <path class="kc-spark" style="transform-origin:24px 86px" d="M24 76 L26 83 L33 85 L26 87 L24 94 L22 87 L15 85 L22 83 Z" fill="#FFFDF5" stroke="#111" stroke-width="2"/>
      </svg>
    `,
  },
  {
    code: 'C2',
    name: 'RAM',
    satuan: 'Gigabyte (GB)',
    type: 'benefit',
    bg: '#BFD7FF',
    hint: '↑ Multitasking makin ngebut',
    svg: `
      <svg class="kc-svg" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="109" rx="58" ry="7" fill="#111" opacity=".15"/>
        <!-- RAM stick karakter -->
        <g class="kc-bob">
          <rect x="26" y="42" width="128" height="44" rx="5" fill="#6BCB77" stroke="#111" stroke-width="2.8"/>
          <!-- Pin emas bawah -->
          <rect x="38" y="86" width="10" height="9" fill="#FFDC58" stroke="#111" stroke-width="2"/>
          <rect x="54" y="86" width="10" height="9" fill="#FFDC58" stroke="#111" stroke-width="2"/>
          <rect x="70" y="86" width="10" height="9" fill="#FFDC58" stroke="#111" stroke-width="2"/>
          <rect x="100" y="86" width="10" height="9" fill="#FFDC58" stroke="#111" stroke-width="2"/>
          <rect x="116" y="86" width="10" height="9" fill="#FFDC58" stroke="#111" stroke-width="2"/>
          <rect x="132" y="86" width="10" height="9" fill="#FFDC58" stroke="#111" stroke-width="2"/>
          <!-- Chip memori dengan mata ceria di tengah -->
          <rect x="37" y="51" width="24" height="24" rx="3" fill="#1E293B" stroke="#111" stroke-width="2"/>
          <rect x="69" y="50" width="42" height="26" rx="4" fill="#1E293B" stroke="#111" stroke-width="2"/>
          <g class="kc-blink" style="transform-origin:90px 61px">
            <circle cx="82" cy="60" r="3" fill="#FFDC58"/>
            <circle cx="98" cy="60" r="3" fill="#FFDC58"/>
          </g>
          <path d="M84 68 Q90 73 96 68" fill="none" stroke="#FFDC58" stroke-width="2.2" stroke-linecap="round"/>
          <rect x="119" y="51" width="24" height="24" rx="3" fill="#1E293B" stroke="#111" stroke-width="2"/>
          <!-- Bar kecepatan LED di atas -->
          <rect x="44" y="25" width="10" height="12" rx="2" fill="#FFDC58" stroke="#111" stroke-width="2" class="kc-led-1"/>
          <rect x="60" y="21" width="10" height="16" rx="2" fill="#4D96FF" stroke="#111" stroke-width="2" class="kc-led-2"/>
          <rect x="76" y="17" width="10" height="20" rx="2" fill="#FF6B6B" stroke="#111" stroke-width="2" class="kc-led-3"/>
        </g>
        <!-- Panah naik (BENEFIT) -->
        <g class="kc-arrow-up">
          <path d="M148 34 L148 12 M140 20 L148 10 L156 20" fill="none" stroke="#111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    `,
  },
  {
    code: 'C3',
    name: 'Storage',
    satuan: 'Gigabyte (GB)',
    type: 'benefit',
    bg: '#FFDC58',
    hint: '↑ Ruang file & aplikasi lega',
    svg: `
      <svg class="kc-svg" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="109" rx="54" ry="7" fill="#111" opacity=".15"/>
        <!-- Blok file melayang masuk SSD -->
        <g class="kc-drop-1">
          <rect x="52" y="12" width="18" height="18" rx="3" fill="#4D96FF" stroke="#111" stroke-width="2.2"/>
          <line x1="56" y1="18" x2="66" y2="18" stroke="#FFFDF5" stroke-width="2"/>
          <line x1="56" y1="23" x2="63" y2="23" stroke="#FFFDF5" stroke-width="2"/>
        </g>
        <g class="kc-drop-2">
          <rect x="108" y="14" width="18" height="16" rx="3" fill="#FF6B6B" stroke="#111" stroke-width="2.2"/>
          <circle cx="117" cy="22" r="3" fill="#FFFDF5"/>
        </g>
        <!-- Bodi SSD lucu -->
        <g class="kc-bob">
          <rect x="44" y="46" width="92" height="52" rx="8" fill="#FFFDF5" stroke="#111" stroke-width="2.8"/>
          <rect x="44" y="46" width="92" height="16" rx="6" fill="#4D96FF" stroke="#111" stroke-width="2.6"/>
          <text x="90" y="58" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="9.5" fill="#FFFDF5">NVMe SSD</text>
          <!-- Wajah -->
          <g class="kc-blink" style="transform-origin:90px 76px">
            <circle cx="78" cy="76" r="3" fill="#111"/>
            <circle cx="102" cy="76" r="3" fill="#111"/>
          </g>
          <path d="M84 83 Q90 88 96 83" fill="none" stroke="#111" stroke-width="2.3" stroke-linecap="round"/>
          <!-- Lampu status -->
          <circle cx="56" cy="88" r="3.5" fill="#6BCB77" stroke="#111" stroke-width="1.5" class="kc-pulse"/>
        </g>
        <!-- Sparkle -->
        <path class="kc-spark" style="transform-origin:28px 54px" d="M28 45 L30 51 L37 53 L30 55 L28 62 L26 55 L19 53 L26 51 Z" fill="#FFFDF5" stroke="#111" stroke-width="2"/>
        <g class="kc-arrow-up">
          <path d="M156 54 L156 26 M148 34 L156 24 L164 34" fill="none" stroke="#111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    `,
  },
  {
    code: 'C4',
    name: 'Prosesor',
    satuan: 'GHz (kecepatan clock)',
    type: 'benefit',
    bg: '#D8C7FF',
    hint: '↑ Komputasi & render cepat',
    svg: `
      <svg class="kc-svg" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="109" rx="48" ry="7" fill="#111" opacity=".15"/>
        <!-- Pin CPU kiri kanan atas bawah -->
        <g class="kc-bob">
          <g stroke="#111" stroke-width="3.2" stroke-linecap="round">
            <line x1="68" y1="22" x2="68" y2="32"/><line x1="82" y1="22" x2="82" y2="32"/>
            <line x1="98" y1="22" x2="98" y2="32"/><line x1="112" y1="22" x2="112" y2="32"/>
            <line x1="68" y1="88" x2="68" y2="98"/><line x1="82" y1="88" x2="82" y2="98"/>
            <line x1="98" y1="88" x2="98" y2="98"/><line x1="112" y1="88" x2="112" y2="98"/>
            <line x1="50" y1="42" x2="60" y2="42"/><line x1="50" y1="54" x2="60" y2="54"/>
            <line x1="50" y1="66" x2="60" y2="66"/><line x1="50" y1="78" x2="60" y2="78"/>
            <line x1="120" y1="42" x2="130" y2="42"/><line x1="120" y1="54" x2="130" y2="54"/>
            <line x1="120" y1="66" x2="130" y2="66"/><line x1="120" y1="78" x2="130" y2="78"/>
          </g>
          <!-- Badan CPU -->
          <rect x="60" y="30" width="60" height="60" rx="8" fill="#1E293B" stroke="#111" stroke-width="2.8"/>
          <rect x="69" y="39" width="42" height="42" rx="5" fill="#FFDC58" stroke="#111" stroke-width="2.2" class="kc-core"/>
          <!-- Wajah keren CPU -->
          <g class="kc-blink" style="transform-origin:90px 56px">
            <circle cx="81" cy="56" r="3" fill="#111"/>
            <circle cx="99" cy="56" r="3" fill="#111"/>
          </g>
          <path d="M82 67 Q90 73 98 67" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>
        </g>
        <!-- Petir kiri & kanan -->
        <polygon class="kc-spark" style="transform-origin:30px 44px" points="32,26 20,46 29,46 25,62 41,40 31,40" fill="#FF6B6B" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>
        <polygon class="kc-spark" style="transform-origin:152px 58px;animation-delay:.4s" points="154,40 142,60 151,60 147,76 163,54 153,54" fill="#6BCB77" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>
      </svg>
    `,
  },
  {
    code: 'C5',
    name: 'Berat',
    satuan: 'Kilogram (Kg)',
    type: 'cost',
    bg: '#FFE0B2',
    hint: '↓ Lebih ringan mudah dibawa',
    svg: `
      <svg class="kc-svg" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="109" rx="52" ry="7" fill="#111" opacity=".15"/>
        <!-- Bulu ringan melayang -->
        <g class="kc-feather" style="transform-origin:90px 58px">
          <path d="M62 86 C68 50, 96 22, 134 20 C128 52, 108 78, 72 88 Z" fill="#FFFDF5" stroke="#111" stroke-width="2.8" stroke-linejoin="round"/>
          <path d="M56 96 Q88 64 130 24" fill="none" stroke="#FF6B6B" stroke-width="3" stroke-linecap="round"/>
          <!-- Wajah imut di bulu -->
          <g class="kc-blink" style="transform-origin:96px 54px">
            <circle cx="91" cy="54" r="2.6" fill="#111"/>
            <circle cx="102" cy="51" r="2.6" fill="#111"/>
          </g>
          <path d="M94 60 Q99 63 103 58" fill="none" stroke="#111" stroke-width="2.1" stroke-linecap="round"/>
        </g>
        <!-- Garis angin lembut -->
        <g class="kc-wind" stroke="#111" stroke-width="2.2" stroke-linecap="round" opacity=".55">
          <line x1="22" y1="42" x2="54" y2="42"/>
          <line x1="16" y1="58" x2="46" y2="58"/>
          <line x1="26" y1="74" x2="50" y2="74"/>
        </g>
        <!-- Panah turun (COST) -->
        <g class="kc-arrow-down">
          <path d="M153 38 L153 72 M145 64 L153 74 L161 64" fill="none" stroke="#111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    `,
  },
  {
    code: 'C6',
    name: 'Baterai',
    satuan: 'Jam (daya tahan)',
    type: 'benefit',
    bg: '#A9E8B5',
    hint: '↑ Tahan lama seharian',
    svg: `
      <svg class="kc-svg" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <ellipse cx="90" cy="109" rx="54" ry="7" fill="#111" opacity=".15"/>
        <!-- Baterai karakter -->
        <g class="kc-bob">
          <rect x="132" y="48" width="10" height="24" rx="2" fill="#1E293B" stroke="#111" stroke-width="2.4"/>
          <rect x="38" y="34" width="96" height="52" rx="8" fill="#FFFDF5" stroke="#111" stroke-width="2.8"/>
          <!-- Bar daya mengisi berurutan -->
          <rect x="46" y="42" width="22" height="36" rx="3" fill="#6BCB77" stroke="#111" stroke-width="2" class="kc-chg-1"/>
          <rect x="74" y="42" width="22" height="36" rx="3" fill="#FFDC58" stroke="#111" stroke-width="2" class="kc-chg-2"/>
          <rect x="102" y="42" width="22" height="36" rx="3" fill="#4D96FF" stroke="#111" stroke-width="2" class="kc-chg-3"/>
          <!-- Wajah imut di tengah -->
          <g class="kc-blink" style="transform-origin:85px 57px">
            <circle cx="79" cy="56" r="2.9" fill="#111"/>
            <circle cx="91" cy="56" r="2.9" fill="#111"/>
          </g>
          <path d="M80 65 Q85 70 90 65" fill="none" stroke="#111" stroke-width="2.3" stroke-linecap="round"/>
        </g>
        <!-- Petir kecil penuh energi -->
        <polygon class="kc-spark" style="transform-origin:24px 36px" points="26,18 14,36 23,36 19,50 34,30 25,30" fill="#FFDC58" stroke="#111" stroke-width="2.1" stroke-linejoin="round"/>
        <!-- Panah naik (BENEFIT) -->
        <g class="kc-arrow-up">
          <path d="M158 42 L158 14 M150 22 L158 12 L166 22" fill="none" stroke="#111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    `,
  },
];

document.addEventListener('DOMContentLoaded', () => {
  renderKriteriaCards();
  initKriteriaTilt();
  renderBobotTable();
});

function renderKriteriaCards() {
  const grid = document.getElementById('kriteria-grid');
  if (!grid) return;

  grid.innerHTML = KRITERIA_CARDS.map(k => {
    const isCost = k.type === 'cost';
    const badgeCls = isCost ? 'badge-red' : 'badge-green';
    const badgeTxt = isCost ? 'Cost' : 'Benefit';
    return `
      <div class="k-card" tabindex="0" style="--k-bg:${k.bg}"
           aria-label="${k.code} ${k.name} (${badgeTxt}) — ${k.hint}">
        <div class="k-card-inner">
          <!-- Sisi Depan -->
          <div class="k-card-face k-card-front">
            <div class="k-sheen"></div>
            <div class="k-num">${k.code}</div>
            <div class="k-body">
              <div class="k-name">${k.name}</div>
              <div class="k-satuan">${k.satuan}</div>
            </div>
            <span class="badge ${badgeCls}">${badgeTxt}</span>
          </div>
          <!-- Sisi Belakang (Kartun 3D Beranimasi) -->
          <div class="k-card-face k-card-back">
            <div class="k-sheen"></div>
            <div class="k-back-top">
              <span class="k-back-code">${k.code} • ${k.name}</span>
              <span class="badge ${badgeCls}">${badgeTxt}</span>
            </div>
            <div class="k-stage">${k.svg}</div>
            <div class="k-back-hint">${k.hint}</div>
          </div>
        </div>
      </div>`;
  }).join('');
}

function initKriteriaTilt() {
  document.querySelectorAll('.k-card').forEach(card => {
    let tiltTimer = null;

    card.addEventListener('pointerenter', e => {
      if (e.pointerType === 'touch') return;
      clearTimeout(tiltTimer);
      tiltTimer = setTimeout(() => card.classList.add('is-ready-tilt'), 500);
    });

    card.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (0.5 - py) * 16;
      const ry = (px - 0.5) * 18;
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

function renderBobotTable() {
  const tbl = document.getElementById('tbl-bobot');
  if (!tbl) return;

  const keys  = Object.keys(PROFIL_KEBUTUHAN);

  // Header
  let html = '<thead><tr><th>Kategori Pengguna</th>';
  K_LABEL.forEach(k => html += `<th class="tr">${k}</th>`);
  html += '<th class="tr">Total</th></tr></thead><tbody>';

  keys.forEach(key => {
    const p = PROFIL_KEBUTUHAN[key];
    const total = p.bobot.reduce((s, w) => s + w, 0);
    const maxW = Math.max(...p.bobot);

    html += `<tr><td><strong>${p.label}</strong></td>`;
    p.bobot.forEach(w => {
      const pct = (w / total * 100).toFixed(1);
      const isMax = w === maxW;
      html += `<td class="tr">
        <span class="${isMax ? 'text-pri fw-700' : ''}">${w}</span>
        <div class="bw-track"><div class="bw-fill${isMax ? ' bw-max' : ''}" style="width:${(w / maxW * 100).toFixed(0)}%"></div></div>
        <small class="bw-pct">${pct}%</small>
      </td>`;
    });
    html += `<td class="tr"><strong>${total}</strong></td></tr>`;
  });

  html += '</tbody>';
  tbl.innerHTML = html;
}

