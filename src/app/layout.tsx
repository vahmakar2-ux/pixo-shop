import type { Metadata, Viewport } from "next";
import { Onest } from "next/font/google";
import { CartProvider } from "@/lib/cart";
import { shop } from "@/lib/config";
import "./globals.css";

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: { default: `${shop.name} — ${shop.tagline}`, template: `%s — ${shop.name}` },
  description: shop.tagline,
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#3078F5",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={`${onest.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
