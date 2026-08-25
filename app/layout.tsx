
import type { Metadata } from "next";
import { Suspense } from "react";
import { Inter, Geist } from "next/font/google";
import "./globals.css";
import Providers from "@/providers/Providers";
import RuntimeEnv from "@/components/common/RuntimeEnv";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SHELLY COLLECTIONS",
  description: "Welcome to SHELLY COLLECTIONS, your premier online destination for premium, artisan-crafted footwear. Discover a curated selection of handmade shoes designed to carry you in comfort and style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("antialiased", inter.variable, "font-sans", geist.variable)} suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <Suspense fallback={null}>
          <RuntimeEnv />
        </Suspense>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}