import type { Metadata } from "next";
import { DM_Sans, Fraunces, Noto_Sans_Arabic } from "next/font/google";
import { CartDrawer } from "@/components/cart-drawer";
import { PixelScripts } from "@/components/pixel-scripts";
import { Providers } from "@/components/providers";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

const arabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Iasoonic · Ultrasonic Aligner & Retainer Cleaner | Dubai",
  description:
    "Iasoonic ultrasonic pod for clear aligners, retainers, and night guards. Free UAE delivery. Cash on delivery.",
  metadataBase: new URL("https://www.mypodsmile.com"),
  icons: {
    icon: [{ url: "/icon.jpg", type: "image/jpeg" }],
    apple: [{ url: "/icon.jpg" }],
  },
  openGraph: {
    title: "Iasoonic · Ultrasonic Cleaner Pod",
    description: "Deep-clean aligners and retainers. COD across the UAE.",
    url: "https://www.mypodsmile.com",
    siteName: "Iasoonic",
    type: "website",
    images: [{ url: "/images/pod-white.jpg" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${display.variable} ${sans.variable} ${arabic.variable} font-sans antialiased [html[dir=rtl]_&]:font-[family-name:var(--font-arabic)]`}
      >
        <Providers>
          <PixelScripts />
          {children}
          <CartDrawer />
        </Providers>
      </body>
    </html>
  );
}
