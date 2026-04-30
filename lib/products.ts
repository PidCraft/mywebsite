// =====================================================
// FILE HELPER PRODUK
// =====================================================
// File ini mengambil data dari /config/products.ts
// Jangan edit file ini, edit di folder /config/
// =====================================================

// Re-export types
export type { Product, ProductItem, Category } from "./types";

// Import data dari config
export { products } from "@/config/products";
export { categories } from "@/config/categories";

// Import untuk fungsi helper
import { products } from "@/config/products";

// Fungsi untuk mendapatkan produk berdasarkan slug
export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

// Fungsi untuk mendapatkan produk berdasarkan kategori
export function getProductsByCategory(categoryId: string) {
  if (categoryId === "all") return products;
  return products.filter((p) => p.category === categoryId);
}

// Fungsi untuk format harga ke Rupiah
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
