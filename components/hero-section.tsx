"use client";

import { Sparkles, Zap, Shield, Clock } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background py-16 md:py-24">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            <span>Platform Top Up Terpercaya #1</span>
          </div>

          {/* Heading */}
          <h1 className="mb-6 text-balance text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Top Up Game &{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Produk Digital
            </span>{" "}
            Termurah
          </h1>

          {/* Description */}
          <p className="mb-10 text-pretty text-lg text-muted-foreground md:text-xl">
            Isi saldo game favorit kamu dengan harga termurah, proses instan, dan
            layanan 24 jam. Tersedia berbagai macam game dan produk digital.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card/50 p-4 backdrop-blur">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Proses Instan</p>
                <p className="text-sm text-muted-foreground">1-5 menit</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card/50 p-4 backdrop-blur">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <Shield className="h-5 w-5 text-accent" />
              </div>
              <div className="text-left">
                <p className="font-semibold">100% Aman</p>
                <p className="text-sm text-muted-foreground">Terjamin</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 rounded-xl bg-card/50 p-4 backdrop-blur">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold">24/7 Support</p>
                <p className="text-sm text-muted-foreground">Selalu aktif</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
