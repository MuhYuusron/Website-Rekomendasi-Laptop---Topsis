# 🖥️ Website Rekomendasi Laptop - TOPSIS

Website sistem pendukung keputusan untuk merekomendasikan laptop terbaik menggunakan metode **TOPSIS (Technique for Order of Preference by Similarity to Ideal Solution)**.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![PHP](https://img.shields.io/badge/PHP-777BB4?logo=php&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)

---

## 📋 Deskripsi

**PilihLap** adalah aplikasi web yang membantu pengguna menemukan laptop terbaik sesuai kebutuhan mereka menggunakan algoritma TOPSIS. Sistem ini menganalisis berbagai kriteria laptop seperti harga, RAM, storage, prosesor, berat, baterai, dan lainnya untuk memberikan rekomendasi yang objektif dan terukur.

### ✨ Fitur Utama

- 🎯 **Berbasis Data** - Rekomendasi dihitung secara matematis dengan algoritma TOPSIS
- 👤 **Disesuaikan Kebutuhan** - 5 kategori pengguna dengan bobot kriteria berbeda
- 📊 **Perhitungan Transparan** - Lihat detail setiap langkah perhitungan TOPSIS
- 🛠️ **Admin Panel** - Kelola data laptop (CRUD operations)
- 📱 **Responsive Design** - Tampilan optimal di semua perangkat
- 🎨 **UI Modern** - Animasi 3D CSS dan desain interaktif

---

## 🎯 Kategori Pengguna

Sistem mendukung 5 kategori dengan bobot kriteria yang disesuaikan:

| Kategori | Prioritas | Target User |
|----------|-----------|-------------|
| 🎓 **Kuliah/Pelajar** | Harga, Baterai, Berat | Mahasiswa yang butuh laptop portable dan terjangkau |
| 💼 **Kerja/Office** | Performa, Mobilitas | Profesional untuk produktivitas sehari-hari |
| 🎨 **Desain Grafis** | RAM, Layar | Designer untuk editing foto/video ringan |
| 🖌️ **Desain Profesional** | GPU, Prosesor | Designer profesional untuk 3D rendering |
| 🎮 **Gaming** | GPU, Performa | Gamer yang butuh performa tinggi |

---

## 📊 Kriteria Penilaian

Sistem menggunakan 6 kriteria utama:

1. **Harga** (Juta Rupiah) - Cost (semakin rendah semakin baik)
2. **RAM** (GB) - Benefit (semakin tinggi semakin baik)
3. **Storage** (GB) - Benefit
4. **Prosesor** (GHz) - Benefit
5. **Berat** (Kg) - Cost
6. **Baterai** (Jam) - Benefit

---

## 🚀 Teknologi

### Frontend
- **HTML5** - Struktur halaman
- **CSS3** - Styling dengan animasi 3D
- **JavaScript (Vanilla)** - Logika aplikasi dan perhitungan TOPSIS

### Backend
- **PHP** - REST API untuk operasi CRUD
- **MySQL** - Database untuk menyimpan data laptop

### Libraries & Tools
- Google Fonts (Archivo, JetBrains Mono)
- CSS Grid & Flexbox untuk layout
- Fetch API untuk komunikasi dengan backend

---

## 📁 Struktur Project

```
topsis_mandiri/
├── api/                    # Backend API
│   ├── config.php         # Konfigurasi database
│   ├── laptops.php        # API endpoints CRUD laptop
│   └── seed.php           # Script untuk seed data awal
│
├── css/                    # Stylesheets
│   ├── main.css           # Global styles & variables
│   ├── index.css          # Homepage styles
│   ├── pemilihan.css      # Selection page styles
│   ├── perhitungan.css    # Calculation page styles
│   └── admin.css          # Admin panel styles
│
├── js/                     # JavaScript modules
│   ├── topsis.js          # Algoritma TOPSIS
│   ├── data.js            # Data management
│   ├── storage.js         # LocalStorage handler
│   ├── index.js           # Homepage interactions
│   ├── pemilihan.js       # Selection page logic
│   ├── perhitungan.js     # Calculation display
│   └── admin.js           # Admin panel logic
│
├── pages/                  # HTML pages
│   ├── pemilihan.html     # Halaman pemilihan laptop
│   ├── perhitungan.html   # Halaman hasil perhitungan
│   └── admin.html         # Admin panel
│
├── database/
│   └── schema.sql         # Database schema
│
├── index.html             # Homepage
└── README.md              # Dokumentasi
```

---

## ⚙️ Instalasi

### Prerequisites

Pastikan Anda sudah menginstall:
- Web server (Apache/Nginx)
- PHP 7.4 atau lebih tinggi
- MySQL 5.7 atau lebih tinggi
- Browser modern (Chrome, Firefox, Edge, Safari)

### Langkah Instalasi

1. **Clone repository**
   ```bash
   git clone https://github.com/MuhYuusron/Website-Rekomendasi-Laptop---Topsis.git
   cd Website-Rekomendasi-Laptop---Topsis
   ```

2. **Setup Database**
   
   Buat database dan jalankan schema:
   ```bash
   mysql -u root -p
   ```
   
   Kemudian jalankan file schema:
   ```sql
   source database/schema.sql;
   ```

3. **Konfigurasi Database**
   
   Edit file `api/config.php` sesuai konfigurasi Anda:
   ```php
   <?php
   $host = 'localhost';
   $dbname = 'topsismandiri';
   $username = 'root';
   $password = 'your_password';
   ```

4. **Seed Data (Opsional)**
   
   Untuk mengisi data laptop awal, buka di browser:
   ```
   http://localhost/topsis_mandiri/api/seed.php
   ```

5. **Jalankan Aplikasi**
   
   Buka di browser:
   ```
   http://localhost/topsis_mandiri/
   ```

---

## 🧮 Cara Kerja TOPSIS

TOPSIS (Technique for Order of Preference by Similarity to Ideal Solution) adalah metode pengambilan keputusan multi-kriteria yang bekerja dengan langkah-langkah berikut:

### 1. Normalisasi Matriks
Mengubah nilai kriteria ke skala yang sama menggunakan normalisasi vektor:

```
r_ij = x_ij / √(Σ x_ij²)
```

### 2. Pembobotan
Mengalikan nilai ternormalisasi dengan bobot kriteria sesuai kategori pengguna:

```
v_ij = w_j × r_ij
```

### 3. Solusi Ideal
Menentukan solusi ideal positif (A⁺) dan negatif (A⁻):
- **A⁺**: Nilai terbaik untuk setiap kriteria
- **A⁻**: Nilai terburuk untuk setiap kriteria

### 4. Jarak Euclidean
Menghitung jarak setiap alternatif ke solusi ideal:

```
D⁺ = √(Σ(v_ij - v_j⁺)²)
D⁻ = √(Σ(v_ij - v_j⁻)²)
```

### 5. Preference Value
Menghitung nilai preferensi (semakin mendekati 1 = semakin baik):

```
C_i = D⁻ / (D⁺ + D⁻)
```

---

## 🎨 Fitur UI

- **Animasi 3D CSS** - Laptop, chip, monitor, clipboard animasi pure CSS
- **Parallax Effects** - Efek kedalaman pada scroll
- **Responsive Grid** - Layout adaptif untuk semua ukuran layar
- **Interactive Cards** - Hover effects dan transisi smooth
- **Dark Mode Sections** - Kontras visual untuk pengalaman lebih baik

---

## 🔧 Penggunaan

### Untuk User

1. Buka halaman utama `index.html`
2. Klik **"Mulai Memilih"** atau pilih kategori di section Kategori
3. Pilih kategori pengguna dan atur budget maksimum
4. Klik **"Hitung TOPSIS"** untuk melihat hasil
5. Lihat detail perhitungan di halaman Perhitungan

### Untuk Admin

1. Akses halaman `pages/admin.html`
2. Gunakan panel admin untuk:
   - ➕ **Tambah** laptop baru
   - ✏️ **Edit** data laptop yang ada
   - 🗑️ **Hapus** laptop dari database
   - 👁️ **Lihat** semua data laptop

---

## 📚 API Endpoints

Base URL: `/api/laptops.php`

| Method | Endpoint | Deskripsi |
|--------|----------|-----------|
| `GET` | `/api/laptops.php` | Mendapatkan semua laptop |
| `GET` | `/api/laptops.php?id=1` | Mendapatkan laptop berdasarkan ID |
| `POST` | `/api/laptops.php` | Menambah laptop baru |
| `PUT` | `/api/laptops.php?id=1` | Update laptop berdasarkan ID |
| `DELETE` | `/api/laptops.php?id=1` | Hapus laptop berdasarkan ID |

### Contoh Request Body (POST/PUT)

```json
{
  "nama": "Dell XPS 15",
  "merek": "Dell",
  "harga": 25.5,
  "ram": 16,
  "storage": 512,
  "prosesor_ghz": 3.5,
  "prosesor_nama": "Intel Core i7-12700H",
  "berat": 1.8,
  "baterai": 10.5,
  "layar": 15.6,
  "gpu": "NVIDIA RTX 3050",
  "kategori": ["office", "desain_ringan"],
  "img": "https://example.com/image.jpg",
  "deskripsi": "Laptop premium untuk produktivitas"
}
```

---

## 🤝 Kontribusi

Kontribusi selalu welcome! Berikut cara berkontribusi:

1. Fork repository ini
2. Buat branch fitur baru (`git checkout -b feature/AmazingFeature`)
3. Commit perubahan (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

---

## 📝 TODO / Roadmap

- [ ] Implementasi autentikasi admin
- [ ] Export hasil perhitungan ke PDF
- [ ] Perbandingan langsung antar laptop
- [ ] Filter lebih detail (brand, GPU type, dll)
- [ ] Integrasi dengan API harga real-time
- [ ] Mode dark/light toggle
- [ ] PWA support untuk offline access

---

## 🐛 Known Issues

- Animasi 3D mungkin lag di browser lama
- LocalStorage terbatas untuk menyimpan hasil perhitungan
- Belum ada validasi file upload untuk gambar laptop

---

## 📄 License

Project ini dilisensikan under MIT License - lihat file [LICENSE](LICENSE) untuk detail.

---

## 👨‍💻 Author

**Muhammad Yusron**

- GitHub: [@MuhYuusron](https://github.com/MuhYuusron)

---

## 🙏 Acknowledgments

- Metode TOPSIS untuk Decision Support System
- Google Fonts untuk typography
- Inspirasi UI dari modern dashboard designs
- Community untuk feedback dan testing

---

## 📞 Support

Jika ada pertanyaan atau issues, silakan buat [issue baru](https://github.com/MuhYuusron/Website-Rekomendasi-Laptop---Topsis/issues) di repository ini.

---

<div align="center">

**⭐ Jangan lupa berikan star jika project ini membantu! ⭐**

Made with ❤️ by Yusron

</div>
