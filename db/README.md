# CekDulu — Remote Database (host)

Berkas JSON database CekDulu yang disajikan publik untuk fitur **Update Database**
di aplikasi. Aplikasi mengunduh berkas ini bila pengguna menekan "Update
Database" (offline-first: gagal/unduh tidak valid → tetap pakai database bawaan).

URL dasar (GitHub Pages): `https://oguy1991-bot.github.io/oguy-apps-web/db/`

## Cara memperbarui database (tanpa update aplikasi)

1. Edit data di project CekDulu (`K:\Project Code\CekDulu\data\`).
2. **Naikkan `version`** di `databaseMeta.json` (versi saat ini `0.2.0`, mis.
   `0.2.0` → `0.2.1`) — wajib, agar aplikasi mendeteksi ada pembaruan.
3. Jalankan `npm run validate:db` di project CekDulu (pastikan valid).
4. Salin 8 berkas berikut ke folder ini lalu commit + push:
   `databaseMeta.json, officialDomains.json, scamKeywords.json, suspiciousTlds.json,
   shortenerDomains.json, scamPatterns.json, safeActions.json, replyTemplates.json`.
5. Pengguna menekan "Update Database" → mengunduh versi baru.

> Catatan: hanya data deteksi (bukan rahasia). Blacklist contoh `.test` tidak
> ikut di-host. Validasi schema dilakukan ulang di aplikasi sebelum dipakai.
