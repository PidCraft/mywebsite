// =====================================================
// FILE KONFIGURASI BANNER / SLIDER
// =====================================================
// Untuk menambah/mengubah banner slider, edit file ini
// =====================================================

import type { Banner } from "@/lib/types";

// =====================================================
// DAFTAR BANNER
// =====================================================
// Cara menambah banner baru:
// 1. Tambahkan objek baru di array banners di bawah
// 2. Isi semua field sesuai kebutuhan
// 3. Untuk gambar, simpan di folder /public/images/banners/
//
// Warna yang tersedia untuk "bgColor" dan "accentColor":
// - "amber"  : Kuning emas
// - "blue"   : Biru
// - "purple" : Ungu
// - "green"  : Hijau
// - "red"    : Merah
// - "pink"   : Pink
// - "cyan"   : Cyan
// =====================================================

export const banners: Banner[] = [
  {
    id: "1",
    title: "OPEN 24 JAM!",                        // Judul utama banner
    subtitle: "24 HOURS ALWAYS OPEN EVERYDAY",   // Subjudul
    description: "Siap Melayani Kebutuhan Anda Kapanpun",  // Deskripsi
    image: "/images/banners/banner-1.jpg",       // Path gambar (opsional)
    bgColor: "amber",                            // Warna background
    accentColor: "amber",                        // Warna aksen teks
    link: "/",                                   // Link ketika diklik (opsional)
  },
  {
    id: "2",
    title: "PROMO SPESIAL!",
    subtitle: "DISCOUNT UP TO 20%",
    description: "Top Up Sekarang dan Dapatkan Bonus Diamond",
    image: "/images/banners/banner-2.jpg",
    bgColor: "blue",
    accentColor: "blue",
    link: "/",
  },
  {
    id: "3",
    title: "PROSES INSTAN",
    subtitle: "1-5 MINUTES DELIVERY",
    description: "Diamond & Voucher Langsung Masuk ke Akun Kamu",
    image: "/images/banners/banner-3.jpg",
    bgColor: "purple",
    accentColor: "purple",
    link: "/",
  },
];
