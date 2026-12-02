# Traceability SCM Lab

Baseline: `dd3dbdfc45ce0cece1dd554cf31d8595e49b08df`.

| Defect | Deskripsi | Branch | Commit | PR | Status QA |
|---|---|---|---|---|---|
| #1 | Penjumlahan string | bugfix/arithmetic | 309eaa8 | #5 | Unit test salinan PASS; QA independen pending |
| #2 | Pembagian nol | bugfix/arithmetic | 309eaa8 | #5 | Unit test salinan PASS; QA independen pending |
| #3 | Input kosong | bugfix/form-state | e7f6da8 | #6 | Unit test salinan PASS; QA independen pending |
| #4 | Reset hasil | bugfix/form-state | e7f6da8 | #6 | Unit test salinan PASS; QA independen pending |

## Log eksekusi lokal
Node.js v22.16.0; pengujian pada salinan fungsi perbaikan, bukan browser atau CI repository.
```text
DEF-01 PASS
DEF-02 PASS
DEF-03 PASS
DEF-04 PASS
REG-01 PASS
REG-02 PASS
REG-03 PASS
REG-04 PASS
```
Setelah kedua PR digabung, jalankan `node tests/regression.test.js` dari root repository dan lampirkan log aktual. Lakukan uji browser sesuai langkah pada tiket. Jangan tutup tiket sebelum verifikasi.

## Kontribusi
Identifikasi, perubahan kode, rancangan test, dan dokumentasi dibantu AI atas permintaan pemilik repository. Review mahasiswa dan verifikasi independen belum dilakukan.
