/*
 * Konfigurasi situs Oguy Apps — UBAH DI SINI SAJA.
 * Nilai yang sering berubah dikumpulkan di satu tempat agar mudah dirawat.
 */
window.OGUY_CONFIG = {
  contactEmail: 'oguyapps@gmail.com',
  cekdulu: {
    // "coming-soon" sebelum rilis Play Store, "live" setelah rilis.
    releaseStatus: 'coming-soon',
    // Isi/edit saat aplikasi sudah live di Play Store.
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.cekdulu.app',
    plusPrice: 'Rp29.000',
  },
  antrify: {
    // Antrify adalah web app (PWA/SaaS), BUKAN aplikasi Play Store.
    // "coming-soon" sebelum live, "live" setelah app bisa diakses.
    releaseStatus: 'coming-soon',
    // Isi/edit saat web app sudah bisa diakses (dev/demo pakai subdomain Vercel).
    appUrl: 'https://antrify.vercel.app',
    // Harga langganan mulai dari (tampil di landing).
    priceMonthly: 'Rp99.000',
  },
};

// Mengatur tombol unduh berdasarkan status rilis. Tanpa JS, HTML menampilkan
// "Segera Hadir" sebagai default yang aman.
document.addEventListener('DOMContentLoaded', function () {
  var cfg = window.OGUY_CONFIG.cekdulu;
  var buttons = document.querySelectorAll('[data-play-button]');
  buttons.forEach(function (btn) {
    if (cfg.releaseStatus === 'live') {
      btn.textContent = 'Download di Google Play';
      btn.setAttribute('href', cfg.playStoreUrl);
      btn.classList.remove('btn--disabled');
      btn.removeAttribute('aria-disabled');
    } else {
      btn.textContent = 'Segera Hadir di Google Play';
      btn.setAttribute('href', '#');
      btn.classList.add('btn--disabled');
      btn.setAttribute('aria-disabled', 'true');
    }
  });
  document.querySelectorAll('[data-contact-email]').forEach(function (el) {
    el.textContent = window.OGUY_CONFIG.contactEmail;
    el.setAttribute('href', 'mailto:' + window.OGUY_CONFIG.contactEmail);
  });
  document.querySelectorAll('[data-plus-price]').forEach(function (el) {
    el.textContent = cfg.plusPrice;
  });

  // --- Antrify (web app / SaaS) ---
  var bq = window.OGUY_CONFIG.antrify;
  document.querySelectorAll('[data-antrify-button]').forEach(function (btn) {
    if (bq.releaseStatus === 'live') {
      btn.textContent = 'Coba Sekarang';
      btn.setAttribute('href', bq.appUrl);
      btn.classList.remove('btn--disabled');
      btn.removeAttribute('aria-disabled');
    } else {
      btn.textContent = 'Segera Hadir';
      btn.setAttribute('href', '#');
      btn.classList.add('btn--disabled');
      btn.setAttribute('aria-disabled', 'true');
    }
  });
  document.querySelectorAll('[data-antrify-price]').forEach(function (el) {
    el.textContent = bq.priceMonthly;
  });
});
