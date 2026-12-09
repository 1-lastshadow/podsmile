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
  title: `${brand} · Ultrasonic Cleaner Pod`,
  description:
    "Ultrasonic cleaner pod for retainers, aligners, and night guards. Cash on delivery in Kuwait.",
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
