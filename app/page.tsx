"use client";

import { Header } from "@/components/header";
import { BannerCarousel } from "@/components/banner-carousel";
import { BestSellers } from "@/components/best-sellers";
import { CategorySection } from "@/components/category-section";
import { Footer } from "@/components/footer";
import { categories, getProductsByCategory } from "@/lib/products";
import {
  Smartphone,
  Wallet,
  Monitor,
  Signal,
  Ticket,
  AppWindow,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  smartphone: Smartphone,
  wallet: Wallet,
  monitor: Monitor,
  signal: Signal,
  ticket: Ticket,
  "app-window": AppWindow,
};

export default function HomePage() {
  // Filter out "all" from categories for individual sections
  const productCategories = categories.filter((cat) => cat.id !== "all");

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <BannerCarousel />
        <BestSellers />

        {/* Quick Navigation */}
        <section className="py-6">
          <div className="container mx-auto px-4">
            <div className="mb-4 text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-primary">
                Kategori Produk
              </p>
              <h2 className="text-xl font-bold md:text-2xl">
                Pilih Produk Kamu Disini
              </h2>
            </div>

            {/* Category Quick Links */}
            <div className="flex flex-wrap justify-center gap-2">
              {productCategories.map((category) => {
                const Icon = iconMap[category.icon];
                return (
                  <a
                    key={category.id}
                    href={`#${category.id}`}
                    className={cn(
                      "flex items-center gap-2 rounded-full border border-border/50 bg-card/50 px-4 py-2 text-sm font-medium transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {category.name}
                  </a>
                );
              })}
            </div>
          </div>
        </section>

        {/* Individual Category Sections */}
        {productCategories.map((category) => {
          const products = getProductsByCategory(category.id);
          return (
            <CategorySection
              key={category.id}
              id={category.id}
              name={category.name}
              products={products}
            />
          );
        })}
      </main>
      <Footer />
    </div>
  );
}
