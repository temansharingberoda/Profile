# Teman Sharing Beroda — Website Komunitas

Website statis (HTML, CSS, JavaScript) untuk komunitas inline skating **Teman Sharing Beroda**.
Tidak perlu build atau install apa pun, tinggal upload.

## Cara upload ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `teman-sharing-beroda`.
2. Upload **seluruh isi folder ini** (bukan folder pembungkusnya) ke repository: `index.html`, `css/`, `js/`, `assets/`.
3. Buka **Settings → Pages**.
4. Pada *Build and deployment*, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
5. Tunggu 1–2 menit. Website tayang di `https://USERNAME.github.io/teman-sharing-beroda/`.

Untuk domain sendiri (mis. temansharingberoda.com), isi **Custom domain** di halaman Pages yang sama dan arahkan DNS sesuai petunjuk GitHub.

## Struktur

```
index.html          konten semua section
css/style.css       warna, layout, responsive
js/main.js          animasi, carousel event, hitung mundur sesi
js/vendor/          GSAP, ScrollTrigger, Lenis (disimpan lokal)
assets/img/         foto dan logo dari profil komunitas
```

## Mengubah isi

- **Event**: edit array `EVENTS` di bagian atas `js/main.js` (judul, tanggal, kategori, foto, deskripsi).
- **Warna**: ubah variabel di `:root` pada `css/style.css` (`--navy`, `--orange`, `--cream`).
- **Jadwal latihan**: ubah array `SESS` di `js/main.js` dan teks di section `#aktivitas`.
- **Link sosial/kontak**: cari `instagram.com`, `tiktok.com`, `youtube.com`, `wa.me` di `index.html`.

Animasi otomatis dinonaktifkan untuk pengguna yang mengaktifkan *reduced motion* di perangkatnya.
