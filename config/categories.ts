// =====================================================
// FILE KONFIGURASI KATEGORI
// =====================================================
// Untuk menambah/mengubah kategori produk, edit file ini
// =====================================================

import type { Category } from "@/lib/types";

// =====================================================
// DAFTAR KATEGORI
// =====================================================
// Cara menambah kategori baru:
// 1. Tambahkan objek baru di array categories di bawah
// 2. Pastikan "id" unik dan sama dengan "category" di produk
// 3. Pilih icon dari Lucide Icons (https://lucide.dev/icons)
// 4. Pilih warna tema untuk section kategori
//
// Warna yang tersedia untuk "color":
// - "blue"    : Biru
// - "green"   : Hijau
// - "purple"  : Ungu
// - "orange"  : Oranye
// - "pink"    : Pink
// - "yellow"  : Kuning
// - "red"     : Merah
// - "cyan"    : Cyan
// =====================================================

export const categories: Category[] = [
  {
    id: "all",              // ID kategori (untuk filter)
    name: "Semua",          // Nama yang tampil di website
    icon: "grid",           // Nama icon dari Lucide
    color: "blue",          // Warna tema section
  },
  {
    id: "games-mobile",
    name: "Games Mobile",
    icon: "smartphone",
    color: "blue",
  },
  {
    id: "e-wallet",
    name: "E-Wallet",
    icon: "wallet",
    color: "green",
  },
  {
    id: "games-pc",
    name: "Games PC",
    icon: "monitor",
    color: "purple",
  },
  {
    id: "pulsa",
    name: "Kuota & Pulsa",
    icon: "signal",
    color: "orange",
  },
  {
    id: "voucher",
    name: "Voucher",
    icon: "ticket",
    color: "pink",
  },
  {
    id: "aplikasi",
    name: "Aplikasi Premium",
    icon: "app-window",
    color: "cyan",
  },
];
