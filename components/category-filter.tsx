"use client";

import { Button } from "@/components/ui/button";
import { categories } from "@/lib/products";
import {
  LayoutGrid,
  Smartphone,
  Wallet,
  Monitor,
  Signal,
  Ticket,
  AppWindow,
} from "lucide-react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ElementType> = {
  grid: LayoutGrid,
  smartphone: Smartphone,
  wallet: Wallet,
  monitor: Monitor,
  signal: Signal,
  ticket: Ticket,
  "app-window": AppWindow,
};

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <h2 className="mb-6 text-xl font-semibold">Kategori Produk</h2>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const Icon = iconMap[category.icon];
            const isActive = activeCategory === category.id;

            return (
              <Button
                key={category.id}
                variant={isActive ? "default" : "secondary"}
                size="sm"
                onClick={() => onCategoryChange(category.id)}
                className={cn(
                  "flex items-center gap-2 transition-all",
                  isActive && "shadow-lg shadow-primary/25"
                )}
              >
                <Icon className="h-4 w-4" />
                {category.name}
              </Button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
