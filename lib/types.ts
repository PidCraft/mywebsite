// =====================================================
// FILE TIPE DATA
// =====================================================
// Jangan edit file ini kecuali Anda paham TypeScript
// =====================================================

// Tipe untuk produk
export interface Product {
  id: string;
  name: string;
  slug: string;
  image: string;
  publisher: string;
  category: string;
  description: string;
  items: ProductItem[];
}

// Tipe untuk item produk (nominal/paket)
export interface ProductItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
}

// Tipe untuk kategori
export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

// Tipe untuk banner
export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  bgColor: string;
  accentColor: string;
  link?: string;
}

// Tipe untuk metode pembayaran
export interface PaymentMethod {
  id: string;
  name: string;
  logo: string;
  fee: number;
  feeType: "fixed" | "percent";
}

// Tipe untuk grup pembayaran
export interface PaymentGroup {
  group: string;
  icon: string;
  methods: PaymentMethod[];
}
