# Oguy Apps — Brand & Website

Identitas developer **Oguy Apps** dan **website resmi** (katalog produk statis).
Terpisah dari kode aplikasi agar dapat dipakai ulang dan di-host sendiri.

## Website

Situs statis (HTML + CSS, tanpa backend/build) yang menampilkan Oguy Apps dan
produk-produknya. CekDulu tampil sebagai salah satu produk.

| Halaman | Berkas |
| --- | --- |
| Beranda | `index.html` |
| Katalog aplikasi | `apps.html` |
| Produk CekDulu | `cekdulu.html` |
| Privasi | `privacy.html` |
| Kontak | `contact.html` |

- Nilai yang sering berubah (URL Play, status rilis, harga Plus, email) ada di
  `config.js`. Lihat `MAINTENANCE.md`.
- Uji lokal: buka `index.html` di browser, atau `npx serve` di folder ini.
- Host gratis lewat GitHub Pages (repo publik) setelah dibuat.

## Identitas

- Nama developer: **Oguy Apps**
- Warna ink: `#17332C`
- Aksen hijau: `#0F6B55`
- Mark: monogram "O" (cincin) dengan titik aksen hijau.
- Wordmark: "Oguy" tebal + "Apps" reguler.

## Berkas

| Sumber SVG | Hasil PNG | Untuk |
| --- | --- | --- |
| `brand/oguy-apps-mark.svg` | `out/oguy-apps-mark-1024.png`, `out/oguy-apps-mark-512.png` | Avatar developer, ikon, app grid |
| `brand/oguy-apps-lockup.svg` | `out/oguy-apps-lockup.png` | Logo penuh untuk latar terang |
| `brand/oguy-apps-lockup-light.svg` | `out/oguy-apps-lockup-light.png` | Logo penuh untuk latar gelap |

## Regenerasi

```powershell
npm install
npm run build
```

## Pemakaian di Google Play

- Nama developer "Oguy Apps" diisi saat setup akun Play Console.
- Logo developer (opsional) dapat diunggah di halaman developer memakai
  `out/oguy-apps-mark-512.png`.

## Pemakaian di aplikasi

Aplikasi (mis. CekDulu) menyalin versi lockup ke asetnya sendiri dan
menampilkannya kecil di layar "Tentang" sebagai kredit pembuat.

## Menjadikan repositori sendiri

```powershell
cd "K:\Project Code\oguy-apps-brand"
git init
git add .
git commit -m "Add Oguy Apps brand assets"
# lalu buat repo di GitHub dan push
```
