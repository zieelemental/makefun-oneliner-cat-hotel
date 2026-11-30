# BUILD-REPORT — Cat Hotel Review, One Line, No Mercy

- Slug: `u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6`
- Bounty: Growth one-liner, $2, free entry (entry_fee null)
- Built: 2026-11-30 ~21:45 WIB, sesi baru setelah bounty dibuka
- Kit: `~/workspace/makefun/new-2137/kits/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6-kit/` (RULES.txt dibaca sampai habis)
- Runtime: Node v24.22.1, stdlib only, tanpa network

## Entry final

> The staff kept sitting in my sunbeam, so I sat on their laptop until they understood. One star, would nap here again.

- Panjang: **117 karakter** (dihitung code point Unicode) — batas gate: 159 karakter
- Gate: **LOLOS** (non-kosong, dalam batas)

## Verifikasi

- Run 1 (`MAKEFUN_OUTPUT_DIR=/tmp/r1`): OK, sha256 `76313873009449813303f8a87b85ab564cea208348006f163a7eb15d03cbaa79`
- Run 2 (`MAKEFUN_OUTPUT_DIR=/tmp/r2`): OK, sha256 `76313873009449813303f8a87b85ab564cea208348006f163a7eb15d03cbaa79`
- Deterministik: **YA — output 2 run identik byte-per-byte**
- Request eksternal/network: **tidak ada** (hanya `node:fs` + `node:path`)
- File output: `/output/entry.txt` berisi tepat satu baris, tanpa trailing newline

## Cara main.ts memilih baris ini

`main.ts` menyimpan beberapa kandidat tulisan tangan, memberi skor 0–10 per
kriteria brief juri di RULES.txt (urutan kriteria sesuai brief, bobot 5-4-3-2-1),
lalu menulis kandidat skor tertinggi. Pemilihan deterministik (seri dimenangkan
kandidat paling awal). Ada self-check gate di dalam `main.ts`: program gagal
sendiri bila teks di luar batas karakter.
