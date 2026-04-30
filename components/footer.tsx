import Link from "next/link";
import { Zap } from "lucide-react";
import { siteConfig, footerLinks, socialMediaConfig, contactConfig } from "@/config/site";
import { footerPaymentLogos } from "@/config/payments";
import { products } from "@/config/products";

// Ambil 5 game populer dari kategori games-mobile
const popularGames = products
  .filter((p) => p.category === "games-mobile")
  .slice(0, 5)
  .map((p) => ({ name: p.name, href: `/produk/${p.slug}` }));

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="mb-4 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                {siteConfig.name.replace("Store", "")}
                <span className="text-primary">Store</span>
              </span>
            </Link>
            <p className="mb-4 text-sm text-muted-foreground">
              {siteConfig.description}
            </p>
            {/* Contact Info */}
            <div className="space-y-1 text-sm text-muted-foreground">
              <p>Email: {contactConfig.email}</p>
              <p>WhatsApp: +{contactConfig.whatsapp}</p>
              <p>Jam Operasional: {contactConfig.operationalHours}</p>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-4 font-semibold">Layanan</h3>
            <ul className="space-y-2">
              {footerLinks.layanan.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Games */}
          <div>
            <h3 className="mb-4 font-semibold">Game Populer</h3>
            <ul className="space-y-2">
              {popularGames.map((game) => (
                <li key={game.name}>
                  <Link
                    href={game.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {game.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Payment Methods */}
          <div>
            <h3 className="mb-4 font-semibold">Metode Pembayaran</h3>
            <div className="flex flex-wrap gap-2">
              {footerPaymentLogos.map((method) => (
                <span
                  key={method.name}
                  className="rounded-md bg-secondary px-2 py-1 text-xs text-muted-foreground"
                >
                  {method.name}
                </span>
              ))}
            </div>
            
            {/* Social Media */}
            {(socialMediaConfig.instagram || socialMediaConfig.facebook || socialMediaConfig.tiktok) && (
              <div className="mt-6">
                <h4 className="mb-3 text-sm font-semibold">Ikuti Kami</h4>
                <div className="flex gap-3">
                  {socialMediaConfig.instagram && (
                    <a
                      href={socialMediaConfig.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      Instagram
                    </a>
                  )}
                  {socialMediaConfig.facebook && (
                    <a
                      href={socialMediaConfig.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      Facebook
                    </a>
                  )}
                  {socialMediaConfig.tiktok && (
                    <a
                      href={socialMediaConfig.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      TikTok
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 border-t border-border/40 pt-6">
          <p className="text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
