---
title: "SPACE Platform — Regression Suite"
description: "Membangun ulang regression suite untuk platform HR & kolaborasi: 240+ skenario Playwright, data fixture terisolasi, dan laporan hasil otomatis per rilis."
date: 2025-11-10
tags: ["Playwright", "Pytest", "CI/CD"]
featured: true
role: "QA Automation Engineer"
link: "https://github.com/ayupramadita/space-apps"
linkLabel: "Lihat repo"
cover: "images/contoh-regression-suite/cover.svg"
---

<aside>
<b>Contoh konten.</b> Ganti isi file ini dengan project kamu sendiri, atau hapus setelah
menjalankan importer Notion.
</aside>

## Masalah

Regression test manual memakan dua hari per rilis dan hasilnya tidak konsisten antar penguji.
Tidak ada satu pun sumber kebenaran tentang fitur mana yang sudah tertutup.

## Pendekatan

- Memetakan ulang modul kritis: OKR, performance review, attendance, dan manajemen pengguna.
- Menulis ulang skenario dalam Playwright dengan **Page Object Model** supaya locator mudah
  dirawat.
- Membuat fixture data terisolasi per skenario, sehingga test bisa berjalan paralel.
- Menambahkan screenshot otomatis saat gagal sebagai bukti di pipeline.

## Hasil

| Metrik | Sebelum | Sesudah |
| --- | --- | --- |
| Waktu regression | 2 hari | 45 menit |
| Cakupan modul kritis | 40% | 95% |
| False positive | sering | hampir nol |

## Pelajaran

Investasi terbesar bukan di jumlah test, tapi di **kestabilan locator** dan **data yang
deterministik**.
