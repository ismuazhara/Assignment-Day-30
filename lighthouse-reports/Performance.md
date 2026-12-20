# Laporan Audit Performa Web (`PERFORMANCE.md`)

Laporan ini berisi hasil audit performa menggunakan **Lighthouse 13.6.0 (Mobile)** pada aplikasi web lokal (`http://localhost:4173/`) berdasarkan data run terbaru (`after-3-clean_2.json`).

---

## 1. Informasi Pengujian

* **URL Target:** `http://localhost:4173/`
* **Sumber Data:** `after-3-clean_2.json`
* **Waktu Pengujian:** `2026-12-19T05:27:21.904Z`
* **Tool:** Lighthouse `13.6.0` (Preset Mobile)
* **Total Payload:** `1,486 KiB` (`1,522,029 bytes`, 12 request)

---

## 2. Ringkasan Skor Kategori

| Kategori | Skor | Status |
| :--- | :---: | :--- |
| **Performance** | **64** (`0.64`) | Perlu Perbaikan |
| **Accessibility** | **92** (`0.92`) | Baik (ada 1 catatan kontras) |
| **SEO** | **83** (`0.83`) | Cukup Baik (ada 2 catatan) |

---

## 3. Metrik Utama (Core Web Vitals & Performance)

| Metrik | Nilai | Skor | Status |
| :--- | :---: | :---: | :--- |
| **First Contentful Paint (FCP)** | `0.8 s` (`778 ms`) | `1.00` | Baik |
| **Speed Index (SI)** | `1.6 s` (`1,610 ms`) | `1.00` | Baik |
| **Cumulative Layout Shift (CLS)** | `0` | `1.00` | Baik |
| **Largest Contentful Paint (LCP)** | `4.2 s` (`4,166 ms`) | `0.45` | Perlu Perbaikan |
| **Total Blocking Time (TBT)** | `1,030 ms` (`1,026 ms`) | `0.26` | Perlu Perbaikan |
| **Time to Interactive (TTI)** | `4.2 s` (`4,166 ms`) | - | - |

---

## 4. Analisis Temuan & Bottleneck

### A. Performance (Skor: 64)
1. **Gambar Pihak Ketiga & LCP (`image-delivery-insight` / `lcp-discovery-insight`)**
   * 6 gambar PNG dari `fakestoreapi.com` menyumbang **`1,426,186 bytes`** (sekitar ~93% dari total payload), dengan estimasi penghematan sebesar **`1,325 KiB`**.
   * Gambar LCP (`81fPKd-2AYL._AC_SL1500_t.png`) tidak terdeteksi langsung di dokumen HTML awal sehingga memicu keterlambatan muat:
     * `resourceLoadDelay`: ~`969 ms`
     * `resourceLoadDuration`: ~`2,023 ms`
2. **Beban Main-Thread & TBT (`long-tasks` / `mainthread-work-breakdown`)**
   * Total waktu kerja main-thread mencapai **`3.5 s`** dengan **12 long task** (task terlama `324 ms` dan `275 ms`).
   * Terdapat estimasi **`41 KiB`** (`42,031 bytes`) JavaScript yang tidak terpakai pada bundle `index-StPmfUNV.js`.
3. **Cache Policy (`cache-insight`)**
   * 6 gambar dari `fakestoreapi.com` memiliki TTL cache singkat yaitu **4 jam** (`14400000 ms`), dengan estimasi penghematan transfer ulang sebesar **`947 KiB`**.

### B. Accessibility (Skor: 92)
* **Kontras Warna (`color-contrast`):**
  * Elemen harga `<span class="text-base font-bold text-emerald-600">` menggunakan warna teks `#009966` di atas latar belakang putih (`#ffffff`).
  * Rasio kontras saat ini adalah **`3.65:1`**, berada di bawah standar minimum WCAG AA yaitu **`4.5:1`**.

### C. SEO (Skor: 83)
* **Meta Description (`meta-description`):** Dokumen HTML belum memiliki tag `<meta name="description">`.
* **Robots.txt (`robots-txt`):** Permintaan ke `/robots.txt` mengembalikan konten HTML (`<!doctype html>...`) sehingga memicu 14 error sintaks. Hal ini biasanya disebabkan oleh konfigurasi *SPA fallback/rewrite* pada preview server.

---

## 5. Rekomendasi Perbaikan

1. **Optimasi Gambar & LCP:**
   * Kompres dan konversi aset gambar ke format modern (**WebP** atau **AVIF**) serta gunakan atribut `width`, `height`, dan `loading="lazy"` untuk gambar di bawah *fold*.
   * Untuk gambar LCP, tambahkan `fetchpriority="high"` atau lakukan `<link rel="preload">` agar lebih cepat ditemukan browser.
2. **Pengurangan TBT & Ukuran JS:**
   * Lakukan *code-splitting* / *dynamic import* agar JS yang belum terpakai di `index-StPmfUNV.js` tidak memblokir main-thread saat initial load.
3. **Peningkatan Kontras Aksesibilitas:**
   * Gelapkan warna teks harga dari `text-emerald-600` (`#009966`) menjadi `text-emerald-700` atau `text-emerald-800` agar rasio kontras memenuhi syarat `>= 4.5:1`.
4. **Perbaikan SEO:**
   * Tambahkan `<meta name="description" content="Deskripsi singkat aplikasi..." />` pada file `index.html`.
   * Sediakan file `public/robots.txt` yang valid agar tidak tertangkap oleh SPA fallback server.