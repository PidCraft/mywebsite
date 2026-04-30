// =====================================================
// FILE KONFIGURASI WEBSITE
// =====================================================
// Untuk mengubah informasi website, edit file ini
// =====================================================

// =====================================================
// INFORMASI WEBSITE
// =====================================================

export const siteConfig = {
  // Nama website (tampil di header dan title)
  name: "TopUpStore",
  
  // Tagline website
  tagline: "Top Up Game & Produk Digital Termurah",
  
  // Deskripsi untuk SEO
  description: "Platform top up game dan produk digital terpercaya dengan harga termurah dan proses instan. Mobile Legends, Free Fire, PUBG Mobile, Genshin Impact, dan lainnya.",
  
  // URL website (ganti dengan domain Anda)
  url: "https://topupstore.com",
  
  // Logo website
  logo: "/images/logo.png",
  
  // Favicon
  favicon: "/favicon.ico",
};

// =====================================================
// KONTAK & SOSIAL MEDIA
// =====================================================

export const contactConfig = {
  // Email customer service
  email: "cs@topupstore.com",
  
  // Nomor WhatsApp (format internasional tanpa +)
  whatsapp: "6281234567890",
  
  // Jam operasional
  operationalHours: "24 Jam",
  
  // Alamat (opsional)
  address: "Jakarta, Indonesia",
};

export const socialMediaConfig = {
  // URL sosial media (kosongkan jika tidak ada)
  instagram: "https://instagram.com/topupstore",
  facebook: "https://facebook.com/topupstore",
  twitter: "https://twitter.com/topupstore",
  tiktok: "https://tiktok.com/@topupstore",
  youtube: "",
  discord: "",
};

// =====================================================
// LINK NAVIGASI HEADER
// =====================================================

export const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Cek Transaksi", href: "/cek-transaksi" },
  // Tambahkan link lain di sini
  // { name: "Tentang Kami", href: "/tentang" },
  // { name: "Kontak", href: "/kontak" },
];

// =====================================================
// LINK FOOTER
// =====================================================

export const footerLinks = {
  // Kolom Layanan
  layanan: [
    { name: "Top Up Game", href: "/#games-mobile" },
    { name: "E-Wallet", href: "/#e-wallet" },
    { name: "Voucher", href: "/#voucher" },
    { name: "Pulsa & Kuota", href: "/#pulsa" },
  ],
  
  // Kolom Bantuan
  bantuan: [
    { name: "Cara Pemesanan", href: "/cara-order" },
    { name: "Cek Transaksi", href: "/cek-transaksi" },
    { name: "FAQ", href: "/faq" },
    { name: "Hubungi Kami", href: "/kontak" },
  ],
  
  // Kolom Legal
  legal: [
    { name: "Syarat & Ketentuan", href: "/terms" },
    { name: "Kebijakan Privasi", href: "/privacy" },
  ],
};

// =====================================================
// KEUNGGULAN / FITUR WEBSITE
// =====================================================

export const features = [
  {
    icon: "zap",
    title: "Proses Instan",
    description: "Diamond langsung masuk 1-5 menit",
  },
  {
    icon: "shield-check",
    title: "100% Aman",
    description: "Transaksi dijamin aman & terpercaya",
  },
  {
    icon: "headphones",
    title: "Support 24/7",
    description: "Customer service siap membantu",
  },
  {
    icon: "tag",
    title: "Harga Termurah",
    description: "Harga bersaing dengan promo menarik",
  },
];
