import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { PixelScripts } from "@/components/pixel-scripts";
import { brand } from "@/lib/config";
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

export const metadata: Metadata = {
  title: `${brand} · Ultrasonic Aligner & Retainer Cleaner | Dubai`,
  description:
    "Iasoonic ultrasonic pod for clear aligners, retainers, and night guards. Free UAE delivery. Cash on delivery in Dubai and across the Emirates.",
  metadataBase: new URL("https://www.iasoonic.com"),
  openGraph: {
    title: `${brand} · Ultrasonic Cleaner Pod`,
    description: "Deep-clean aligners and retainers. COD across the UAE.",
    url: "https://www.iasoonic.com",
    siteName: brand,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${sans.variable} font-sans antialiased`}>
        <PixelScripts />
        {children}
      </body>
    </html>
  );
}
