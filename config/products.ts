// =====================================================
// FILE KONFIGURASI PRODUK
// =====================================================
// Untuk menambah/mengubah produk, edit file ini
// =====================================================

import type { Product } from "@/lib/types";

// =====================================================
// DAFTAR PRODUK
// =====================================================
// Cara menambah produk baru:
// 1. Copy salah satu objek produk di bawah
// 2. Ganti semua nilainya sesuai produk baru
// 3. Pastikan "slug" unik (tidak boleh sama dengan produk lain)
// 4. Pastikan "category" sesuai dengan kategori yang ada
//
// Kategori yang tersedia:
// - "games-mobile"  : Games Mobile
// - "e-wallet"      : E-Wallet  
// - "games-pc"      : Games PC
// - "pulsa"         : Kuota & Pulsa
// - "voucher"       : Voucher
// - "aplikasi"      : Aplikasi Premium
// =====================================================

export const products: Product[] = [
  // ===================================================
  // GAMES MOBILE
  // ===================================================
  {
    id: "ml",
    name: "Mobile Legends",          // Nama yang tampil di website
    slug: "mobile-legends",          // URL produk (huruf kecil, pakai strip -)
    image: "/images/products/mobile-legends.png",  // Path gambar produk
    publisher: "Moonton",            // Nama publisher/penerbit
    category: "games-mobile",        // Kategori produk
    description: "Top up Diamond Mobile Legends Bang Bang dengan harga termurah dan proses instan.",
    items: [
      // Daftar item/nominal yang dijual
      // id: ID unik item
      // name: Nama item yang tampil
      // price: Harga jual
      // originalPrice: Harga coret (opsional, hapus jika tidak ada diskon)
      { id: "ml-86", name: "86 Diamonds", price: 19000, originalPrice: 22000 },
      { id: "ml-172", name: "172 Diamonds", price: 38000, originalPrice: 44000 },
      { id: "ml-257", name: "257 Diamonds", price: 57000, originalPrice: 66000 },
      { id: "ml-344", name: "344 Diamonds", price: 76000, originalPrice: 88000 },
      { id: "ml-429", name: "429 Diamonds", price: 95000, originalPrice: 110000 },
      { id: "ml-514", name: "514 Diamonds", price: 114000, originalPrice: 132000 },
      { id: "ml-706", name: "706 Diamonds", price: 152000, originalPrice: 176000 },
      { id: "ml-878", name: "878 Diamonds", price: 190000, originalPrice: 220000 },
      { id: "ml-2195", name: "2195 Diamonds", price: 475000, originalPrice: 550000 },
      { id: "ml-wp", name: "Twilight Pass", price: 145000, originalPrice: 165000 },
    ],
  },
  {
    id: "ff",
    name: "Free Fire",
    slug: "free-fire",
    image: "/images/products/free-fire.png",
    publisher: "Garena",
    category: "games-mobile",
    description: "Top up Diamond Free Fire dengan harga termurah dan proses cepat.",
    items: [
      { id: "ff-70", name: "70 Diamonds", price: 10000, originalPrice: 12000 },
      { id: "ff-140", name: "140 Diamonds", price: 20000, originalPrice: 24000 },
      { id: "ff-355", name: "355 Diamonds", price: 50000, originalPrice: 60000 },
      { id: "ff-720", name: "720 Diamonds", price: 100000, originalPrice: 120000 },
      { id: "ff-1450", name: "1450 Diamonds", price: 200000, originalPrice: 240000 },
      { id: "ff-mp", name: "Weekly Membership", price: 28000, originalPrice: 35000 },
    ],
  },
  {
    id: "gi",
    name: "Genshin Impact",
    slug: "genshin-impact",
    image: "/images/products/genshin-impact.png",
    publisher: "miHoYo",
    category: "games-mobile",
    description: "Top up Genesis Crystal Genshin Impact dengan harga bersahabat.",
    items: [
      { id: "gi-60", name: "60 Genesis Crystals", price: 16000, originalPrice: 19000 },
      { id: "gi-330", name: "330 Genesis Crystals", price: 79000, originalPrice: 95000 },
      { id: "gi-1090", name: "1090 Genesis Crystals", price: 249000, originalPrice: 299000 },
      { id: "gi-2240", name: "2240 Genesis Crystals", price: 479000, originalPrice: 579000 },
      { id: "gi-bp", name: "Blessing of the Welkin Moon", price: 79000, originalPrice: 89000 },
    ],
  },
  {
    id: "pubgm",
    name: "PUBG Mobile",
    slug: "pubg-mobile",
    image: "/images/products/pubg-mobile.png",
    publisher: "Tencent",
    category: "games-mobile",
    description: "Top up UC PUBG Mobile dengan harga terjangkau.",
    items: [
      { id: "pubg-60", name: "60 UC", price: 15000, originalPrice: 18000 },
      { id: "pubg-325", name: "325 UC", price: 75000, originalPrice: 90000 },
      { id: "pubg-660", name: "660 UC", price: 149000, originalPrice: 179000 },
      { id: "pubg-1800", name: "1800 UC", price: 379000, originalPrice: 449000 },
      { id: "pubg-rp", name: "Royale Pass", price: 149000, originalPrice: 179000 },
    ],
  },
  {
    id: "hsr",
    name: "Honkai Star Rail",
    slug: "honkai-star-rail",
    image: "/images/products/honkai-star-rail.png",
    publisher: "miHoYo",
    category: "games-mobile",
    description: "Top up Oneiric Shard Honkai Star Rail dengan harga murah.",
    items: [
      { id: "hsr-60", name: "60 Oneiric Shard", price: 16000, originalPrice: 19000 },
      { id: "hsr-330", name: "330 Oneiric Shard", price: 79000, originalPrice: 95000 },
      { id: "hsr-1090", name: "1090 Oneiric Shard", price: 249000, originalPrice: 299000 },
      { id: "hsr-ep", name: "Express Supply Pass", price: 79000, originalPrice: 89000 },
    ],
  },
  {
    id: "codm",
    name: "Call of Duty Mobile",
    slug: "call-of-duty-mobile",
    image: "/images/products/codm.png",
    publisher: "Activision",
    category: "games-mobile",
    description: "Top up CP Call of Duty Mobile dengan harga terbaik.",
    items: [
      { id: "codm-80", name: "80 CP", price: 15000, originalPrice: 18000 },
      { id: "codm-420", name: "420 CP", price: 75000, originalPrice: 90000 },
      { id: "codm-880", name: "880 CP", price: 149000, originalPrice: 179000 },
      { id: "codm-bp", name: "Battle Pass", price: 149000, originalPrice: 179000 },
    ],
  },

  // ===================================================
  // E-WALLET
  // ===================================================
  {
    id: "dana",
    name: "Saldo DANA",
    slug: "saldo-dana",
    image: "/images/products/dana.png",
    publisher: "PT Espay Debit Indonesia",
    category: "e-wallet",
    description: "Top up saldo DANA dengan berbagai nominal.",
    items: [
      { id: "dana-10k", name: "Saldo 10.000", price: 11000 },
      { id: "dana-20k", name: "Saldo 20.000", price: 21500 },
      { id: "dana-50k", name: "Saldo 50.000", price: 52000 },
      { id: "dana-100k", name: "Saldo 100.000", price: 103000 },
      { id: "dana-200k", name: "Saldo 200.000", price: 205000 },
      { id: "dana-500k", name: "Saldo 500.000", price: 510000 },
    ],
  },
  {
    id: "gopay",
    name: "Saldo GoPay",
    slug: "saldo-gopay",
    image: "/images/products/gopay.png",
    publisher: "PT GoTo Gojek Tokopedia",
    category: "e-wallet",
    description: "Top up saldo GoPay dengan mudah dan cepat.",
    items: [
      { id: "gopay-10k", name: "Saldo 10.000", price: 11500 },
      { id: "gopay-20k", name: "Saldo 20.000", price: 22000 },
      { id: "gopay-50k", name: "Saldo 50.000", price: 53000 },
      { id: "gopay-100k", name: "Saldo 100.000", price: 104000 },
      { id: "gopay-200k", name: "Saldo 200.000", price: 207000 },
    ],
  },
  {
    id: "shopeepay",
    name: "Saldo ShopeePay",
    slug: "saldo-shopeepay",
    image: "/images/products/shopeepay.png",
    publisher: "Shopee",
    category: "e-wallet",
    description: "Top up saldo ShopeePay dengan proses instan.",
    items: [
      { id: "spay-10k", name: "Saldo 10.000", price: 11000 },
      { id: "spay-20k", name: "Saldo 20.000", price: 21500 },
      { id: "spay-50k", name: "Saldo 50.000", price: 52500 },
      { id: "spay-100k", name: "Saldo 100.000", price: 103500 },
      { id: "spay-200k", name: "Saldo 200.000", price: 206000 },
    ],
  },
  {
    id: "ovo",
    name: "Saldo OVO",
    slug: "saldo-ovo",
    image: "/images/products/ovo.png",
    publisher: "PT Visionet International",
    category: "e-wallet",
    description: "Top up saldo OVO dengan harga bersaing.",
    items: [
      { id: "ovo-10k", name: "Saldo 10.000", price: 11500 },
      { id: "ovo-20k", name: "Saldo 20.000", price: 22000 },
      { id: "ovo-50k", name: "Saldo 50.000", price: 53500 },
      { id: "ovo-100k", name: "Saldo 100.000", price: 105000 },
    ],
  },

  // ===================================================
  // GAMES PC
  // ===================================================
  {
    id: "valorant",
    name: "Valorant",
    slug: "valorant",
    image: "/images/products/valorant.png",
    publisher: "Riot Games",
    category: "games-pc",
    description: "Top up Valorant Points dengan harga terbaik.",
    items: [
      { id: "val-125", name: "125 VP", price: 15000, originalPrice: 18000 },
      { id: "val-420", name: "420 VP", price: 50000, originalPrice: 60000 },
      { id: "val-700", name: "700 VP", price: 80000, originalPrice: 95000 },
      { id: "val-1375", name: "1375 VP", price: 150000, originalPrice: 180000 },
      { id: "val-2400", name: "2400 VP", price: 250000, originalPrice: 300000 },
    ],
  },
  {
    id: "steam",
    name: "Steam Wallet",
    slug: "steam-wallet",
    image: "/images/products/steam.png",
    publisher: "Valve",
    category: "games-pc",
    description: "Top up Steam Wallet Code IDR.",
    items: [
      { id: "steam-12k", name: "IDR 12.000", price: 14000 },
      { id: "steam-45k", name: "IDR 45.000", price: 50000 },
      { id: "steam-90k", name: "IDR 90.000", price: 98000 },
      { id: "steam-120k", name: "IDR 120.000", price: 130000 },
      { id: "steam-250k", name: "IDR 250.000", price: 265000 },
      { id: "steam-400k", name: "IDR 400.000", price: 420000 },
      { id: "steam-600k", name: "IDR 600.000", price: 630000 },
    ],
  },

  // ===================================================
  // PULSA & KUOTA
  // ===================================================
  {
    id: "telkomsel",
    name: "Telkomsel",
    slug: "telkomsel",
    image: "/images/products/telkomsel.png",
    publisher: "Telkomsel",
    category: "pulsa",
    description: "Isi pulsa Telkomsel dengan harga murah.",
    items: [
      { id: "tsel-5k", name: "Pulsa 5.000", price: 6500 },
      { id: "tsel-10k", name: "Pulsa 10.000", price: 11500 },
      { id: "tsel-25k", name: "Pulsa 25.000", price: 26500 },
      { id: "tsel-50k", name: "Pulsa 50.000", price: 51500 },
      { id: "tsel-100k", name: "Pulsa 100.000", price: 101500 },
    ],
  },
  {
    id: "xl",
    name: "XL Axiata",
    slug: "xl-axiata",
    image: "/images/products/xl.png",
    publisher: "PT XL Axiata",
    category: "pulsa",
    description: "Isi pulsa XL dengan harga terjangkau.",
    items: [
      { id: "xl-5k", name: "Pulsa 5.000", price: 6000 },
      { id: "xl-10k", name: "Pulsa 10.000", price: 11000 },
      { id: "xl-25k", name: "Pulsa 25.000", price: 26000 },
      { id: "xl-50k", name: "Pulsa 50.000", price: 51000 },
      { id: "xl-100k", name: "Pulsa 100.000", price: 101000 },
    ],
  },

  // ===================================================
  // VOUCHER
  // ===================================================
  {
    id: "gplay",
    name: "Google Play",
    slug: "google-play",
    image: "/images/products/google-play.png",
    publisher: "Google",
    category: "voucher",
    description: "Voucher Google Play untuk pembelian aplikasi dan game.",
    items: [
      { id: "gplay-20k", name: "IDR 20.000", price: 22000 },
      { id: "gplay-50k", name: "IDR 50.000", price: 53000 },
      { id: "gplay-100k", name: "IDR 100.000", price: 105000 },
      { id: "gplay-150k", name: "IDR 150.000", price: 157000 },
      { id: "gplay-300k", name: "IDR 300.000", price: 312000 },
      { id: "gplay-500k", name: "IDR 500.000", price: 520000 },
    ],
  },
  {
    id: "pln",
    name: "Token PLN",
    slug: "token-pln",
    image: "/images/products/pln.png",
    publisher: "PLN",
    category: "voucher",
    description: "Beli token listrik PLN dengan mudah.",
    items: [
      { id: "pln-20k", name: "Token 20.000", price: 22500 },
      { id: "pln-50k", name: "Token 50.000", price: 52500 },
      { id: "pln-100k", name: "Token 100.000", price: 102500 },
      { id: "pln-200k", name: "Token 200.000", price: 202500 },
      { id: "pln-500k", name: "Token 500.000", price: 502500 },
      { id: "pln-1jt", name: "Token 1.000.000", price: 1002500 },
    ],
  },

  // ===================================================
  // APLIKASI PREMIUM
  // ===================================================
  {
    id: "netflix",
    name: "Netflix",
    slug: "netflix",
    image: "/images/products/netflix.png",
    publisher: "Netflix Inc",
    category: "aplikasi",
    description: "Langganan Netflix Premium dengan harga hemat.",
    items: [
      { id: "netflix-1m", name: "Premium 1 Bulan", price: 54000, originalPrice: 65000 },
      { id: "netflix-3m", name: "Premium 3 Bulan", price: 150000, originalPrice: 195000 },
      { id: "netflix-6m", name: "Premium 6 Bulan", price: 280000, originalPrice: 390000 },
      { id: "netflix-12m", name: "Premium 12 Bulan", price: 520000, originalPrice: 780000 },
    ],
  },
  {
    id: "spotify",
    name: "Spotify Premium",
    slug: "spotify-premium",
    image: "/images/products/spotify.png",
    publisher: "Spotify AB",
    category: "aplikasi",
    description: "Langganan Spotify Premium tanpa iklan.",
    items: [
      { id: "spotify-1m", name: "Premium 1 Bulan", price: 25000, originalPrice: 35000 },
      { id: "spotify-3m", name: "Premium 3 Bulan", price: 70000, originalPrice: 105000 },
      { id: "spotify-6m", name: "Premium 6 Bulan", price: 130000, originalPrice: 210000 },
      { id: "spotify-12m", name: "Premium 12 Bulan", price: 240000, originalPrice: 420000 },
    ],
  },
  {
    id: "canva",
    name: "Canva Pro",
    slug: "canva-pro",
    image: "/images/products/canva.png",
    publisher: "Canva",
    category: "aplikasi",
    description: "Akses Canva Pro untuk desain profesional.",
    items: [
      { id: "canva-1m", name: "Pro 1 Bulan", price: 35000, originalPrice: 45000 },
      { id: "canva-3m", name: "Pro 3 Bulan", price: 95000, originalPrice: 135000 },
      { id: "canva-12m", name: "Pro 12 Bulan", price: 320000, originalPrice: 540000 },
    ],
  },
  {
    id: "youtube",
    name: "YouTube Premium",
    slug: "youtube-premium",
    image: "/images/products/youtube.png",
    publisher: "Google",
    category: "aplikasi",
    description: "YouTube Premium tanpa iklan dengan fitur download.",
    items: [
      { id: "yt-1m", name: "Premium 1 Bulan", price: 35000, originalPrice: 49000 },
      { id: "yt-3m", name: "Premium 3 Bulan", price: 99000, originalPrice: 147000 },
      { id: "yt-6m", name: "Premium 6 Bulan", price: 185000, originalPrice: 294000 },
      { id: "yt-12m", name: "Premium 12 Bulan", price: 350000, originalPrice: 588000 },
    ],
  },
];
