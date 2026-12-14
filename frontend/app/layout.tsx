import type { Metadata, Viewport } from "next";
import { CartDrawer } from "@/components/cart-drawer";
import { CheckoutModal } from "@/components/checkout-modal";
import { PixelScripts } from "@/components/pixel-scripts";
import { Providers } from "@/components/providers";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#0d8f7f",
};

export const metadata: Metadata = {
  title: "Podsmile · Ultrasonic Aligner & Retainer Cleaner | Dubai",
  description:
    "Podsmile ultrasonic pod for clear aligners, retainers, and night guards. Free UAE delivery. Cash on delivery.",
  metadataBase: new URL("https://www.mypodsmile.com"),
  icons: {
    icon: [{ url: "/icon.webp", type: "image/webp" }],
    apple: [{ url: "/icon.webp" }],
  },
  openGraph: {
    title: "Podsmile · Ultrasonic Cleaner Pod",
    description: "Deep-clean aligners and retainers. COD across the UAE.",
    url: "https://www.mypodsmile.com",
    siteName: "Podsmile",
    type: "website",
    images: [{ url: "/images/pod-white.webp" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Noto+Sans+Arabic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased">
        <Providers>
          <PixelScripts />
          {children}
          <CartDrawer />
          <CheckoutModal />
        </Providers>
      </body>
    </html>
  );
}
