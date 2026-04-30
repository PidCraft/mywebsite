// =====================================================
// FILE KONFIGURASI METODE PEMBAYARAN
// =====================================================
// Untuk menambah/mengubah metode pembayaran, edit file ini
// =====================================================

import type { PaymentMethod, PaymentGroup } from "@/lib/types";

// =====================================================
// DAFTAR METODE PEMBAYARAN
// =====================================================
// Cara menambah metode pembayaran baru:
// 1. Tambahkan objek baru di dalam array "methods"
// 2. Pastikan "id" unik
// 3. Untuk logo, simpan di folder /public/images/payments/
//
// Untuk menambah grup pembayaran baru:
// 1. Tambahkan objek baru di array paymentMethods
// 2. Isi group, icon, dan daftar methods
//
// Icon yang tersedia (dari Lucide Icons):
// - "qr-code"      : QR Code
// - "wallet"       : Dompet
// - "building"     : Bank/Gedung
// - "store"        : Toko
// - "credit-card"  : Kartu Kredit
// =====================================================

export const paymentMethods: PaymentGroup[] = [
  // ===================================================
  // QRIS
  // ===================================================
  {
    group: "QRIS",                    // Nama grup
    icon: "qr-code",                  // Icon untuk grup
    methods: [
      {
        id: "qris",
        name: "QRIS",                 // Nama metode pembayaran
        logo: "/images/payments/qris.png",  // Logo
        fee: 0,                       // Biaya admin (0 = gratis)
        feeType: "fixed",             // "fixed" = nominal tetap, "percent" = persentase
      },
    ],
  },

  // ===================================================
  // E-WALLET
  // ===================================================
  {
    group: "E-Wallet",
    icon: "wallet",
    methods: [
      {
        id: "dana",
        name: "DANA",
        logo: "/images/payments/dana.png",
        fee: 0,
        feeType: "fixed",
      },
      {
        id: "gopay",
        name: "GoPay",
        logo: "/images/payments/gopay.png",
        fee: 0,
        feeType: "fixed",
      },
      {
        id: "ovo",
        name: "OVO",
        logo: "/images/payments/ovo.png",
        fee: 0,
        feeType: "fixed",
      },
      {
        id: "shopeepay",
        name: "ShopeePay",
        logo: "/images/payments/shopeepay.png",
        fee: 0,
        feeType: "fixed",
      },
      {
        id: "linkaja",
        name: "LinkAja",
        logo: "/images/payments/linkaja.png",
        fee: 0,
        feeType: "fixed",
      },
    ],
  },

  // ===================================================
  // TRANSFER BANK
  // ===================================================
  {
    group: "Transfer Bank",
    icon: "building",
    methods: [
      {
        id: "bca",
        name: "Bank BCA",
        logo: "/images/payments/bca.png",
        fee: 4000,                    // Biaya admin Rp 4.000
        feeType: "fixed",
      },
      {
        id: "bni",
        name: "Bank BNI",
        logo: "/images/payments/bni.png",
        fee: 4000,
        feeType: "fixed",
      },
      {
        id: "bri",
        name: "Bank BRI",
        logo: "/images/payments/bri.png",
        fee: 4000,
        feeType: "fixed",
      },
      {
        id: "mandiri",
        name: "Bank Mandiri",
        logo: "/images/payments/mandiri.png",
        fee: 4000,
        feeType: "fixed",
      },
      {
        id: "permata",
        name: "Bank Permata",
        logo: "/images/payments/permata.png",
        fee: 4000,
        feeType: "fixed",
      },
    ],
  },

  // ===================================================
  // CONVENIENCE STORE (MINIMARKET)
  // ===================================================
  {
    group: "Convenience Store",
    icon: "store",
    methods: [
      {
        id: "indomaret",
        name: "Indomaret",
        logo: "/images/payments/indomaret.png",
        fee: 2500,                    // Biaya admin Rp 2.500
        feeType: "fixed",
      },
      {
        id: "alfamart",
        name: "Alfamart",
        logo: "/images/payments/alfamart.png",
        fee: 2500,
        feeType: "fixed",
      },
    ],
  },
];

// =====================================================
// METODE PEMBAYARAN DI FOOTER
// =====================================================
// Daftar logo pembayaran yang tampil di footer website
// =====================================================

export const footerPaymentLogos = [
  { name: "QRIS", logo: "/images/payments/qris.png" },
  { name: "DANA", logo: "/images/payments/dana.png" },
  { name: "GoPay", logo: "/images/payments/gopay.png" },
  { name: "OVO", logo: "/images/payments/ovo.png" },
  { name: "ShopeePay", logo: "/images/payments/shopeepay.png" },
  { name: "BCA", logo: "/images/payments/bca.png" },
  { name: "BNI", logo: "/images/payments/bni.png" },
  { name: "BRI", logo: "/images/payments/bri.png" },
  { name: "Mandiri", logo: "/images/payments/mandiri.png" },
  { name: "Indomaret", logo: "/images/payments/indomaret.png" },
  { name: "Alfamart", logo: "/images/payments/alfamart.png" },
];
