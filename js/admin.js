/**
 * admin.js — CRUD laptop via PHP API (async/await)
 */

let deleteTargetId = null;
let lastFilter     = { q: '', kat: '' };
let isSaving       = false;

document.addEventListener('DOMContentLoaded', async () => {
  await loadAll();
});

/* ══ Load semua data ═════════════════════════════════ */
async function loadAll() {
  try {
    const data = await dbGetAll();
    renderStats(data);
    renderTable(data);
  } catch (err) {
    showToast('Gagal memuat data: ' + err.message, 'error');
  }
}

/* ══ Stats ═══════════════════════════════════════════ */
function renderStats(data) {
  const avg   = data.length ? data.reduce((s, l) => s + l.harga, 0) / data.length : 0;
  const merek = new Set(data.map(l => l.merek)).size;
  const minH  = data.length ? Math.min(...data.map(l => l.harga)) : 0;

  document.getElementById('admin-stats').innerHTML = `
    <div class="stat-card"><div class="stat-card-num">${data.length}</div><div class="stat-card-label">Total Laptop</div></div>
    <div class="stat-card"><div class="stat-card-num">${merek}</div><div class="stat-card-label">Merek</div></div>
    <div class="stat-card"><div class="stat-card-num">${avg.toFixed(1)}</div><div class="stat-card-label">Rata-rata Harga (Jt)</div></div>
    <div class="stat-card"><div class="stat-card-num">${minH.toFixed(1)}</div><div class="stat-card-label">Harga Termurah (Jt)</div></div>`;
}

/* ══ Table ═══════════════════════════════════════════ */
function renderTable(allData) {
  const { q, kat } = lastFilter;
  let data = allData;

  if (q) {
    const needle = q.toLowerCase();
    data = data.filter(l =>
      l.nama.toLowerCase().includes(needle) ||
      l.merek.toLowerCase().includes(needle));
  }
  if (kat) data = data.filter(l => l.kategori.includes(kat));

  const tbody = document.getElementById('admin-tbody');
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="11" class="tc text-muted" style="padding:2rem">Tidak ada laptop ditemukan.</td></tr>`;
  } else {
    tbody.innerHTML = data.map((l, i) => `
      <tr>
        <td class="tc">${i + 1}</td>
        <td><strong>${l.nama}</strong><br>
            <small class="text-muted">${l.prosesor_nama || ''} &middot; ${l.gpu || ''}</small></td>
        <td>${l.merek}</td>
        <td class="tr">${(+l.harga).toFixed(1)} Jt</td>
        <td class="tr">${l.ram} GB</td>
        <td class="tr">${l.storage} GB</td>
        <td class="tr">${l.prosesor_ghz} GHz</td>
        <td class="tr">${l.berat} kg</td>
        <td class="tr">${l.baterai} jam</td>
        <td>${renderKatBadges(l.kategori)}</td>
        <td class="tc">
          <div class="gap-row" style="justify-content:center">
            <button class="btn btn-outline btn-sm"
              onclick='openModal(${JSON.stringify(l).replace(/'/g,"&#39;")})'>Edit</button>
            <button class="btn btn-danger btn-sm"
              onclick="confirmDelete(${l.id})">Hapus</button>
          </div>
        </td>
      </tr>`).join('');
  }

  document.getElementById('admin-count').textContent =
    `Menampilkan ${data.length} dari ${allData.length} laptop`;
}

/* ══ Filter ══════════════════════════════════════════ */
async function filterTable() {
  lastFilter = {
    q  : document.getElementById('search-input').value.trim(),
    kat: document.getElementById('filter-kat').value,
  };
  try {
    const data = await dbGetAll();
    renderTable(data);
  } catch (err) {
    showToast('Gagal memuat data: ' + err.message, 'error');
  }
}

/* ══ Badges ══════════════════════════════════════════ */
const KAT_LABEL = {
  kuliah: 'Kuliah', office: 'Office', desain_ringan: 'Desain Grafis',
  desain: 'Desain Pro', gaming: 'Gaming', video_editing: 'Video', '3d': '3D',
};
const KAT_COLOR = {
  kuliah: '#BFD7FF', office: '#A9E8B5', desain_ringan: '#E9C6FF',
  desain: '#D4B0FF', gaming: '#FFB3B8', video_editing: '#FFD9B3', '3d': '#FFDC58',
};

function renderKatBadges(kats) {
  if (!Array.isArray(kats)) return '';
  return `<div class="kat-badges">${kats.map(k => {
    const bg = KAT_COLOR[k] || '#F4EFE3';
    return `<span class="badge" style="background:${bg};border:var(--b1)">${KAT_LABEL[k] || k}</span>`;
  }).join('')}</div>`;
}

/* ══ Modal ═══════════════════════════════════════════ */
function openModal(laptop) {
  const isEdit = !!laptop;
  document.getElementById('modal-title').textContent = isEdit ? 'Edit Laptop' : 'Tambah Laptop';

  const setVal = (id, v) => { const el = document.getElementById(id); if (el) el.value = v ?? ''; };
  setVal('f-id',           isEdit ? laptop.id : '');
  setVal('f-nama',         isEdit ? laptop.nama : '');
  setVal('f-merek',        isEdit ? laptop.merek : '');
  setVal('f-harga',        isEdit ? laptop.harga : '');
  setVal('f-ram',          isEdit ? laptop.ram : '');
  setVal('f-storage',      isEdit ? laptop.storage : '');
  setVal('f-prosesor',     isEdit ? laptop.prosesor_ghz : '');
  setVal('f-prosesor-nama',isEdit ? laptop.prosesor_nama : '');
  setVal('f-berat',        isEdit ? laptop.berat : '');
  setVal('f-baterai',      isEdit ? laptop.baterai : '');
  setVal('f-layar',        isEdit ? laptop.layar : '');
  setVal('f-gpu',          isEdit ? laptop.gpu : '');
  setVal('f-deskripsi',    isEdit ? laptop.deskripsi : '');

  const kats = isEdit ? (laptop.kategori || []) : [];
  document.querySelectorAll('#kat-checks input').forEach(cb => {
    cb.checked = kats.includes(cb.value);
  });

  clearErrors();
  isSaving = false;
  document.getElementById('modal-backdrop').classList.add('open');
  setTimeout(() => document.getElementById('f-nama')?.focus(), 80);
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  clearErrors();
  isSaving = false;
}

function clearErrors() {
  ['f-nama','f-merek','f-harga','f-ram','f-storage','f-prosesor','f-berat','f-baterai']
    .forEach(id => {
      const el = document.getElementById(id);
      if (el) { el.style.background = ''; el.style.outline = ''; }
    });
  const msgEl = document.getElementById('modal-error-msg');
  if (msgEl) msgEl.textContent = '';
}

function setError(id, msg) {
  if (id) {
    const el = document.getElementById(id);
    if (el) {
      el.style.background = '#FFB3B8';
      el.style.outline    = '3px solid #dc2626';
      el.focus();
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }
  const msgEl = document.getElementById('modal-error-msg');
  if (msgEl) msgEl.textContent = msg;
}

/* ══ Simpan ══════════════════════════════════════════ */
async function simpanLaptop() {
  if (isSaving) return;

  const nama    = (document.getElementById('f-nama')?.value    || '').trim();
  const merek   =  document.getElementById('f-merek')?.value   || '';
  const harga   = parseFloat(document.getElementById('f-harga')?.value);
  const ram     = parseInt(document.getElementById('f-ram')?.value);
  const storage = parseInt(document.getElementById('f-storage')?.value);
  const ghz     = parseFloat(document.getElementById('f-prosesor')?.value);
  const berat   = parseFloat(document.getElementById('f-berat')?.value);
  const baterai = parseFloat(document.getElementById('f-baterai')?.value);
  const kategori = [...document.querySelectorAll('#kat-checks input:checked')].map(cb => cb.value);

  clearErrors();

  const checks = [
    { id: 'f-nama',     ok: nama.length >= 2,               msg: 'Nama laptop wajib diisi (minimal 2 karakter).' },
    { id: 'f-merek',    ok: merek !== '',                   msg: 'Merek wajib dipilih.' },
    { id: 'f-harga',    ok: !isNaN(harga) && harga > 0,     msg: 'Harga wajib diisi, harus lebih dari 0.' },
    { id: 'f-ram',      ok: !isNaN(ram) && ram > 0,         msg: 'RAM wajib dipilih.' },
    { id: 'f-storage',  ok: !isNaN(storage) && storage > 0, msg: 'Storage wajib dipilih.' },
    { id: 'f-prosesor', ok: !isNaN(ghz) && ghz > 0,         msg: 'Kecepatan prosesor wajib diisi, harus lebih dari 0.' },
    { id: 'f-berat',    ok: !isNaN(berat) && berat > 0,     msg: 'Berat wajib diisi, harus lebih dari 0.' },
    { id: 'f-baterai',  ok: !isNaN(baterai) && baterai > 0, msg: 'Baterai wajib diisi, harus lebih dari 0.' },
    { id: null,         ok: kategori.length > 0,             msg: 'Pilih minimal satu kategori.' },
  ];

  for (const c of checks) {
    if (!c.ok) { setError(c.id, c.msg); return; }
  }

  isSaving = true;

  const payload = {
    nama, merek, harga, ram, storage,
    prosesor_ghz : ghz,
    prosesor_nama: (document.getElementById('f-prosesor-nama')?.value || '').trim(),
    berat, baterai,
    layar    : parseFloat(document.getElementById('f-layar')?.value)    || 15.6,
    gpu      : (document.getElementById('f-gpu')?.value       || '').trim(),
    deskripsi: (document.getElementById('f-deskripsi')?.value || '').trim() || 'Belum ada deskripsi.',
    kategori,
    img      : `https://placehold.co/280x180/e2e8f0/475569?text=${encodeURIComponent(nama.split(' ')[0])}`,
  };

  try {
    const id = parseInt(document.getElementById('f-id')?.value);
    if (id) {
      await dbUpdate(id, payload);
      showToast('Laptop berhasil diperbarui.', 'success');
    } else {
      await dbAdd(payload);
      showToast('Laptop baru berhasil ditambahkan.', 'success');
    }
    closeModal();
    await loadAll();
  } catch (err) {
    setError(null, err.message || 'Terjadi kesalahan. Coba lagi.');
  } finally {
    isSaving = false;
  }
}

/* ══ Delete ══════════════════════════════════════════ */
function confirmDelete(id) {
  deleteTargetId = id;
  // Cari nama dari baris tabel yang ada (tanpa request API tambahan)
  const rows = document.querySelectorAll('#admin-tbody tr');
  let nama = '';
  rows.forEach(r => {
    const btn = r.querySelector(`button[onclick="confirmDelete(${id})"]`);
    if (btn) nama = r.querySelector('strong')?.textContent || '';
  });
  document.getElementById('del-nama').textContent = nama;
  document.getElementById('del-backdrop').classList.add('open');
}

function closeDelete() {
  deleteTargetId = null;
  document.getElementById('del-backdrop').classList.remove('open');
}

async function konfirmasiHapus() {
  if (deleteTargetId == null) return;
  try {
    await dbDelete(deleteTargetId);
    showToast('Laptop dihapus.', 'success');
  } catch (err) {
    showToast('Gagal menghapus: ' + err.message, 'error');
  }
  closeDelete();
  await loadAll();
}

/* ══ Reset ke default ════════════════════════════════ */
async function resetData() {
  if (!confirm('Kembalikan semua data ke default? Semua perubahan akan hilang.')) return;

  try {
    const result = await dbReset();
    const msg = (result && result.message) ? result.message : 'Data dikembalikan ke default.';
    showToast(msg, 'success');
    await loadAll();
  } catch (err) {
    showToast('Gagal reset: ' + err.message, 'error');
  }
}

/* ══ Tutup modal klik backdrop ═══════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.modal-backdrop').forEach(bd => {
    bd.addEventListener('click', e => {
      if (e.target === bd) {
        bd.classList.remove('open');
        deleteTargetId = null;
        clearErrors();
        isSaving = false;
      }
    });
  });
});
