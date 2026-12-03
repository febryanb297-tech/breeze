# Breeze Cafe & Roastery – Full Modern Website

Website resmi **Breeze Cafe & Roastery** yang dibangun dengan pendekatan **Hybrid Modular Multi-Page Architecture**. Menggunakan teknologi murni **Vanilla JavaScript (ES6+)**, **Tailwind CSS**, dan **Lucide Icons** tanpa memerlukan *build tool* (seperti Node/npm/Webpack), sehingga dapat langsung dibuka di browser apa pun (`file:///`) atau dideploy ke GitHub Pages, Vercel, maupun Netlify.

---

## 📁 Struktur Halaman & Fitur Utama

### 1. `index.html` — Beranda Utama (Landing Page)
* **Tata Letak Normal Document Flow:** Seluruh bagian termasuk announcement bar, header navigasi, dan tombol kembali ke atas di footer mengikuti aliran dokumen normal tanpa elemen mengambang (`position: fixed` / `sticky`) saat halaman di-scroll.
* **Hero Section:** Slideshow latar belakang crossfade 3 slide suasana dengan parallax scroll dan modal preview suasana kafe.
* **About & Metric Counter:** Angka statistik count-up animasi (*1.200 MDPL, 100% Single Origin, 24 Jam, 4.9 Rating*), 3-pillar tab switcher, dan efek kartu 3D tilt interaktif.
* **Katalog Menu & Keranjang Belanja (`menu-showcase.js` + `cart.js`):** Menampilkan **6 menu awal** secara bertahap dengan tombol **"Show More"** (+6 menu berikutnya hingga semua 18 menu tampil), filter kategori instan, modal detail resep, dan tombol **+ Keranjang**.
* **Storytelling & Gallery Lightbox:** Mood switcher (*Siang Segar / Golden Hour Senja / Malam Syahdu*), 4 galeri foto unik dengan modal fullscreen lightbox & kontrol keyboard.
* **Video Roastery (`#video`):** Seksi pemutar video HTML5 responsif (`aspect-video`) yang terintegrasi rapi di dalam halaman.
* **Special Promo & Calculator:** Hitung mundur live diskon sarapan hingga 11:00 WIB, kalkulator combo hemat diskon 20%, salin kupon `BREEZECOMBO20` ke clipboard.
* **Visit Us & Location:** Penyorotan hari otomatis pada jadwal mingguan, salin alamat kafe, dan info fasilitas lengkap.
* **Footer & Modals:** Validasi newsletter regex, modal dialog Kebijakan Privasi & Ketentuan Layanan, serta tombol *Kembali ke Atas* inline.

### 2. `menu.html` — Katalog Menu & Pencarian Lengkap
* **Show More (6 Item per Tampilan):** Memuat 6 menu awal dan tombol **"Show More"** untuk menambah 6 item berikutnya secara bertahap (sembunyi otomatis saat semua menu sudah tampil).
* **Live Search & Category Tabs:** Pencarian instan dan filter cepat (*Artisan Coffee*, *Non-Coffee*, *Pastry & Bakery*, *Comfort Meals*).
* **Keranjang Belanja Interaktif (`assets/js/cart.js`):** Tambah item dari katalog/modal, ubah kuantitas (`+`/`-`), hapus item, hitung total kuantitas & subtotal otomatis, tersimpan di `localStorage`, dan checkout via WhatsApp.
* **Data Layer (`assets/data/menu-data.js`):** 18 item menu unik dengan foto berbeda di setiap item.

### 3. `about.html` — Tentang Kami & Cerita Roastery
* **Heritage & Philosophy:** Kisah lahirnya konsep *Breeze* serta filosofi *direct sourcing* dengan petani lokal Nusantara dan importir specialty mancanegara.
* **Origin Biji Kopi (`assets/data/coffeeOrigins.js` + `assets/js/coffee-origins-ui.js`):** Eksplorasi 10 origin pilihan (*Aceh Gayo, Toraja Sapan, Kintamani, Java Preanger, Flores Bajawa, Ethiopia Yirgacheffe, Colombia Supremo, Brazil Santos, Kenya AA, Guatemala Antigua*) lengkap dengan tab filter (*Semua, Nusantara, Internasional*), *tasting notes*, profil *roast level*, koordinat geografis, dan elevasi (tersedia di `about.html` maupun di halaman utama `index.html`).
* **Interactive Nusantara Bean Explorer:** Tab interaktif grafik sensori (*Acidity, Body, Sweetness*) dan tombol beli biji sangrai via WhatsApp.
* **4-Step Roasting Mastery & Team Profiles:** Alur sangrai 4 tahap dan profil tim peracik kopi & pastry.

### 4. `contact.html` — Kontak, Lokasi & FAQ Interaktif
* **Panduan Rute & Aksesibilitas:** Informasi kapasitas parkir, patokan lokasi, titik antar transportasi online, dan aksesibilitas ramah difabel.
* **Interactive FAQ Accordion & Inquiry Form:** 7 tanya-jawab interaktif dan formulir pesan cepat terhubung ke WhatsApp.

---

## 🚀 Cara Menjalankan

Cukup buka berkas HTML mana pun (`index.html`, `about.html`, `menu.html`, `contact.html`) di browser Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari. Semua aset foto menggunakan foto unik tanpa duplikasi di seluruh halaman.
