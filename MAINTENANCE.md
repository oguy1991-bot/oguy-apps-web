# Pemeliharaan Website Oguy Apps

Website ini **statis dan terpisah** dari aplikasi CekDulu
(`K:\Project Code\CekDulu`). Tidak ada sinkronisasi otomatis; konten diperbarui
manual. Dokumen ini menjelaskan kapan dan di mana memperbarui agar website tetap
selaras dengan aplikasi.

## Ubah di satu tempat: `config.js`

Nilai yang sering berubah ada di `config.js`:

- `cekdulu.releaseStatus`: `"coming-soon"` sebelum rilis, `"live"` setelah rilis.
- `cekdulu.playStoreUrl`: URL Google Play (dipakai saat status `live`).
- `cekdulu.plusPrice`: harga CekDulu Plus.
- `beresq.releaseStatus`: `"coming-soon"` sebelum live, `"live"` setelah web app bisa diakses.
- `beresq.appUrl`: URL web app BeresQ (dipakai saat status `live`; dev/demo pakai subdomain Vercel).
- `beresq.priceMonthly`: harga langganan BeresQ per bulan (mulai dari).
- `contactEmail`: email kontak.

Tombol unduh/akses dan harga di seluruh halaman ikut menyesuaikan otomatis dari sini.

> **Catatan penting:** CekDulu adalah aplikasi **Android (Play Store)**, sedangkan
> BeresQ adalah **web app / SaaS** — tombolnya "Coba Sekarang" (mengarah ke
> `beresq.appUrl`), bukan "Download di Google Play". BeresQ juga memproses data
> pelanggan (nama, no HP) di server; CekDulu tidak. Jangan samakan keduanya.

## Kapan website perlu diperbarui

| Perubahan pada aplikasi | Aksi di website |
| --- | --- |
| CekDulu rilis di Play Store | Set `cekdulu.releaseStatus: "live"` + pastikan `playStoreUrl` benar |
| CekDulu Plus diluncurkan / harga berubah | Perbarui `plusPrice` dan tabel perbandingan di `cekdulu.html` |
| BeresQ web app sudah bisa diakses | Set `beresq.releaseStatus: "live"` + pastikan `beresq.appUrl` benar |
| Harga langganan BeresQ berubah | Perbarui `beresq.priceMonthly` |
| Ikon resmi BeresQ tersedia | Simpan ke `assets/` lalu ganti placeholder "Ikon menyusul" di `beresq.html`, `apps.html`, `index.html` |
| BeresQ siap meluncur | Terbitkan kebijakan privasi BeresQ dan tautkan di `privacy.html` |
| Fitur besar baru yang ingin dipajang | Tambah deskripsi di halaman produk terkait |
| Screenshot resmi tersedia | Ganti placeholder di bagian "Tampilan aplikasi" |
| Perubahan disclaimer/privasi penting | Selaraskan teks disclaimer dan tautan privasi |

Update aplikasi yang tidak dipajang (perbaikan bug, update database rutin) tidak
memerlukan perubahan website.

## Catatan untuk asisten / kolaborator

Saat aplikasi CekDulu mendapat **perubahan relevan untuk publik** (status rilis,
fitur yang diiklankan, harga Plus, atau screenshot), perbarui juga website ini
pada sesi yang sama. Lihat pula `CLAUDE.md` di project CekDulu untuk pengingat
lintas-project.

## Aset

- `assets/` berisi salinan logo Oguy Apps dan aset brand CekDulu untuk situs.
- `brand/` dan `build.mjs` adalah sumber logo (lihat `README.md`).
- Hanya gunakan screenshot resmi; jangan mengarang tampilan UI.

## Menjalankan/menguji secara lokal

Buka `index.html` langsung di browser, atau jalankan server statis sederhana,
mis. `npx serve` di folder ini.
