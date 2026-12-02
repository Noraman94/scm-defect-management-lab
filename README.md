# SCM & Defect Management Lab

Kalkulator web sederhana untuk simulasi empat defect yang sengaja ditanam pada baseline `dd3dbdf`.

## Cara menjalankan
Buka `index.html` melalui browser setelah mengunduh repository. Untuk unit test, gunakan Node.js 22 dan jalankan `node tests/regression.test.js` setelah kedua PR digabungkan.

## SCM workflow
Baseline main → GitHub Issue → bugfix branch → Conventional Commit → Pull Request → review → merge → QA → close issue.

- [Defect tracker](../../issues)
- [Pull requests](../../pulls)
- [Traceability dan log pengujian](docs/traceability.md)

## Tata kelola yang disarankan
Larang force push ke main, wajibkan PR dan review independen, jalankan regression test sebelum merge. Tiket selesai setelah bukti uji dan verifikasi dicatat. Aturan ini merupakan usulan, bukan klaim bahwa branch protection sudah aktif.

## Status dan kontribusi
Pembuatan artefak dibantu AI atas permintaan pemilik repository. Review mahasiswa, penggabungan PR dan QA browser masih perlu dilakukan sebelum penyerahan. Tidak ada klaim review manusia yang belum terjadi.
