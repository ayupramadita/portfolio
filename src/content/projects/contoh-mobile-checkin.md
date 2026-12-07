---
title: "Mobile Check-in — Appium Test Pack"
description: "Otomatisasi alur absensi mobile: clock-in/clock-out, validasi lokasi, dan skenario offline, dijalankan di device farm setiap malam."
date: 2025-02-04
tags: ["Appium", "Android", "Mobile"]
featured: false
role: "QA Automation"
---

<aside>
<b>Contoh konten.</b> Ganti isi file ini dengan project kamu sendiri.
</aside>

## Ringkasan

Alur absensi adalah fitur yang paling sering dipakai setiap pagi — dan paling mahal kalau
rusak. Test pack ini memastikan alur tersebut tetap berjalan di berbagai kondisi device.

## Cakupan

- Clock-in dan clock-out normal, termasuk perhitungan keterlambatan.
- Validasi radius lokasi dan izin GPS yang ditolak.
- Perilaku saat koneksi terputus lalu tersambung kembali.
- Konsistensi data antara aplikasi mobile dan dashboard web.

## Catatan teknis

Test dijalankan pada Appium dengan device farm, memakai akun uji khusus yang datanya
dibersihkan sebelum setiap run.
