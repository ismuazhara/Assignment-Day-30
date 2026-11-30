# Mini Project React - Marketplace Application

Aplikasi Frontend E-Commerce / Marketplace berbasis **React.js** yang terintegrasi langsung secara dinamis dengan **Fake Store API** (`https://fakestoreapi.com`). Project ini mencakup pengambilan data API, penanganan kondisi *loading* dan *error*, filter kategori dinamis, pagination halaman, serta rute detail produk.

---

## 📋 Fitur Utama

- **Integrasi API Dynamic**: Menampilkan daftar produk nyata dari `GET /products` Fake Store API.
- **Handling Request Status**: Penanganan visual saat data sedang dimuat (*Loading*) maupun ketika terjadi gangguan server (*Error Handling*).
- **Dynamic Category Filter**: Mengambil kategori produk langsung dari `GET /products/categories` dan menyaring produk berdasarkan kategori pilihan secara interaktif.
- **Client-Side Pagination**: Pembagian tampilan produk per halaman (6 produk/halaman) agar layout tetap rapi dan ringan.
- **Product Detail Page**: Navigasi halaman detail produk (`/products/:id`) menggunakan **React Router DOM** untuk melihat deskripsi lengkap, foto produk, harga, dan kategori.
- **Responsive & Dynamic UI**: Desain UI seragam yang responsif (desktop & mobile) dibangun menggunakan **Tailwind CSS**.

---

## 🛠️ Teknologi & Library yang Digunakan

| Library / Tools | Deskripsi / Kegunaan |
| :--- | :--- |
| **React.js (v18+)** | Framework JavaScript utama untuk membangun UI berbasis komponen (*Component-based*) |
| **Vite** | Build tool modern untuk server pengembangan yang cepat |
| **React Router DOM (v6+)** | Manajemen rute dan navigasi halaman aplikasi (*Single Page Application*) |
| **Tailwind CSS** | Framework Utility-First CSS untuk styling komponen yang responsif |
| **Fake Store API** | Backend API publik sebagai penyedia data produk dan kategori |

---

## 📁 Struktur Folder Project

```text
src/
 ├── components/
 │    ├── CategoryFilter.jsx   # Komponen filter kategori produk
 │    ├── HeroSection.jsx      # Header banner promo/selamat datang
 │    ├── Navbar.jsx           # Navigasi utama & indikator keranjang
 │    ├── Pagination.jsx       # Navigasi penomoran halaman
 │    ├── ProductCard.jsx      # Kartu item produk
 │    └── ProductList.jsx      # Container grid daftar produk
 ├── pages/
 │    └── ProductDetail.jsx    # Halaman detail dari 1 produk (/products/:id)
 ├── App.jsx                   # Main layout & pembagian Route aplikasi
 ├── main.jsx                  # Entry point React & pembungkus BrowserRouter
 └── index.css                 # Import Tailwind CSS & style global
```

---

## 🚀 Cara Menjalankan Project Secara Lokal

Ikuti langkah-langkah di bawah ini untuk menjalankan project di komputer kamu:

1. **Clone Repository**
   ```bash
   git clone https://github.com/ismuazhara/Assignment-Day-30
   cd Assignment-Day-30
   ```

2. **Install Dependencies**
   Pastikan kamu sudah menginstal Node.js, lalu jalankan:
   ```bash
   npm install
   ```

3. **Jalankan Server Pengembangan**
   ```bash
   npm run dev
   ```

4. **Buka Aplikasi di Browser**
   Buka alamat local server yang tampil di terminal (biasanya `http://localhost:5173/`).

---

## 🔗 Link Repository GitHub

- **Repository GitHub**: https://github.com/ismuazhara/Assignment-Day-30
---
*Mini Project dibuat sebagai bagian dari tugas bootcamp Full Stack Web Development.*