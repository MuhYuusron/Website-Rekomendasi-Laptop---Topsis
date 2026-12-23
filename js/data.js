/**
 * data.js — Database laptop (Indonesia, 2024–2025)
 * Harga dalam juta rupiah, estimasi harga pasaran.
 */

const LAPTOP_DB = [
  /* ENTRY / KULIAH */
  {
    id: 1, nama: "ASUS VivoBook 15 (X1504)", merek: "ASUS",
    harga: 7.5, ram: 8, storage: 512, prosesor_ghz: 2.4, prosesor_nama: "Intel Core i3-1215U",
    berat: 1.80, baterai: 7, layar: 15.6, gpu: "Intel UHD",
    kategori: ["kuliah", "office"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=ASUS+VivoBook+15",
    deskripsi: "Laptop ringan untuk kuliah sehari-hari. Cocok untuk dokumen, browsing, dan presentasi."
  },
  {
    id: 2, nama: "Acer Aspire 3 (A314-36P)", merek: "Acer",
    harga: 6.5, ram: 8, storage: 256, prosesor_ghz: 1.8, prosesor_nama: "Intel Core i3-N305",
    berat: 1.74, baterai: 8, layar: 14.0, gpu: "Intel UHD",
    kategori: ["kuliah", "office"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Acer+Aspire+3",
    deskripsi: "Harga paling terjangkau dengan baterai awet. Pilihan hemat untuk mahasiswa."
  },
  {
    id: 3, nama: "Lenovo IdeaPad Slim 3 (15IAH8)", merek: "Lenovo",
    harga: 8.0, ram: 8, storage: 512, prosesor_ghz: 2.5, prosesor_nama: "Intel Core i5-12450H",
    berat: 1.65, baterai: 7, layar: 15.6, gpu: "Intel UHD",
    kategori: ["kuliah", "office"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Lenovo+IdeaPad+3",
    deskripsi: "Performa solid untuk harganya. Cocok untuk multitasking ringan sehari-hari."
  },

  /* MID-RANGE */
  {
    id: 4, nama: "ASUS VivoBook 15X (K3504)", merek: "ASUS",
    harga: 10.5, ram: 16, storage: 512, prosesor_ghz: 2.8, prosesor_nama: "Intel Core i5-1335U",
    berat: 1.70, baterai: 8, layar: 15.6, gpu: "Intel Iris Xe",
    kategori: ["kuliah", "office", "desain_ringan"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=ASUS+VivoBook+15X",
    deskripsi: "RAM 16 GB untuk multitasking lebih nyaman. Tersedia opsi layar OLED."
  },
  {
    id: 5, nama: "HP Pavilion 14 (eh2xxx)", merek: "HP",
    harga: 10.0, ram: 16, storage: 512, prosesor_ghz: 3.0, prosesor_nama: "AMD Ryzen 5 7530U",
    berat: 1.58, baterai: 9, layar: 14.0, gpu: "AMD Radeon",
    kategori: ["kuliah", "office", "desain_ringan"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=HP+Pavilion+14",
    deskripsi: "Kompak dan ringan. Ryzen 5 dengan baterai 9 jam untuk mobilitas tinggi."
  },
  {
    id: 6, nama: "Lenovo IdeaPad Slim 5 (16IAH8)", merek: "Lenovo",
    harga: 11.0, ram: 16, storage: 512, prosesor_ghz: 2.8, prosesor_nama: "Intel Core i5-12450H",
    berat: 1.79, baterai: 8, layar: 16.0, gpu: "Intel UHD",
    kategori: ["kuliah", "office", "desain_ringan"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Lenovo+Slim+5",
    deskripsi: "Layar 16 inci lega untuk produktivitas. Build quality Lenovo yang dapat diandalkan."
  },
  {
    id: 7, nama: "Dell Inspiron 15 (3530)", merek: "Dell",
    harga: 11.5, ram: 16, storage: 512, prosesor_ghz: 3.1, prosesor_nama: "Intel Core i5-1334U",
    berat: 1.65, baterai: 8, layar: 15.6, gpu: "Intel Iris Xe",
    kategori: ["kuliah", "office", "desain_ringan"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Dell+Inspiron+15",
    deskripsi: "Reputasi Dell yang teruji. Dukungan servis tersebar luas di Indonesia."
  },
  {
    id: 8, nama: "Xiaomi Notebook Pro 14 (2024)", merek: "Xiaomi",
    harga: 12.5, ram: 16, storage: 512, prosesor_ghz: 3.2, prosesor_nama: "Intel Core i5-13500H",
    berat: 1.46, baterai: 10, layar: 14.0, gpu: "Intel Iris Xe",
    kategori: ["kuliah", "office", "desain_ringan"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Xiaomi+NB+Pro+14",
    deskripsi: "Hanya 1.46 kg dengan layar 2.8K dan baterai 10 jam. Tipis untuk dibawa ke mana saja."
  },

  /* DESAIN / KREATIF */
  {
    id: 9, nama: "ASUS ProArt Studiobook 16", merek: "ASUS",
    harga: 22.0, ram: 32, storage: 1000, prosesor_ghz: 3.5, prosesor_nama: "Intel Core i7-13700H",
    berat: 2.40, baterai: 7, layar: 16.0, gpu: "NVIDIA RTX 4060",
    kategori: ["desain", "video_editing", "3d"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=ASUS+ProArt+16",
    deskripsi: "Layar OLED 4K akurasi warna 100% DCI-P3. Dibuat khusus untuk desainer profesional."
  },
  {
    id: 10, nama: "MacBook Air M2 (2023)", merek: "Apple",
    harga: 18.0, ram: 8, storage: 256, prosesor_ghz: 3.5, prosesor_nama: "Apple M2",
    berat: 1.24, baterai: 15, layar: 13.6, gpu: "Apple GPU 8-core",
    kategori: ["desain_ringan", "kuliah", "office"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=MacBook+Air+M2",
    deskripsi: "Chip M2 efisien dengan baterai hingga 15 jam. Paling ringan di kelasnya."
  },
  {
    id: 11, nama: "MacBook Pro M3 14\"", merek: "Apple",
    harga: 29.0, ram: 18, storage: 512, prosesor_ghz: 4.0, prosesor_nama: "Apple M3",
    berat: 1.55, baterai: 18, layar: 14.2, gpu: "Apple GPU 10-core",
    kategori: ["desain", "video_editing", "kuliah"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=MacBook+Pro+M3",
    deskripsi: "Performa M3 untuk kerja kreatif berat. Layar Liquid Retina XDR 120 Hz."
  },
  {
    id: 12, nama: "ASUS Vivobook Pro 15 OLED", merek: "ASUS",
    harga: 15.0, ram: 16, storage: 512, prosesor_ghz: 3.3, prosesor_nama: "AMD Ryzen 5 5600H",
    berat: 1.65, baterai: 8, layar: 15.6, gpu: "NVIDIA RTX 3050",
    kategori: ["desain", "desain_ringan"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=VivoBook+Pro+15",
    deskripsi: "Layar OLED 90 Hz dengan akurasi warna tinggi. RTX 3050 untuk render ringan."
  },

  /* GAMING */
  {
    id: 13, nama: "ASUS TUF Gaming A15 (2024)", merek: "ASUS",
    harga: 14.5, ram: 16, storage: 512, prosesor_ghz: 3.3, prosesor_nama: "AMD Ryzen 7 7435HS",
    berat: 2.30, baterai: 6, layar: 15.6, gpu: "NVIDIA RTX 4060",
    kategori: ["gaming"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=ASUS+TUF+A15",
    deskripsi: "RTX 4060 untuk gaming 1080p di semua judul AAA. Harga paling kompetitif di kelasnya."
  },
  {
    id: 14, nama: "Lenovo LOQ 15 (2024)", merek: "Lenovo",
    harga: 15.0, ram: 16, storage: 512, prosesor_ghz: 3.1, prosesor_nama: "Intel Core i5-13420H",
    berat: 2.40, baterai: 5, layar: 15.6, gpu: "NVIDIA RTX 4060",
    kategori: ["gaming"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Lenovo+LOQ+15",
    deskripsi: "Sistem pendingin Coldfront yang terbukti efektif. RTX 4060 dengan harga bersaing."
  },
  {
    id: 15, nama: "Acer Nitro 16 (AN16-41)", merek: "Acer",
    harga: 15.5, ram: 16, storage: 512, prosesor_ghz: 3.3, prosesor_nama: "AMD Ryzen 7 7745HX",
    berat: 2.60, baterai: 5, layar: 16.0, gpu: "NVIDIA RTX 4070",
    kategori: ["gaming"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Acer+Nitro+16",
    deskripsi: "RTX 4070 dengan layar 165 Hz. Cocok untuk gaming 1440p dan streaming."
  },
  {
    id: 16, nama: "MSI Katana 15 B13V", merek: "MSI",
    harga: 16.0, ram: 16, storage: 512, prosesor_ghz: 3.4, prosesor_nama: "Intel Core i7-13620H",
    berat: 2.25, baterai: 5, layar: 15.6, gpu: "NVIDIA RTX 4070",
    kategori: ["gaming"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=MSI+Katana+15",
    deskripsi: "RTX 4070 dengan keyboard RGB per-key. Performa konsisten untuk sesi gaming panjang."
  },
  {
    id: 17, nama: "ASUS ROG Strix G16 (2024)", merek: "ASUS",
    harga: 25.0, ram: 32, storage: 1000, prosesor_ghz: 3.6, prosesor_nama: "Intel Core i9-14900HX",
    berat: 2.50, baterai: 6, layar: 16.0, gpu: "NVIDIA RTX 4080",
    kategori: ["gaming", "3d"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=ROG+Strix+G16",
    deskripsi: "RTX 4080 dan Core i9 untuk performa gaming tanpa kompromi."
  },

  /* BISNIS / PREMIUM */
  {
    id: 18, nama: "HP EliteBook 840 G10", merek: "HP",
    harga: 20.0, ram: 16, storage: 512, prosesor_ghz: 3.4, prosesor_nama: "Intel Core i7-1355U",
    berat: 1.40, baterai: 12, layar: 14.0, gpu: "Intel Iris Xe",
    kategori: ["office", "kuliah"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=HP+EliteBook+840",
    deskripsi: "Ketahanan MIL-STD-810, bobot hanya 1.4 kg, baterai 12 jam untuk hari kerja penuh."
  },
  {
    id: 19, nama: "Lenovo ThinkPad X1 Carbon Gen 11", merek: "Lenovo",
    harga: 28.0, ram: 16, storage: 512, prosesor_ghz: 3.5, prosesor_nama: "Intel Core i7-1365U",
    berat: 1.12, baterai: 15, layar: 14.0, gpu: "Intel Iris Xe",
    kategori: ["office"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=ThinkPad+X1+Carbon",
    deskripsi: "1.12 kg, baterai 15 jam, keyboard ThinkPad yang legendaris. Standar laptop bisnis premium."
  },
  {
    id: 20, nama: "Dell XPS 15 (9530)", merek: "Dell",
    harga: 27.0, ram: 32, storage: 1000, prosesor_ghz: 3.5, prosesor_nama: "Intel Core i7-13700H",
    berat: 1.86, baterai: 10, layar: 15.6, gpu: "NVIDIA RTX 4060",
    kategori: ["desain", "office", "video_editing"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Dell+XPS+15",
    deskripsi: "Layar OLED 3.5K, RAM 32 GB, storage 1 TB. Untuk profesional yang butuh semua sekaligus."
  },
  {
    id: 21, nama: "MSI Modern 15 (B13M)", merek: "MSI",
    harga: 11.5, ram: 16, storage: 512, prosesor_ghz: 2.9, prosesor_nama: "Intel Core i5-1335U",
    berat: 1.70, baterai: 10, layar: 15.6, gpu: "Intel Iris Xe",
    kategori: ["office", "kuliah", "desain_ringan"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=MSI+Modern+15",
    deskripsi: "Desain tipis dengan baterai 10 jam. Cocok untuk profesional muda yang banyak bepergian."
  },
  {
    id: 22, nama: "ASUS Zenbook 14 OLED (UX3405)", merek: "ASUS",
    harga: 16.5, ram: 16, storage: 512, prosesor_ghz: 3.4, prosesor_nama: "Intel Core Ultra 5 125H",
    berat: 1.20, baterai: 12, layar: 14.0, gpu: "Intel Arc",
    kategori: ["office", "desain_ringan", "kuliah"],
    img: "https://placehold.co/280x180/e2e8f0/475569?text=Zenbook+14+OLED",
    deskripsi: "Layar OLED 3K 120 Hz dengan bobot 1.2 kg. Intel Core Ultra generasi terbaru."
  },
];

/*
 * Profil kebutuhan
 * bobot urutan: [harga, ram, storage, prosesor, berat, baterai]
 */
const PROFIL_KEBUTUHAN = {
  kuliah: {
    label: "Kuliah / Pelajar",
    desc: "Membuat tugas, presentasi, browsing, dan video call",
    bobot: [5, 4, 3, 3, 4, 5],
    kategori_filter: ["kuliah", "office"],
  },
  office: {
    label: "Kerja / Office",
    desc: "Dokumen, email, meeting online, spreadsheet, presentasi",
    bobot: [3, 4, 3, 4, 5, 4],
    kategori_filter: ["office", "kuliah", "desain_ringan"],
  },
  desain_ringan: {
    label: "Desain Grafis",
    desc: "Photoshop, Illustrator, Canva, dan editing foto",
    bobot: [3, 5, 4, 4, 3, 3],
    kategori_filter: ["desain_ringan", "kuliah", "office"],
  },
  desain: {
    label: "Desain Profesional",
    desc: "Video editing, After Effects, 3D rendering, kreasi konten berat",
    bobot: [2, 5, 5, 5, 2, 2],
    kategori_filter: ["desain", "video_editing", "3d"],
  },
  gaming: {
    label: "Gaming",
    desc: "Game AAA, esports, dan streaming gameplay",
    bobot: [3, 4, 4, 5, 2, 2],
    kategori_filter: ["gaming"],
  },
  all: {
    label: "Semua Kebutuhan",
    desc: "Tampilkan semua laptop tanpa filter kategori",
    bobot: [4, 4, 3, 4, 3, 4],
    kategori_filter: null,
  }
};
