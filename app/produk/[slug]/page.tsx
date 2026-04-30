"use client";

import { use, useState, useMemo } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getProductBySlug, formatPrice, type ProductItem } from "@/lib/products";
import {
  ChevronLeft,
  Zap,
  Shield,
  Clock,
  CheckCircle2,
  AlertCircle,
  Copy,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

interface PaymentMethod {
  id: string;
  name: string;
  category: string;
  fee: number;
}

const paymentMethods: PaymentMethod[] = [
  { id: "qris", name: "QRIS", category: "E-Wallet", fee: 0 },
  { id: "dana", name: "DANA", category: "E-Wallet", fee: 1000 },
  { id: "gopay", name: "GoPay", category: "E-Wallet", fee: 1000 },
  { id: "ovo", name: "OVO", category: "E-Wallet", fee: 1000 },
  { id: "shopeepay", name: "ShopeePay", category: "E-Wallet", fee: 1000 },
  { id: "bca", name: "BCA Virtual Account", category: "Bank Transfer", fee: 2500 },
  { id: "mandiri", name: "Mandiri Virtual Account", category: "Bank Transfer", fee: 2500 },
  { id: "bni", name: "BNI Virtual Account", category: "Bank Transfer", fee: 2500 },
  { id: "bri", name: "BRI Virtual Account", category: "Bank Transfer", fee: 2500 },
  { id: "alfamart", name: "Alfamart", category: "Convenience Store", fee: 2500 },
  { id: "indomaret", name: "Indomaret", category: "Convenience Store", fee: 2500 },
];

export default function ProductPage({ params }: ProductPageProps) {
  const resolvedParams = use(params);
  const product = getProductBySlug(resolvedParams.slug);
  
  const [selectedItem, setSelectedItem] = useState<ProductItem | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);
  const [playerId, setPlayerId] = useState("");
  const [serverId, setServerId] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccessDialog, setShowSuccessDialog] = useState(false);
  const [orderId, setOrderId] = useState("");

  const needsServerId = product?.category === "games-mobile" && 
    ["ml", "gi", "hsr"].includes(product.id);

  const totalPrice = useMemo(() => {
    if (!selectedItem) return 0;
    return selectedItem.price + (selectedPayment?.fee || 0);
  }, [selectedItem, selectedPayment]);

  const isFormValid = useMemo(() => {
    if (!selectedItem || !selectedPayment || !playerId) return false;
    if (needsServerId && !serverId) return false;
    return true;
  }, [selectedItem, selectedPayment, playerId, serverId, needsServerId]);

  if (!product) {
    notFound();
  }

  const handleSubmit = async () => {
    if (!isFormValid) return;

    setIsProcessing(true);

    // Simulate processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Generate order ID
    const newOrderId = `TRX${Date.now()}${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    setOrderId(newOrderId);
    setIsProcessing(false);
    setShowSuccessDialog(true);
  };

  const copyOrderId = () => {
    navigator.clipboard.writeText(orderId);
  };

  const groupedPayments = useMemo(() => {
    const groups: Record<string, PaymentMethod[]> = {};
    paymentMethods.forEach((method) => {
      if (!groups[method.category]) {
        groups[method.category] = [];
      }
      groups[method.category].push(method);
    });
    return groups;
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Button variant="ghost" size="sm" asChild className="mb-6">
            <Link href="/" className="flex items-center gap-2">
              <ChevronLeft className="h-4 w-4" />
              Kembali ke Beranda
            </Link>
          </Button>

          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Product Info & Items */}
            <div className="lg:col-span-2 space-y-6">
              {/* Product Header */}
              <Card className="border-border/50 bg-card">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary/10">
                      <Zap className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h1 className="text-2xl font-bold">{product.name}</h1>
                      <p className="text-muted-foreground">{product.publisher}</p>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mt-6 flex flex-wrap gap-4">
                    <div className="flex items-center gap-2 text-sm">
                      <Zap className="h-4 w-4 text-primary" />
                      <span>Proses Instan</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Shield className="h-4 w-4 text-accent" />
                      <span>100% Aman</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>24/7 Support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Step 1: Select Item */}
              <Card className="border-border/50 bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      1
                    </span>
                    Pilih Nominal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {product.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className={cn(
                          "relative flex flex-col items-start rounded-xl border p-4 text-left transition-all",
                          selectedItem?.id === item.id
                            ? "border-primary bg-primary/10 shadow-lg shadow-primary/10"
                            : "border-border/50 bg-secondary/50 hover:border-primary/50"
                        )}
                      >
                        {selectedItem?.id === item.id && (
                          <CheckCircle2 className="absolute right-2 top-2 h-5 w-5 text-primary" />
                        )}
                        <span className="font-medium">{item.name}</span>
                        <div className="mt-1 flex items-center gap-2">
                          <span className="text-sm font-bold text-primary">
                            {formatPrice(item.price)}
                          </span>
                          {item.originalPrice && (
                            <span className="text-xs text-muted-foreground line-through">
                              {formatPrice(item.originalPrice)}
                            </span>
                          )}
                        </div>
                        {item.originalPrice && (
                          <Badge variant="secondary" className="mt-2 bg-accent/10 text-accent text-xs">
                            Hemat {formatPrice(item.originalPrice - item.price)}
                          </Badge>
                        )}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Step 2: Enter Account Info */}
              <Card className="border-border/50 bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      2
                    </span>
                    Masukkan Data Akun
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="player-id">
                        {product.category === "e-wallet" ? "Nomor HP" : 
                         product.category === "pulsa" ? "Nomor HP" :
                         product.category === "voucher" ? "Nomor Meteran/ID" :
                         "User ID / Player ID"}
                      </Label>
                      <Input
                        id="player-id"
                        placeholder={
                          product.category === "e-wallet" ? "08xxxxxxxxxx" :
                          product.category === "pulsa" ? "08xxxxxxxxxx" :
                          product.category === "voucher" ? "Masukkan nomor" :
                          "Masukkan ID"
                        }
                        value={playerId}
                        onChange={(e) => setPlayerId(e.target.value)}
                        className="bg-secondary border-0"
                      />
                    </div>
                    {needsServerId && (
                      <div className="space-y-2">
                        <Label htmlFor="server-id">Server ID / Zone ID</Label>
                        <Input
                          id="server-id"
                          placeholder="Masukkan Server ID"
                          value={serverId}
                          onChange={(e) => setServerId(e.target.value)}
                          className="bg-secondary border-0"
                        />
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">No. WhatsApp (Opsional)</Label>
                    <Input
                      id="whatsapp"
                      placeholder="08xxxxxxxxxx"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="bg-secondary border-0"
                    />
                    <p className="text-xs text-muted-foreground">
                      Untuk menerima notifikasi status transaksi
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Step 3: Select Payment */}
              <Card className="border-border/50 bg-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                      3
                    </span>
                    Pilih Pembayaran
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {Object.entries(groupedPayments).map(([category, methods]) => (
                    <div key={category}>
                      <h4 className="mb-3 text-sm font-medium text-muted-foreground">
                        {category}
                      </h4>
                      <RadioGroup
                        value={selectedPayment?.id || ""}
                        onValueChange={(value) => {
                          const method = paymentMethods.find((m) => m.id === value);
                          if (method) setSelectedPayment(method);
                        }}
                        className="grid gap-2"
                      >
                        {methods.map((method) => (
                          <Label
                            key={method.id}
                            htmlFor={method.id}
                            className={cn(
                              "flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all",
                              selectedPayment?.id === method.id
                                ? "border-primary bg-primary/10"
                                : "border-border/50 bg-secondary/50 hover:border-primary/50"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <RadioGroupItem value={method.id} id={method.id} />
                              <span>{method.name}</span>
                            </div>
                            {method.fee > 0 && (
                              <span className="text-sm text-muted-foreground">
                                +{formatPrice(method.fee)}
                              </span>
                            )}
                          </Label>
                        ))}
                      </RadioGroup>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <Card className="border-border/50 bg-card">
                  <CardHeader>
                    <CardTitle>Ringkasan Pesanan</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedItem ? (
                      <>
                        <div className="rounded-xl bg-secondary/50 p-4">
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {selectedItem.name}
                          </p>
                        </div>

                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Harga</span>
                            <span>{formatPrice(selectedItem.price)}</span>
                          </div>
                          {selectedPayment && selectedPayment.fee > 0 && (
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Biaya Admin</span>
                              <span>{formatPrice(selectedPayment.fee)}</span>
                            </div>
                          )}
                          <div className="border-t border-border/50 pt-2">
                            <div className="flex justify-between font-bold">
                              <span>Total</span>
                              <span className="text-primary">
                                {formatPrice(totalPrice)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {playerId && (
                          <div className="rounded-xl bg-secondary/50 p-4 text-sm">
                            <p className="text-muted-foreground">
                              {needsServerId ? "ID & Server" : "ID Tujuan"}
                            </p>
                            <p className="font-medium">
                              {playerId}
                              {needsServerId && serverId && ` (${serverId})`}
                            </p>
                          </div>
                        )}

                        <Button
                          className="w-full"
                          size="lg"
                          disabled={!isFormValid || isProcessing}
                          onClick={handleSubmit}
                        >
                          {isProcessing ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Memproses...
                            </>
                          ) : (
                            "Bayar Sekarang"
                          )}
                        </Button>

                        {!isFormValid && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <AlertCircle className="h-4 w-4" />
                            <span>Lengkapi semua data untuk melanjutkan</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <div className="py-8 text-center text-muted-foreground">
                        <p>Pilih nominal untuk melihat ringkasan</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* Success Dialog */}
      <Dialog open={showSuccessDialog} onOpenChange={setShowSuccessDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-accent">
              <CheckCircle2 className="h-6 w-6" />
              Pesanan Berhasil Dibuat
            </DialogTitle>
            <DialogDescription>
              Pesanan kamu telah berhasil dibuat. Silakan selesaikan pembayaran.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="rounded-xl bg-secondary/50 p-4">
              <p className="text-sm text-muted-foreground">ID Transaksi</p>
              <div className="flex items-center justify-between">
                <p className="font-mono font-bold">{orderId}</p>
                <Button variant="ghost" size="icon" onClick={copyOrderId}>
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="rounded-xl bg-secondary/50 p-4">
              <p className="text-sm text-muted-foreground">Total Pembayaran</p>
              <p className="text-2xl font-bold text-primary">
                {formatPrice(totalPrice)}
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" asChild>
                <Link href={`/cek-transaksi?id=${orderId}`}>Cek Status</Link>
              </Button>
              <Button className="flex-1" asChild>
                <Link href="/">Kembali</Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
