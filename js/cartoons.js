/**
 * cartoons.js — Ilustrasi & animasi kartun SVG neo-brutalism
 * untuk setiap kartu kategori di halaman Pemilihan.
 */

const KAT_THEMES = {
  kuliah       : { bg: '#FFDC58', accent: '#4D96FF', tag: 'MODE KULIAH',   short: 'Kuliah' },
  office       : { bg: '#BFD7FF', accent: '#FFDC58', tag: 'MODE OFFICE',   short: 'Office' },
  desain_ringan: { bg: '#FFD1E3', accent: '#FF6B6B', tag: 'MODE GRAFIS',   short: 'Grafis' },
  desain       : { bg: '#D8C7FF', accent: '#6BCB77', tag: 'MODE PRO',      short: 'Kreator' },
  gaming       : { bg: '#A9E8B5', accent: '#FF6B6B', tag: 'MODE GAMING',   short: 'Gaming' },
  all          : { bg: '#FFE0B2', accent: '#4D96FF', tag: 'SEMUA MODE',    short: 'Semua' },
};

const KAT_CARTOONS = {
  /* ── 1. KULIAH / PELAJAR ──────────────────────────── */
  kuliah: `
    <svg class="kat-svg kat-svg-kuliah" viewBox="0 0 180 148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <!-- Bayangan lantai -->
      <ellipse cx="90" cy="134" rx="58" ry="8" fill="#111" opacity=".16"/>

      <!-- Elemen mengambang: Kartu A+ -->
      <g class="c-float-slow">
        <rect x="18" y="18" width="32" height="26" rx="4" fill="#FFFDF5" stroke="#111" stroke-width="2.5"/>
        <text x="34" y="36" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="13" fill="#FF6B6B">A+</text>
      </g>

      <!-- Elemen mengambang: Bintang & buku mini -->
      <g class="c-sparkle" style="transform-origin:148px 34px">
        <path d="M148 21 L151 30 L160 33 L151 36 L148 45 L145 36 L136 33 L145 30 Z" fill="#FFFDF5" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>
      </g>
      <g class="c-float-alt">
        <rect x="132" y="66" width="28" height="20" rx="2" fill="#4D96FF" stroke="#111" stroke-width="2.3" transform="rotate(10 146 76)"/>
        <line x1="138" y1="73" x2="153" y2="75" stroke="#FFFDF5" stroke-width="2" stroke-linecap="round"/>
        <line x1="137" y1="79" x2="150" y2="81" stroke="#FFFDF5" stroke-width="2" stroke-linecap="round"/>
      </g>

      <!-- Badan & kepala mahasiswa (mengangguk semangat) -->
      <g class="c-bob">
        <!-- Tali ransel -->
        <rect x="64" y="84" width="52" height="36" rx="14" fill="#2B59C3" stroke="#111" stroke-width="2.8"/>
        <path d="M74 84 L74 114" stroke="#FFDC58" stroke-width="4" stroke-linecap="round"/>
        <path d="M106 84 L106 114" stroke="#FFDC58" stroke-width="4" stroke-linecap="round"/>
        <!-- Kerah baju putih -->
        <path d="M81 84 L90 94 L99 84 Z" fill="#FFFDF5" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>

        <!-- Telinga -->
        <circle cx="65" cy="60" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>
        <circle cx="115" cy="60" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>

        <!-- Kepala -->
        <circle cx="90" cy="58" r="24" fill="#FFD6B0" stroke="#111" stroke-width="2.8"/>

        <!-- Rambut -->
        <path d="M67 52 C68 35, 112 35, 113 52 C106 44, 96 42, 86 46 C77 49, 71 48, 67 52 Z" fill="#222" stroke="#111" stroke-width="2"/>

        <!-- Pipi merona -->
        <ellipse cx="75" cy="66" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".7"/>
        <ellipse cx="105" cy="66" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".7"/>

        <!-- Kacamata bulat -->
        <circle cx="81" cy="59" r="6.5" fill="#FFFDF5" fill-opacity=".45" stroke="#111" stroke-width="2.3"/>
        <circle cx="99" cy="59" r="6.5" fill="#FFFDF5" fill-opacity=".45" stroke="#111" stroke-width="2.3"/>
        <line x1="87.5" y1="59" x2="92.5" y2="59" stroke="#111" stroke-width="2.3"/>

        <!-- Mata berkedip -->
        <g class="c-blink" style="transform-origin:90px 59px">
          <circle cx="81" cy="59" r="2.7" fill="#111"/>
          <circle cx="99" cy="59" r="2.7" fill="#111"/>
          <circle cx="82" cy="58" r=".9" fill="#FFF"/>
          <circle cx="100" cy="58" r=".9" fill="#FFF"/>
        </g>

        <!-- Senyum ceria -->
        <path d="M84 70 Q90 76 96 70" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>

        <!-- Topi toga -->
        <g class="c-cap">
          <rect x="74" y="34" width="32" height="10" rx="2" fill="#1E293B" stroke="#111" stroke-width="2.5"/>
          <polygon points="90,14 126,28 90,41 54,28" fill="#1E293B" stroke="#111" stroke-width="2.6" stroke-linejoin="round"/>
          <circle cx="90" cy="27" r="3" fill="#FFDC58" stroke="#111" stroke-width="1.5"/>
          <!-- Tali rumbai toga bergoyang -->
          <g class="c-tassel" style="transform-origin:123px 28px">
            <path d="M90 27 L123 28 L123 49" fill="none" stroke="#FF6B6B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
            <polygon points="118,56 128,56 125,47 121,47" fill="#FF6B6B" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/>
          </g>
        </g>
      </g>

      <!-- Laptop di depan -->
      <rect x="56" y="102" width="68" height="30" rx="4" fill="#FFFDF5" stroke="#111" stroke-width="2.8"/>
      <rect x="46" y="128" width="88" height="7" rx="3" fill="#4D96FF" stroke="#111" stroke-width="2.5"/>
      <!-- Emblem di punggung laptop -->
      <circle cx="90" cy="117" r="5" fill="#FFDC58" stroke="#111" stroke-width="2"/>
      <!-- Tangan mengetik -->
      <circle class="c-hand-l" cx="55" cy="118" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.4"/>
      <circle class="c-hand-r" cx="125" cy="118" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.4"/>
    </svg>
  `,

  /* ── 2. KERJA / OFFICE ────────────────────────────── */
  office: `
    <svg class="kat-svg kat-svg-office" viewBox="0 0 180 148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="134" rx="60" ry="8" fill="#111" opacity=".16"/>

      <!-- Kartu grafik mengambang -->
      <g class="c-float-slow">
        <rect x="16" y="20" width="40" height="30" rx="4" fill="#FFFDF5" stroke="#111" stroke-width="2.5"/>
        <rect x="23" y="36" width="6" height="9" fill="#4D96FF" stroke="#111" stroke-width="1.5" class="c-bar-1"/>
        <rect x="33" y="28" width="6" height="17" fill="#6BCB77" stroke="#111" stroke-width="1.5" class="c-bar-2"/>
        <rect x="43" y="32" width="6" height="13" fill="#FFDC58" stroke="#111" stroke-width="1.5" class="c-bar-3"/>
      </g>

      <!-- Centang produktif mengambang -->
      <g class="c-float-alt">
        <circle cx="149" cy="34" r="13" fill="#6BCB77" stroke="#111" stroke-width="2.5"/>
        <path d="M143 34 L147 38 L155 29" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </g>

      <!-- Karakter pekerja kantor -->
      <g class="c-bob">
        <!-- Jas & kemeja -->
        <rect x="64" y="84" width="52" height="38" rx="12" fill="#1E293B" stroke="#111" stroke-width="2.8"/>
        <polygon points="81,84 99,84 96,112 84,112" fill="#FFFDF5" stroke="#111" stroke-width="2"/>
        <!-- Dasi merah -->
        <polygon points="88,86 92,86 94,104 90,111 86,104" fill="#FF6B6B" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/>

        <!-- Telinga -->
        <circle cx="65" cy="59" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>
        <circle cx="115" cy="59" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>
        <!-- Kepala -->
        <circle cx="90" cy="57" r="24" fill="#FFD6B0" stroke="#111" stroke-width="2.8"/>
        <!-- Rambut rapi -->
        <path d="M66 53 C67 30, 113 30, 114 53 C109 42, 100 40, 88 42 C78 44, 71 46, 66 53 Z" fill="#3B2F2F" stroke="#111" stroke-width="2.3"/>
        <path d="M74 39 Q90 29 108 38" fill="none" stroke="#5A4646" stroke-width="2.2" stroke-linecap="round"/>

        <!-- Pipi -->
        <ellipse cx="75" cy="65" rx="4.5" ry="2.5" fill="#FF8FA3" opacity=".65"/>
        <ellipse cx="105" cy="65" rx="4.5" ry="2.5" fill="#FF8FA3" opacity=".65"/>

        <!-- Mata -->
        <g class="c-blink" style="transform-origin:90px 58px">
          <circle cx="81" cy="58" r="3" fill="#111"/>
          <circle cx="99" cy="58" r="3" fill="#111"/>
          <circle cx="82" cy="57" r="1" fill="#FFF"/>
          <circle cx="100" cy="57" r="1" fill="#FFF"/>
        </g>

        <!-- Alis & senyum percaya diri -->
        <path d="M76 51 Q81 49 85 51" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/>
        <path d="M95 51 Q99 49 104 51" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/>
        <path d="M84 69 Q90 74 96 69" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>
      </g>

      <!-- Laptop kerja -->
      <rect x="44" y="102" width="66" height="29" rx="4" fill="#FFFDF5" stroke="#111" stroke-width="2.8"/>
      <rect x="36" y="127" width="82" height="7" rx="3" fill="#1E293B" stroke="#111" stroke-width="2.5"/>
      <rect x="69" y="111" width="16" height="11" rx="2" fill="#FFDC58" stroke="#111" stroke-width="2"/>
      <!-- Tangan -->
      <circle class="c-hand-l" cx="44" cy="117" r="5.5" fill="#FFD6B0" stroke="#111" stroke-width="2.3"/>
      <circle class="c-hand-r" cx="110" cy="117" r="5.5" fill="#FFD6B0" stroke="#111" stroke-width="2.3"/>

      <!-- Cangkir kopi + uap naik -->
      <g>
        <path class="c-steam-1" d="M133 98 Q130 92 134 86 Q137 81 134 76" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/>
        <path class="c-steam-2" d="M142 98 Q145 92 141 86 Q138 81 142 76" fill="none" stroke="#111" stroke-width="2" stroke-linecap="round"/>
        <path d="M148 110 C156 110, 156 123, 148 123" fill="none" stroke="#111" stroke-width="2.8"/>
        <rect x="126" y="104" width="22" height="26" rx="4" fill="#FFDC58" stroke="#111" stroke-width="2.6"/>
        <line x1="126" y1="112" x2="148" y2="112" stroke="#111" stroke-width="2"/>
      </g>
    </svg>
  `,

  /* ── 3. DESAIN GRAFIS ─────────────────────────────── */
  desain_ringan: `
    <svg class="kat-svg kat-svg-grafis" viewBox="0 0 180 148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="134" rx="58" ry="8" fill="#111" opacity=".16"/>

      <!-- Palet warna mengambang -->
      <g class="c-float-slow">
        <rect x="14" y="20" width="42" height="24" rx="12" fill="#FFFDF5" stroke="#111" stroke-width="2.5"/>
        <circle cx="25" cy="32" r="5" fill="#FF6B6B" stroke="#111" stroke-width="1.5"/>
        <circle cx="36" cy="32" r="5" fill="#FFDC58" stroke="#111" stroke-width="1.5"/>
        <circle cx="47" cy="32" r="5" fill="#4D96FF" stroke="#111" stroke-width="1.5"/>
      </g>

      <!-- Bintang sparkle -->
      <g class="c-sparkle" style="transform-origin:150px 30px">
        <path d="M150 17 L153 27 L163 30 L153 33 L150 43 L147 33 L137 30 L147 27 Z" fill="#FFDC58" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>
      </g>

      <!-- Desainer -->
      <g class="c-bob">
        <!-- Sweater garis -->
        <rect x="64" y="84" width="52" height="38" rx="13" fill="#FFFDF5" stroke="#111" stroke-width="2.8"/>
        <rect x="65" y="96" width="50" height="7" fill="#FF6B6B"/>
        <rect x="65" y="109" width="50" height="6" fill="#111"/>

        <!-- Telinga -->
        <circle cx="65" cy="60" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>
        <circle cx="115" cy="60" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>
        <!-- Kepala -->
        <circle cx="90" cy="58" r="24" fill="#FFD6B0" stroke="#111" stroke-width="2.8"/>
        <!-- Rambut poni samping -->
        <path d="M67 55 C66 36, 114 36, 113 55 C106 46, 94 46, 86 50 C78 53, 72 52, 67 55 Z" fill="#5C2D91" stroke="#111" stroke-width="2"/>

        <!-- Pipi -->
        <ellipse cx="75" cy="66" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".75"/>
        <ellipse cx="105" cy="66" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".75"/>

        <!-- Mata berbinar -->
        <g class="c-blink" style="transform-origin:90px 59px">
          <circle cx="81" cy="59" r="3.1" fill="#111"/>
          <circle cx="99" cy="59" r="3.1" fill="#111"/>
          <circle cx="82.2" cy="57.8" r="1.2" fill="#FFF"/>
          <circle cx="100.2" cy="57.8" r="1.2" fill="#FFF"/>
        </g>
        <!-- Senyum -->
        <path d="M84 70 Q90 77 96 70" fill="#FF6B6B" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>

        <!-- Topi baret seniman -->
        <g class="c-cap">
          <ellipse cx="90" cy="34" rx="28" ry="12" transform="rotate(-12 90 34)" fill="#FF6B6B" stroke="#111" stroke-width="2.7"/>
          <path d="M84 22 Q86 15 90 16" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round"/>
        </g>
      </g>

      <!-- Tablet gambar di depan -->
      <rect x="48" y="104" width="76" height="30" rx="5" fill="#1E293B" stroke="#111" stroke-width="2.8"/>
      <rect x="55" y="110" width="62" height="18" rx="2" fill="#FFFDF5" stroke="#111" stroke-width="1.8"/>
      <!-- Goresan warna di layar tablet -->
      <path d="M62 122 Q74 111 86 121 T110 115" fill="none" stroke="#FF6B6B" stroke-width="3" stroke-linecap="round"/>
      <circle cx="62" cy="122" r="2.5" fill="#4D96FF" stroke="#111" stroke-width="1"/>
      <circle cx="110" cy="115" r="2.5" fill="#FFDC58" stroke="#111" stroke-width="1"/>

      <!-- Stylus pen bergerak menggambar -->
      <g class="c-pen" style="transform-origin:100px 118px">
        <rect x="112" y="76" width="9" height="44" rx="4" transform="rotate(28 116 98)" fill="#FFDC58" stroke="#111" stroke-width="2.4"/>
        <polygon points="103,115 109,120 100,124" fill="#111"/>
        <circle cx="117" cy="109" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.4"/>
      </g>
    </svg>
  `,

  /* ── 4. DESAIN PROFESIONAL ────────────────────────── */
  desain: `
    <svg class="kat-svg kat-svg-pro" viewBox="0 0 180 148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="134" rx="60" ry="8" fill="#111" opacity=".16"/>

      <!-- Kubus 3D wireframe mengambang & berputar -->
      <g class="c-float-spin" style="transform-origin:33px 36px">
        <polygon points="33,18 48,27 48,45 33,54 18,45 18,27" fill="#FFFDF5" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/>
        <polygon points="33,18 48,27 33,36 18,27" fill="#FFDC58" stroke="#111" stroke-width="2"/>
        <polygon points="33,36 48,27 48,45 33,54" fill="#6BCB77" stroke="#111" stroke-width="2"/>
        <polygon points="18,27 33,36 33,54 18,45" fill="#4D96FF" stroke="#111" stroke-width="2"/>
      </g>

      <!-- Badge REC berkedip -->
      <g class="c-float-alt">
        <rect x="128" y="18" width="40" height="20" rx="10" fill="#111" stroke="#111" stroke-width="2"/>
        <circle cx="139" cy="28" r="4" fill="#FF6B6B" class="c-rec-dot"/>
        <text x="155" y="32" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="9" fill="#FFFDF5">REC</text>
      </g>

      <!-- Kreator Pro dengan headphone studio -->
      <g class="c-bob-fast">
        <!-- Hoodie kreatif -->
        <rect x="64" y="84" width="52" height="38" rx="13" fill="#111" stroke="#111" stroke-width="2.8"/>
        <path d="M80 84 L90 98 L100 84" fill="#6BCB77" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>

        <!-- Headband headphone -->
        <path d="M62 56 C62 28, 118 28, 118 56" fill="none" stroke="#111" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M62 56 C62 28, 118 28, 118 56" fill="none" stroke="#6BCB77" stroke-width="3" stroke-linecap="round"/>

        <!-- Kepala -->
        <circle cx="90" cy="58" r="23" fill="#FFD6B0" stroke="#111" stroke-width="2.8"/>
        <path d="M68 53 C70 36, 110 36, 112 53 C104 45, 92 43, 82 47 C75 49, 71 50, 68 53 Z" fill="#1E293B" stroke="#111" stroke-width="2"/>

        <!-- Earcups studio -->
        <rect x="57" y="48" width="12" height="22" rx="5" fill="#1E293B" stroke="#111" stroke-width="2.5"/>
        <rect x="111" y="48" width="12" height="22" rx="5" fill="#1E293B" stroke="#111" stroke-width="2.5"/>
        <line x1="63" y1="53" x2="63" y2="65" stroke="#6BCB77" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="117" y1="53" x2="117" y2="65" stroke="#6BCB77" stroke-width="2.5" stroke-linecap="round"/>

        <!-- Pipi -->
        <ellipse cx="76" cy="66" rx="4" ry="2.4" fill="#FF8FA3" opacity=".65"/>
        <ellipse cx="104" cy="66" rx="4" ry="2.4" fill="#FF8FA3" opacity=".65"/>

        <!-- Mata fokus -->
        <g class="c-blink" style="transform-origin:90px 59px">
          <circle cx="81" cy="59" r="2.9" fill="#111"/>
          <circle cx="99" cy="59" r="2.9" fill="#111"/>
          <circle cx="82" cy="58" r="1" fill="#FFF"/>
          <circle cx="100" cy="58" r="1" fill="#FFF"/>
        </g>
        <!-- Senyum tipis keren -->
        <path d="M84 70 Q91 74 96 69" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>
      </g>

      <!-- Monitor video editing -->
      <rect x="40" y="99" width="100" height="33" rx="4" fill="#1E293B" stroke="#111" stroke-width="2.8"/>
      <rect x="46" y="104" width="88" height="22" rx="2" fill="#0F172A"/>
      <!-- Track timeline warna-warni -->
      <rect x="50" y="108" width="26" height="6" rx="1.5" fill="#FF6B6B"/>
      <rect x="79" y="108" width="32" height="6" rx="1.5" fill="#FFDC58"/>
      <rect x="114" y="108" width="16" height="6" rx="1.5" fill="#4D96FF"/>
      <rect x="50" y="117" width="44" height="5" rx="1.5" fill="#6BCB77"/>
      <rect x="97" y="117" width="33" height="5" rx="1.5" fill="#D8C7FF"/>
      <!-- Playhead bergerak -->
      <line class="c-playhead" x1="56" y1="104" x2="56" y2="126" stroke="#FFFDF5" stroke-width="2.5"/>
    </svg>
  `,

  /* ── 5. GAMING ────────────────────────────────────── */
  gaming: `
    <svg class="kat-svg kat-svg-gaming" viewBox="0 0 180 148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="134" rx="58" ry="8" fill="#111" opacity=".16"/>

      <!-- Badge +100 mengambang -->
      <g class="c-float-fast">
        <rect x="14" y="20" width="40" height="22" rx="4" fill="#FFDC58" stroke="#111" stroke-width="2.5"/>
        <text x="34" y="35" text-anchor="middle" font-family="Archivo, sans-serif" font-weight="900" font-size="11" fill="#111">+100</text>
      </g>

      <!-- Petir energi mengambang -->
      <g class="c-sparkle" style="transform-origin:150px 34px">
        <polygon points="152,16 139,35 148,35 144,50 160,30 150,30" fill="#FF6B6B" stroke="#111" stroke-width="2.3" stroke-linejoin="round"/>
      </g>

      <!-- Bintang kecil -->
      <circle cx="28" cy="70" r="4" fill="#FF6B6B" stroke="#111" stroke-width="1.8" class="c-float-alt"/>
      <circle cx="152" cy="76" r="4.5" fill="#4D96FF" stroke="#111" stroke-width="1.8" class="c-float-slow"/>

      <!-- Gamer -->
      <g class="c-bob-fast">
        <!-- Jersey gaming -->
        <rect x="64" y="84" width="52" height="36" rx="13" fill="#FF6B6B" stroke="#111" stroke-width="2.8"/>
        <polygon points="82,84 98,84 90,99" fill="#FFDC58" stroke="#111" stroke-width="2"/>

        <!-- Telinga kucing di headset RGB -->
        <polygon points="65,35 71,19 82,32" fill="#1E293B" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="115,35 109,19 98,32" fill="#1E293B" stroke="#111" stroke-width="2.5" stroke-linejoin="round"/>
        <polygon points="69,33 72,24 79,31" fill="#FF6B6B" class="c-rgb"/>
        <polygon points="111,33 108,24 101,31" fill="#4D96FF" class="c-rgb"/>

        <!-- Headband -->
        <path d="M62 56 C62 29, 118 29, 118 56" fill="none" stroke="#111" stroke-width="6.5"/>
        <path d="M62 56 C62 29, 118 29, 118 56" fill="none" stroke="#FFDC58" stroke-width="2.5"/>

        <!-- Kepala -->
        <circle cx="90" cy="58" r="23" fill="#FFD6B0" stroke="#111" stroke-width="2.8"/>
        <path d="M68 53 C71 38, 109 38, 112 53 C106 47, 100 44, 92 48 C83 43, 75 46, 68 53 Z" fill="#1E293B" stroke="#111" stroke-width="2"/>

        <!-- Earcups + mic -->
        <rect x="57" y="48" width="12" height="22" rx="5" fill="#1E293B" stroke="#111" stroke-width="2.5"/>
        <rect x="111" y="48" width="12" height="22" rx="5" fill="#1E293B" stroke="#111" stroke-width="2.5"/>
        <circle cx="63" cy="59" r="3" fill="#4D96FF" class="c-rgb"/>
        <circle cx="117" cy="59" r="3" fill="#FF6B6B" class="c-rgb"/>
        <path d="M63 68 Q70 76 80 73" fill="none" stroke="#111" stroke-width="2.6" stroke-linecap="round"/>

        <!-- Pipi -->
        <ellipse cx="76" cy="65" rx="4" ry="2.4" fill="#FF8FA3" opacity=".7"/>
        <ellipse cx="104" cy="65" rx="4" ry="2.4" fill="#FF8FA3" opacity=".7"/>

        <!-- Mata semangat -->
        <g class="c-blink" style="transform-origin:90px 58px">
          <circle cx="81" cy="58" r="3.1" fill="#111"/>
          <circle cx="99" cy="58" r="3.1" fill="#111"/>
          <circle cx="82.2" cy="56.8" r="1.2" fill="#FFF"/>
          <circle cx="100.2" cy="56.8" r="1.2" fill="#FFF"/>
        </g>

        <!-- Senyum excited -->
        <path d="M82 69 Q90 79 98 69 Z" fill="#FFFDF5" stroke="#111" stroke-width="2.3" stroke-linejoin="round"/>
      </g>

      <!-- Gamepad bergerak seru -->
      <g class="c-gamepad" style="transform-origin:90px 118px">
        <rect x="52" y="103" width="76" height="28" rx="14" fill="#1E293B" stroke="#111" stroke-width="2.8"/>
        <!-- D-Pad -->
        <rect x="65" y="114" width="16" height="6" rx="1" fill="#FFFDF5"/>
        <rect x="70" y="109" width="6" height="16" rx="1" fill="#FFFDF5"/>
        <!-- Tombol aksi -->
        <circle cx="107" cy="112" r="3.3" fill="#FFDC58"/>
        <circle cx="114" cy="117" r="3.3" fill="#FF6B6B"/>
        <circle cx="107" cy="122" r="3.3" fill="#6BCB77"/>
        <circle cx="100" cy="117" r="3.3" fill="#4D96FF"/>
        <!-- Tangan memegang controller -->
        <circle cx="53" cy="118" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.4"/>
        <circle cx="127" cy="118" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.4"/>
      </g>
    </svg>
  `,

  /* ── 6. SEMUA KEBUTUHAN ───────────────────────────── */
  all: `
    <svg class="kat-svg kat-svg-all" viewBox="0 0 180 148" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="90" cy="134" rx="56" ry="8" fill="#111" opacity=".16"/>

      <!-- Cincin orbit putus-putus -->
      <ellipse cx="90" cy="70" rx="64" ry="26" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="6 6" opacity=".45" transform="rotate(-10 90 70)"/>

      <!-- 4 Mini badge kategori mengorbit -->
      <g class="c-float-slow">
        <circle cx="28" cy="48" r="13" fill="#FFDC58" stroke="#111" stroke-width="2.5"/>
        <path d="M20 48 L28 43 L36 48 L28 53 Z" fill="#111"/>
      </g>
      <g class="c-float-alt">
        <circle cx="152" cy="42" r="13" fill="#BFD7FF" stroke="#111" stroke-width="2.5"/>
        <rect x="145" y="38" width="14" height="10" rx="1.5" fill="#111"/>
        <rect x="149" y="35" width="6" height="4" rx="1" fill="none" stroke="#111" stroke-width="1.8"/>
      </g>
      <g class="c-float-fast">
        <circle cx="32" cy="96" r="12" fill="#FFD1E3" stroke="#111" stroke-width="2.5"/>
        <path d="M27 101 L36 91 L38 93 L29 103 Z" fill="#111"/>
      </g>
      <g class="c-sparkle" style="transform-origin:148px 94px">
        <circle cx="148" cy="94" r="12" fill="#A9E8B5" stroke="#111" stroke-width="2.5"/>
        <polygon points="145,88 155,94 145,100" fill="#111"/>
      </g>

      <!-- Maskot serba bisa -->
      <g class="c-bob">
        <!-- Tangan melambai -->
        <g class="c-wave" style="transform-origin:116px 96px">
          <path d="M112 96 Q128 92 132 78" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round"/>
          <path d="M112 96 Q128 92 132 78" fill="none" stroke="#4D96FF" stroke-width="5" stroke-linecap="round"/>
          <circle cx="132" cy="75" r="7" fill="#FFD6B0" stroke="#111" stroke-width="2.4"/>
        </g>

        <!-- Tangan kiri -->
        <path d="M68 96 Q54 102 52 114" fill="none" stroke="#111" stroke-width="10" stroke-linecap="round"/>
        <path d="M68 96 Q54 102 52 114" fill="none" stroke="#4D96FF" stroke-width="5" stroke-linecap="round"/>
        <circle cx="52" cy="116" r="6.5" fill="#FFD6B0" stroke="#111" stroke-width="2.4"/>

        <!-- Badan -->
        <rect x="65" y="84" width="50" height="44" rx="14" fill="#4D96FF" stroke="#111" stroke-width="2.8"/>
        <!-- Bintang di dada -->
        <path d="M90 95 L93 102 L100 103 L95 108 L96 115 L90 111 L84 115 L85 108 L80 103 L87 102 Z" fill="#FFDC58" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/>

        <!-- Telinga -->
        <circle cx="65" cy="59" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>
        <circle cx="115" cy="59" r="6" fill="#FFD6B0" stroke="#111" stroke-width="2.5"/>
        <!-- Kepala -->
        <circle cx="90" cy="57" r="24" fill="#FFD6B0" stroke="#111" stroke-width="2.8"/>
        <!-- Rambut -->
        <path d="M67 52 C68 33, 112 33, 113 52 C106 43, 96 42, 87 46 C77 48, 72 47, 67 52 Z" fill="#222" stroke="#111" stroke-width="2"/>
        <!-- Jambul lucu -->
        <path d="M88 33 Q92 22 98 29" fill="none" stroke="#222" stroke-width="4" stroke-linecap="round"/>

        <!-- Pipi -->
        <ellipse cx="75" cy="65" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".7"/>
        <ellipse cx="105" cy="65" rx="4.5" ry="2.6" fill="#FF8FA3" opacity=".7"/>

        <!-- Mata -->
        <g class="c-blink" style="transform-origin:90px 58px">
          <circle cx="81" cy="58" r="3" fill="#111"/>
          <circle cx="99" cy="58" r="3" fill="#111"/>
          <circle cx="82" cy="57" r="1.1" fill="#FFF"/>
          <circle cx="100" cy="57" r="1.1" fill="#FFF"/>
        </g>

        <!-- Senyum lebar -->
        <path d="M82 68 Q90 79 98 68 Z" fill="#FFFDF5" stroke="#111" stroke-width="2.2" stroke-linejoin="round"/>
      </g>
    </svg>
  `,
};
