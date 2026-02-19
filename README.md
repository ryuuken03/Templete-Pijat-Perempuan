# Template Website Pijat Tradisional (Mirah Spa Clone)

Website ini adalah template single-page application (SPA) untuk jasa pijat tradisional khusus perempuan, dibangun menggunakan **React**, **TypeScript**, dan **Tailwind CSS**.

🔗 **Live Preview:** [https://ryuuken03.github.io/Templete-Pijat-Perempuan/](https://ryuuken03.github.io/Templete-Pijat-Perempuan/)

## 🛠️ Teknologi yang Digunakan

*   [React](https://react.dev/) - UI Library
*   [TypeScript](https://www.typescriptlang.org/) - Type Safety
*   [Tailwind CSS](https://tailwindcss.com/) - Styling Utility-First
*   [Vite](https://vitejs.dev/) - Build Tool yang Cepat
*   [Framer Motion](https://www.framer.com/motion/) - Animasi Halus
*   [Lucide React](https://lucide.dev/) - Ikon Modern

## 🚀 Cara Menjalankan Project (Lokal)

Ikuti langkah-langkah berikut untuk menjalankan website ini di komputer Anda:

### 1. Clone Repository (atau Download)

```bash
git clone https://github.com/ryuuken03/Templete-Pijat-Perempuan.git
cd Templete-Pijat-Perempuan
```

### 2. Install Dependencies

Pastikan Anda sudah menginstall [Node.js](https://nodejs.org/). Kemudian jalankan:

```bash
npm install
```

### 3. Jalankan Server Development

Untuk melihat website di browser secara lokal (biasanya di `http://localhost:5173`):

```bash
npm run dev
```

## 📦 Cara Build & Deploy

### Build untuk Produksi

Jika Anda ingin membuat file produksi (folder `dist`):

```bash
npm run build
```

Anda bisa melihat preview hasil build di lokal dengan:

```bash
npm run preview
```

### Deploy ke GitHub Pages

Script deployment otomatis sudah disiapkan. Jika Anda melakukan perubahan dan ingin mengupdate live website:

1.  Pastikan Anda sudah login ke akun GitHub di terminal.
2.  Jalankan perintah berikut:

```bash
npm run deploy
```

Perintah ini akan otomatis melakukan build dan meng-upload hasilnya ke branch `gh-pages`. Website akan terupdate dalam beberapa menit.

## 📂 Struktur Project

```text
src/
├── components/      # Komponen-komponen UI (Navbar, Hero, Services, dll)
├── App.tsx          # Halaman utama yang menyatukan semua komponen
├── main.tsx         # Entry point aplikasi
└── index.css        # Konfigurasi styling global
```

## 📝 Lisensi

Project ini dibuat sebagai template referensi dan bebas untuk dimodifikasi.
