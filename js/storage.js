/**
 * storage.js — Dual-mode storage
 *
 * MODE API  : fetch() → PHP → MySQL  (saat jalan via http://localhost)
 * MODE LOCAL: localStorage            (saat buka langsung file://)
 *
 * Mode ditentukan otomatis saat halaman pertama kali dimuat.
 * Semua fungsi dbXxx() mengembalikan Promise di kedua mode.
 */

(function () {

  /* ── Deteksi mode ─────────────────────────────────────
   * Coba ping API. Kalau berhasil → mode API.
   * Kalau gagal (file://, server mati, dsb.) → mode LOCAL.
   * Hasil disimpan di sessionStorage agar tidak ping ulang
   * setiap navigasi halaman.
   */
  const STORAGE_KEY = 'laptopfinder_db';
  const FORCE_LOCAL = true;  // Set ke false jika ingin menghubungkan ke MySQL/API
  const inPages     = location.pathname.includes('/pages/');
  const API_BASE    = inPages ? '../api/laptops.php' : 'api/laptops.php';

  let useApi = false;   // akan di-set setelah ping

  async function detectMode() {
    if (FORCE_LOCAL || location.protocol === 'file:') {
      useApi = false;
      return;
    }
    try {
      const res = await fetch(API_BASE, { method: 'GET' });
      useApi = res.ok;
    } catch (_) {
      useApi = false;
    }
  }

  /* ── localStorage helpers ─────────────────────────────*/
  function localLoad() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    const seed = (typeof LAPTOP_DB !== 'undefined') ? LAPTOP_DB.map(l => ({ ...l })) : [];
    localSave(seed);
    return seed;
  }

  function localSave(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  /* ── API fetch helper ─────────────────────────────────*/
  async function apiFetch(url, options = {}) {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      ...options,
    });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || `HTTP ${res.status}`);
    return json;
  }

  /* ══════════════════════════════════════════════════════
     PUBLIC API — semua kembalikan Promise
  ══════════════════════════════════════════════════════ */

  window.dbGetAll = async function (params = {}) {
    if (useApi) {
      const qs = new URLSearchParams(params).toString();
      return apiFetch(API_BASE + (qs ? '?' + qs : ''));
    }
    // LOCAL — filter max_harga di client
    let data = localLoad();
    if (params.max_harga !== undefined) {
      data = data.filter(l => l.harga <= parseFloat(params.max_harga));
    }
    return data;
  };

  window.dbGetById = async function (id) {
    if (useApi) return apiFetch(`${API_BASE}?id=${id}`);
    const item = localLoad().find(l => l.id === id);
    if (!item) throw new Error('Laptop tidak ditemukan.');
    return item;
  };

  window.dbAdd = async function (payload) {
    if (useApi) return apiFetch(API_BASE, { method: 'POST', body: JSON.stringify(payload) });
    const data  = localLoad();
    const maxId = data.length ? Math.max(...data.map(l => l.id)) : 0;
    const item  = { ...payload, id: maxId + 1 };
    data.push(item);
    localSave(data);
    return item;
  };

  window.dbUpdate = async function (id, payload) {
    if (useApi) return apiFetch(`${API_BASE}?id=${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    const data = localLoad();
    const idx  = data.findIndex(l => l.id === id);
    if (idx === -1) throw new Error('Laptop tidak ditemukan.');
    data[idx] = { ...data[idx], ...payload, id };
    localSave(data);
    return data[idx];
  };

  window.dbDelete = async function (id) {
    if (useApi) return apiFetch(`${API_BASE}?id=${id}`, { method: 'DELETE' });
    const data = localLoad().filter(l => l.id !== id);
    localSave(data);
    return { message: 'Laptop dihapus.', id };
  };

  window.dbReset = async function () {
    if (useApi) {
      const inP = location.pathname.includes('/pages/');
      const url = (inP ? '../' : '') + 'api/seed.php?confirm=yes';
      const res = await fetch(url);
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Seed gagal.');
      return json;
    }
    localStorage.removeItem(STORAGE_KEY);
    return localLoad();   // otomatis seed dari LAPTOP_DB
  };

  /* Expose mode info */
  window.dbIsApi = () => useApi;

  /* ── Toast ────────────────────────────────────────────*/
  window.showToast = function (msg, type = 'default', duration = 2800) {
    let wrap = document.querySelector('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      document.body.appendChild(wrap);
    }
    const t = document.createElement('div');
    t.className   = 'toast ' + type;
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(() => t.remove(), duration);
  };

  /* ── Active nav ───────────────────────────────────────*/
  function setActiveNav() {
    const path = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link, .nav-links a').forEach(a => {
      const href = (a.getAttribute('href') || '').split('/').pop();
      a.classList.toggle('active', href === path);
    });
  }

  /* ── Navbar 3D Walking Cartoon Parade ─────────────────*/
  function initNavWalker() {
    const navbar = document.getElementById('navbar');
    if (!navbar || navbar.querySelector('.nav-3d-track')) return;

    const walkers = [
      { label: 'TOPSIS', badgeBg: '#FFDC58', shirt: '#4D96FF', skin: '#FFD6B0', hair: '#1E293B', dur: '17s', delay: '-2s',  rev: false, acc: 'laptop' },
      { label: 'RAM?',   badgeBg: '#A9E8B5', shirt: '#FF6B6B', skin: '#F5C6A5', hair: '#4A2C2A', dur: '21s', delay: '-9s',  rev: true,  acc: 'glasses' },
      { label: 'GG!',    badgeBg: '#BFD7FF', shirt: '#6BCB77', skin: '#E0AC69', hair: '#111111', dur: '14s', delay: '-6s',  rev: false, acc: 'headset' },
      { label: 'HEMAT',  badgeBg: '#FFB3B8', shirt: '#FFDC58', skin: '#FFD6B0', hair: '#6D4C41', dur: '23s', delay: '-15s', rev: false, acc: 'cap' },
      { label: 'OK!',    badgeBg: '#FFFDF5', shirt: '#E39BFF', skin: '#F1C27D', hair: '#262626', dur: '18s', delay: '-12s', rev: true,  acc: 'laptop' },
      { label: 'GPU?',   badgeBg: '#FFD1E3', shirt: '#FF9F6B', skin: '#FFD6B0', hair: '#1E293B', dur: '20s', delay: '-4s',  rev: false, acc: 'cap' },
    ];

    const accSvg = (acc) => {
      if (acc === 'headset') {
        return `<path d="M11 8 C11 2, 23 2, 23 8" fill="none" stroke="#111" stroke-width="2.2"/>
                <rect x="9.5" y="7" width="3" height="4.5" rx="1" fill="#FF6B6B" stroke="#111" stroke-width="1"/>
                <rect x="21.5" y="7" width="3" height="4.5" rx="1" fill="#FF6B6B" stroke="#111" stroke-width="1"/>`;
      }
      if (acc === 'cap') {
        return `<path d="M11 6.5 C12 2.2, 22 2.2, 23 6.5 Z" fill="#111"/>
                <line x1="20" y1="6.5" x2="26" y2="6.5" stroke="#111" stroke-width="2.2" stroke-linecap="round"/>`;
      }
      if (acc === 'glasses') {
        return `<circle cx="19.5" cy="8.5" r="2.6" fill="#FFFDF5" fill-opacity=".4" stroke="#111" stroke-width="1.2"/>`;
      }
      return '';
    };

    const walkerHtml = walkers.map((w, i) => `
      <div class="nav-walker${w.rev ? ' rev' : ''}" style="--walk-dur:${w.dur};--walk-delay:${w.delay}">
        <span class="nw-trail" style="background:${w.badgeBg};animation-delay:${(i * -0.25).toFixed(2)}s">${w.label}</span>
        <svg class="nav-walker-svg" viewBox="0 0 38 34" xmlns="http://www.w3.org/2000/svg">
          <g class="nw-leg-l" style="animation-delay:${(i * -0.14).toFixed(2)}s">
            <line x1="14" y1="23" x2="11" y2="31" stroke="#111" stroke-width="4" stroke-linecap="round"/>
            <line x1="14" y1="23" x2="11" y2="31" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
          </g>
          <g class="nw-leg-r" style="animation-delay:${(i * -0.14).toFixed(2)}s">
            <line x1="20" y1="23" x2="23" y2="31" stroke="#111" stroke-width="4" stroke-linecap="round"/>
            <line x1="20" y1="23" x2="23" y2="31" stroke="#1E293B" stroke-width="2" stroke-linecap="round"/>
          </g>
          <g class="nw-body" style="animation-delay:${(i * -0.14).toFixed(2)}s">
            <rect x="10" y="13" width="14" height="12" rx="4" fill="${w.shirt}" stroke="#111" stroke-width="2"/>
            <circle cx="17" cy="8.5" r="6" fill="${w.skin}" stroke="#111" stroke-width="2"/>
            <path d="M11 7.5 C12 2.5, 22 2.5, 23 7.5 C20 5.5, 14 5.5, 11 7.5 Z" fill="${w.hair}" stroke="#111" stroke-width="1.3"/>
            ${accSvg(w.acc)}
            <circle cx="19.5" cy="8.5" r="1.2" fill="#111"/>
            <path d="M18 11 Q20 12.2 21.5 11" fill="none" stroke="#111" stroke-width="1.2" stroke-linecap="round"/>
            <path d="M21 17 L27 17" stroke="${w.skin}" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M21 17 L27 17" stroke="#111" stroke-width="1.4" stroke-linecap="round" opacity=".5"/>
            <rect x="24" y="12" width="10" height="7" rx="1.2" fill="#111" stroke="#111" stroke-width="1.2"/>
            <rect class="nw-screen-glow" x="25.2" y="13.2" width="7.6" height="4.6" rx=".6" fill="#FFDC58" style="animation-delay:${(i * -0.3).toFixed(2)}s"/>
            <rect x="22.5" y="19" width="12.5" height="2.4" rx="1" fill="#FFFDF5" stroke="#111" stroke-width="1.3"/>
          </g>
        </svg>
      </div>
    `).join('');

    const track = document.createElement('div');
    track.className = 'nav-3d-track';
    track.setAttribute('aria-hidden', 'true');
    track.innerHTML = `<div class="nav-3d-floor"></div>${walkerHtml}`;
    navbar.appendChild(track);
  }

  /* ── Hamburger ────────────────────────────────────────*/
  function initNav() {
    setActiveNav();
    initNavWalker();
    const btn   = document.getElementById('nav-hamburger');
    const links = document.getElementById('nav-links');
    if (btn && links) btn.addEventListener('click', () => links.classList.toggle('open'));
  }

  /* ── Scroll reveal ────────────────────────────────────*/
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
      });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
  }

  /* ── 3D background parallax mouse tracking ────────────*/
  function initBg3DParallax() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth <= 900) return;
    document.querySelectorAll('.hero, .sec-has-3d').forEach(section => {
      const bg = section.querySelector('.hero-bg, .sec-3d-bg');
      if (!bg) return;
      section.addEventListener('pointermove', e => {
        const r  = section.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width  - .5) * 2;
        const dy = ((e.clientY - r.top)  / r.height - .5) * 2;
        bg.style.setProperty('--px', `${(dx * 16).toFixed(1)}px`);
        bg.style.setProperty('--py', `${(dy * 12).toFixed(1)}px`);
      });
      section.addEventListener('pointerleave', () => {
        bg.style.setProperty('--px', '0px');
        bg.style.setProperty('--py', '0px');
      });
    });
  }

  /* ── Init ─────────────────────────────────────────────*/
  document.addEventListener('DOMContentLoaded', async () => {
    await detectMode();
    initNav();
    initReveal();
    initBg3DParallax();
  });

})();
