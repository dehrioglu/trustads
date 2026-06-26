import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { productName } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: `${productName} | Reklam güven platformu`,
  description:
    "Instagram reklam sayfaları ve influencer iş birlikleri için kanıtlı deneyim, kitle kalitesi ve teslimat riski göstergeleri.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
