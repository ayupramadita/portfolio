---
title: "Permission Matrix & Role Audit"
description: "Audit akses lintas role pada aplikasi multi-tenant: 12 role, 60+ modul, dan matriks izin yang akhirnya jadi acuan tim produk."
date: 2025-06-18
tags: ["Audit", "Dokumentasi", "Security"]
featured: true
role: "QA Engineer"
---

<aside>
<b>Contoh konten.</b> Ganti isi file ini dengan project kamu sendiri.
</aside>

## Konteks

Aplikasi memiliki banyak role dengan hak akses berbeda, tapi tidak ada dokumen tunggal yang
menjelaskan siapa boleh melakukan apa. Bug akses muncul berulang di setiap rilis.

## Yang dilakukan

1. Inventarisasi seluruh role dan permission dari kode serta UI.
2. Menyusun matriks izin dalam format tabel yang mudah dibaca non-teknis.
3. Menulis test case negatif: memastikan role **tidak** bisa mengakses modul terlarang.
4. Menyepakati perubahan matriks lewat review bersama product owner.

## Dampak

- Bug otorisasi turun signifikan setelah matriks dipakai sebagai gate sebelum rilis.
- Tim produk memakai matriks yang sama sebagai acuan desain fitur baru.
