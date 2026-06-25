import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { Leaf, Phone, Mail, Camera, Send } from "lucide-react";
import { BridgeProvider } from "@/components/bridge-provider";
import { Toaster } from "@/components/ui/sonner";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const appName = "BIOUBORKA.UZ";
const appDescription =
  "Экологичная уборка квартир и домов в Ташкенте. Безопасные средства, гипоаллергенно, забота о вашем здоровье.";
const appUrl = "https://biouborka.uz";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: `${appName} — Профессиональная биоуборка в Ташкенте`,
    template: `%s | ${appName}`,
  },
  description: appDescription,
  keywords: [
    "биоуборка",
    "экологичная уборка",
    "уборка квартир Ташкент",
    "клининг Ташкент",
    "химчистка мебели Ташкент",
    "уборка после ремонта",
    "безопасная уборка",
    "гипоаллергенная уборка",
    "BIOUBORKA",
    "biouborka.uz",
  ],
  openGraph: {
    type: "website",
    locale: "ru_UZ",
    siteName: appName,
    title: `${appName} — Профессиональная биоуборка в Ташкенте`,
    description: appDescription,
    url: appUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${appName} — Профессиональная биоуборка в Ташкенте`,
    description: appDescription,
  },
  alternates: {
    canonical: appUrl,
  },
};

const navLinks = [
  { href: "/", label: "Главная" },
  { href: "#services", label: "Услуги" },
  { href: "#portfolio", label: "Портфолио" },
  { href: "#about", label: "О нас" },
  { href: "#contacts", label: "Контакты" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={cn("font-sans", geist.variable)}>
      <body className="antialiased min-h-screen bg-background flex flex-col">
        <BridgeProvider />
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-14 flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold tracking-tight"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Leaf className="h-4 w-4" />
              </div>
              {appName}
            </Link>
            <nav className="hidden sm:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t">
          <div className="container mx-auto px-4 py-8 grid gap-6 sm:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Leaf className="h-4 w-4 text-primary" />
                {appName}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Профессиональная биоуборка в Ташкенте.
                <br />
                Чистота без вреда для здоровья.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Контакты</h3>
              <div className="space-y-1.5">
                <a
                  href="tel:+998901234567"
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  +998 90 123-45-67
                </a>
                <a
                  href="mailto:info@biouborka.uz"
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="h-3.5 w-3.5" />
                  info@biouborka.uz
                </a>
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Мы в соцсетях</h3>
              <div className="flex gap-3">
                <a
                  href="https://instagram.com/biouborka.uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Camera className="h-3.5 w-3.5" />
                  Instagram
                </a>
                <a
                  href="https://t.me/biouborka_uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                  Telegram
                </a>
              </div>
            </div>
          </div>
          <div className="border-t">
            <div className="container mx-auto px-4 py-4 text-center text-xs text-muted-foreground">
              © {new Date().getFullYear()} {appName}. Все права защищены.
            </div>
          </div>
        </footer>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
