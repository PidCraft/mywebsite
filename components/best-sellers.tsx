"use client";

import Link from "next/link";
import Image from "next/image";
import { Flame } from "lucide-react";
import { products } from "@/config/products";
import { bestSellerSlugs } from "@/config/best-sellers";

export function BestSellers() {
  const bestSellers = bestSellerSlugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean);

  return (
    <section className="py-6 md:py-8">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="mb-6 flex items-center gap-2">
          <Flame className="h-5 w-5 text-orange-500" />
          <h2 className="text-lg font-bold">Terlaris</h2>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:gap-4">
          {bestSellers.map((product) => {
            if (!product) return null;
            return (
              <Link
                key={product.id}
                href={`/produk/${product.slug}`}
                className="group flex items-center gap-3 rounded-xl bg-card/50 p-3 transition-all hover:bg-card hover:shadow-lg lg:p-4"
              >
                {/* Product Image */}
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-muted lg:h-14 lg:w-14">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                    onError={(e) => {
                      // Fallback jika gambar tidak ditemukan
                      const target = e.target as HTMLImageElement;
                      target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(product.name)}&background=random&size=100`;
                    }}
                  />
                </div>

                {/* Product Info */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold group-hover:text-primary lg:text-base">
                    {product.name}
                  </h3>
                  <p className="truncate text-xs text-muted-foreground">
                    {product.publisher}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
