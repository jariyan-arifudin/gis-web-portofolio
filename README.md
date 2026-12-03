# Portofolio GIS — Jariyan Arifudin

Website statis modular (HTML, CSS, dan JS terpisah, tanpa build step). Mendukung switch bahasa (**ID / EN**), mode **Gelap / Terang**, serta peta interaktif MapTiler dengan pilihan basemap **Minimal**, **Topografi**, dan **Satelit**.

## Struktur Folder

```text
portfolio-gis-jariyan/
├── index.html             Halaman beranda (hero, proyek + peta, tentang, kontak)
├── project.html           Halaman studi kasus proyek (?p=slug)
├── README.md              Panduan penggunaan & deploy
└── assets/
    ├── cv.pdf             File CV siap unduh
    ├── img/
    │   └── profile.jpg    Foto profil (taruh dokumentasi lapangan & layout peta di folder ini)
    ├── css/
    │   └── style.css      Seluruh styling (termasuk mode gelap/terang)
    └── js/
        ├── data.js        Data bilingual (ID/EN) profil, pengalaman, & 10 proyek
        ├── common.js      Helper peta MapTiler, switch bahasa, tema, & koordinat
        ├── main.js        Logika halaman beranda
        └── project.js     Logika halaman detail studi kasus
```

## Menjalankan Preview Lokal

Buka terminal di dalam folder ini lalu jalankan:

```bash
python3 -m http.server 8000
```

Buka `http://localhost:8000` di browser.

## Menambah Dokumentasi Lapangan (3 Slot + Caption)

Setiap proyek memiliki 3 slot di bagian **Dokumentasi Lapangan** (1 untuk layout peta jika ada, dan 2 untuk foto lapangan) lengkap dengan `caption`:

1. Simpan gambar di `assets/img/` (disarankan lebar ±1600 px, ukuran <500 KB).
2. Buka `assets/js/data.js`, lalu isi field `photos` pada proyek terkait:
   ```js
   photos: [
     { src: "assets/img/tirta-layout.jpg", caption: "Layout peta topografi sistem irigasi Tirta Pulejajar." },
     { src: "assets/img/tirta-1.jpg", caption: "Persiapan penerbangan UAV di Jepitu, Gunungkidul." },
     { src: "assets/img/tirta-2.jpg", caption: "Kondisi medan dan jalur survei lapangan." }
   ],
   ```

## Keamanan Kunci API MapTiler

Kunci API MapTiler berada di `assets/js/common.js`. Sebelum publikasi (misalnya di GitHub Pages), batasi kunci API pada dashboard MapTiler (*Account → API keys → Allowed HTTP origins*) agar hanya dapat digunakan oleh domain situsmu dan `localhost`.
