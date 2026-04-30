"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  FileSearch,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  Package,
  ChevronLeft,
  RefreshCw,
} from "lucide-react";

type TransactionStatus = "pending" | "processing" | "success" | "failed";

interface Transaction {
  id: string;
  productName: string;
  itemName: string;
  playerId: string;
  serverId?: string;
  price: number;
  fee: number;
  total: number;
  paymentMethod: string;
  status: TransactionStatus;
  createdAt: string;
  updatedAt: string;
}

const statusConfig: Record<
  TransactionStatus,
  { label: string; color: string; icon: React.ElementType }
> = {
  pending: {
    label: "Menunggu Pembayaran",
    color: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    icon: Clock,
  },
  processing: {
    label: "Sedang Diproses",
    color: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    icon: Loader2,
  },
  success: {
    label: "Berhasil",
    color: "bg-green-500/10 text-green-400 border-green-500/30",
    icon: CheckCircle2,
  },
  failed: {
    label: "Gagal",
    color: "bg-red-500/10 text-red-400 border-red-500/30",
    icon: XCircle,
  },
};

function formatPrice(price: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// Mock function to simulate fetching transaction
function getMockTransaction(id: string): Transaction | null {
  // Simulate found transaction for demo
  if (id && id.startsWith("TRX")) {
    const statuses: TransactionStatus[] = ["pending", "processing", "success", "failed"];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    
    return {
      id: id,
      productName: "Mobile Legends",
      itemName: "344 Diamonds",
      playerId: "123456789",
      serverId: "12345",
      price: 76000,
      fee: 1000,
      total: 77000,
      paymentMethod: "DANA",
      status: randomStatus,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }
  return null;
}

function TransactionChecker() {
  const searchParams = useSearchParams();
  const initialId = searchParams.get("id") || "";

  const [transactionId, setTransactionId] = useState(initialId);
  const [isSearching, setIsSearching] = useState(false);
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  // Auto-search if ID is in URL
  useEffect(() => {
    if (initialId) {
      handleSearch();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialId]);

  const handleSearch = async () => {
    if (!transactionId.trim()) return;

    setIsSearching(true);
    setNotFound(false);
    setHasSearched(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const result = getMockTransaction(transactionId.trim());
    
    if (result) {
      setTransaction(result);
      setNotFound(false);
    } else {
      setTransaction(null);
      setNotFound(true);
    }

    setIsSearching(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button variant="ghost" size="sm" asChild className="mb-6">
        <Link href="/" className="flex items-center gap-2">
          <ChevronLeft className="h-4 w-4" />
          Kembali ke Beranda
        </Link>
      </Button>

      <div className="mx-auto max-w-2xl">
        {/* Search Card */}
        <Card className="border-border/50 bg-card mb-8">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
              <FileSearch className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-2xl">Cek Status Transaksi</CardTitle>
            <CardDescription>
              Masukkan ID Transaksi untuk mengecek status pesanan kamu
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="transaction-id">ID Transaksi</Label>
              <div className="flex gap-2">
                <Input
                  id="transaction-id"
                  placeholder="Contoh: TRX1234567890ABCDE"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="bg-secondary border-0 flex-1"
                />
                <Button onClick={handleSearch} disabled={isSearching || !transactionId.trim()}>
                  {isSearching ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Search className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Loading State */}
        {isSearching && (
          <Card className="border-border/50 bg-card">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
              <p className="text-muted-foreground">Mencari transaksi...</p>
            </CardContent>
          </Card>
        )}

        {/* Not Found State */}
        {!isSearching && notFound && hasSearched && (
          <Card className="border-border/50 bg-card">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10 mb-4">
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Transaksi Tidak Ditemukan</h3>
              <p className="text-muted-foreground text-center max-w-sm">
                Pastikan ID Transaksi yang kamu masukkan benar. ID Transaksi diberikan
                setelah kamu melakukan pemesanan.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Transaction Details */}
        {!isSearching && transaction && (
          <Card className="border-border/50 bg-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Detail Transaksi</CardTitle>
                <Button variant="ghost" size="sm" onClick={handleSearch}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Status Badge */}
              <div className="flex items-center justify-center">
                {(() => {
                  const config = statusConfig[transaction.status];
                  const Icon = config.icon;
                  return (
                    <Badge
                      variant="outline"
                      className={`${config.color} px-4 py-2 text-base`}
                    >
                      <Icon
                        className={`mr-2 h-5 w-5 ${
                          transaction.status === "processing" ? "animate-spin" : ""
                        }`}
                      />
                      {config.label}
                    </Badge>
                  );
                })()}
              </div>

              {/* Transaction Info */}
              <div className="rounded-xl bg-secondary/50 p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">ID Transaksi</span>
                  <span className="font-mono font-medium">{transaction.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tanggal</span>
                  <span>{formatDate(transaction.createdAt)}</span>
                </div>
              </div>

              {/* Product Info */}
              <div className="rounded-xl bg-secondary/50 p-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{transaction.productName}</p>
                    <p className="text-sm text-muted-foreground">
                      {transaction.itemName}
                    </p>
                  </div>
                </div>
              </div>

              {/* Account Info */}
              <div className="rounded-xl bg-secondary/50 p-4 space-y-2">
                <p className="text-sm text-muted-foreground">ID Tujuan</p>
                <p className="font-medium">
                  {transaction.playerId}
                  {transaction.serverId && ` (${transaction.serverId})`}
                </p>
              </div>

              {/* Payment Details */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Harga Produk</span>
                  <span>{formatPrice(transaction.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Biaya Admin</span>
                  <span>{formatPrice(transaction.fee)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Metode Pembayaran</span>
                  <span>{transaction.paymentMethod}</span>
                </div>
                <div className="border-t border-border/50 pt-2">
                  <div className="flex justify-between font-bold">
                    <span>Total Pembayaran</span>
                    <span className="text-primary">{formatPrice(transaction.total)}</span>
                  </div>
                </div>
              </div>

              {/* Status-specific message */}
              {transaction.status === "pending" && (
                <div className="rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4">
                  <p className="text-sm text-yellow-400">
                    Silakan selesaikan pembayaran sebelum batas waktu habis.
                    Transaksi akan otomatis dibatalkan jika tidak dibayar dalam 24 jam.
                  </p>
                </div>
              )}

              {transaction.status === "processing" && (
                <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-4">
                  <p className="text-sm text-blue-400">
                    Pembayaran diterima. Diamond/Item sedang dalam proses pengiriman
                    ke akun kamu. Mohon tunggu 1-5 menit.
                  </p>
                </div>
              )}

              {transaction.status === "success" && (
                <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4">
                  <p className="text-sm text-green-400">
                    Transaksi berhasil! Diamond/Item telah dikirim ke akun kamu.
                    Terima kasih telah berbelanja di TopUpStore.
                  </p>
                </div>
              )}

              {transaction.status === "failed" && (
                <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4">
                  <p className="text-sm text-red-400">
                    Transaksi gagal. Jika kamu sudah melakukan pembayaran, silakan
                    hubungi customer service kami untuk bantuan.
                  </p>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link href="/">Beli Lagi</Link>
                </Button>
                {transaction.status === "failed" && (
                  <Button className="flex-1">Hubungi CS</Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Initial State - No Search Yet */}
        {!isSearching && !transaction && !notFound && !hasSearched && (
          <Card className="border-border/50 bg-card border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Search className="h-12 w-12 text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground text-center">
                Masukkan ID Transaksi untuk melihat status pesanan
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

export default function CekTransaksiPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense fallback={
          <div className="container mx-auto px-4 py-8">
            <div className="mx-auto max-w-2xl">
              <Card className="border-border/50 bg-card">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
                  <p className="text-muted-foreground">Memuat...</p>
                </CardContent>
              </Card>
            </div>
          </div>
        }>
          <TransactionChecker />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
