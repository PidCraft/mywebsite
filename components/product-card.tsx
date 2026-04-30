import Link from "next/link";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/types";
import {
  Gamepad2,
  Wallet,
  Monitor,
  Signal,
  Ticket,
  AppWindow,
} from "lucide-react";

const categoryIconMap: Record<string, React.ElementType> = {
  "games-mobile": Gamepad2,
  "e-wallet": Wallet,
  "games-pc": Monitor,
  pulsa: Signal,
  voucher: Ticket,
  aplikasi: AppWindow,
};

const categoryColorMap: Record<string, string> = {
  "games-mobile": "bg-blue-500/10 text-blue-400",
  "e-wallet": "bg-green-500/10 text-green-400",
  "games-pc": "bg-purple-500/10 text-purple-400",
  pulsa: "bg-orange-500/10 text-orange-400",
  voucher: "bg-pink-500/10 text-pink-400",
  aplikasi: "bg-cyan-500/10 text-cyan-400",
};

const categoryNameMap: Record<string, string> = {
  "games-mobile": "Mobile",
  "e-wallet": "E-Wallet",
  "games-pc": "PC",
  pulsa: "Pulsa",
  voucher: "Voucher",
  aplikasi: "Apps",
};

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const Icon = categoryIconMap[product.category] || Gamepad2;
  const colorClass = categoryColorMap[product.category] || "bg-primary/10 text-primary";
  const categoryName = categoryNameMap[product.category] || product.category;

  return (
    <Link href={`/produk/${product.slug}`}>
      <Card className="group h-full overflow-hidden border-border/50 bg-card transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
        <CardContent className="p-0">
          {/* Product Image */}
          <div className="relative aspect-square overflow-hidden bg-secondary/50">
            {/* Gambar Produk */}
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              onError={(e) => {
                // Fallback jika gambar tidak ditemukan
                const target = e.target as HTMLImageElement;
                target.style.display = "none";
              }}
            />
            {/* Icon sebagai fallback */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Icon className="h-16 w-16 text-muted-foreground/30" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
            
            {/* Category Badge */}
            <Badge
              variant="secondary"
              className={`absolute top-3 left-3 ${colorClass} border-0`}
            >
              <Icon className="mr-1 h-3 w-3" />
              {categoryName}
            </Badge>
          </div>

          {/* Product Info */}
          <div className="p-4">
            <h3 className="mb-1 font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-1">
              {product.publisher}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
