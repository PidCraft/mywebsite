"use client";

import { Product } from "@/lib/products";
import { ProductCard } from "./product-card";
import {
  Smartphone,
  Wallet,
  Monitor,
  Signal,
  Ticket,
  AppWindow,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  "games-mobile": Smartphone,
  "e-wallet": Wallet,
  "games-pc": Monitor,
  pulsa: Signal,
  voucher: Ticket,
  aplikasi: AppWindow,
};

const categoryColors: Record<string, string> = {
  "games-mobile": "from-blue-500/20 to-blue-600/5 border-blue-500/30",
  "e-wallet": "from-green-500/20 to-green-600/5 border-green-500/30",
  "games-pc": "from-purple-500/20 to-purple-600/5 border-purple-500/30",
  pulsa: "from-orange-500/20 to-orange-600/5 border-orange-500/30",
  voucher: "from-pink-500/20 to-pink-600/5 border-pink-500/30",
  aplikasi: "from-cyan-500/20 to-cyan-600/5 border-cyan-500/30",
};

const iconColors: Record<string, string> = {
  "games-mobile": "text-blue-400 bg-blue-500/20",
  "e-wallet": "text-green-400 bg-green-500/20",
  "games-pc": "text-purple-400 bg-purple-500/20",
  pulsa: "text-orange-400 bg-orange-500/20",
  voucher: "text-pink-400 bg-pink-500/20",
  aplikasi: "text-cyan-400 bg-cyan-500/20",
};

interface CategorySectionProps {
  id: string;
  name: string;
  products: Product[];
}

export function CategorySection({ id, name, products }: CategorySectionProps) {
  const Icon = iconMap[id];
  const colorClass = categoryColors[id] || "from-primary/20 to-primary/5 border-primary/30";
  const iconColorClass = iconColors[id] || "text-primary bg-primary/20";

  if (products.length === 0) return null;

  return (
    <section className="py-6" id={id}>
      <div className="container mx-auto px-4">
        <div
          className={`rounded-2xl border bg-gradient-to-br p-6 ${colorClass}`}
        >
          {/* Section Header */}
          <div className="mb-6 flex items-center gap-3">
            <div className={`rounded-xl p-2.5 ${iconColorClass}`}>
              <Icon className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{name}</h2>
              <p className="text-sm text-muted-foreground">
                {products.length} produk tersedia
              </p>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
