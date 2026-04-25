import type { Metadata } from "next";
import localFont from "next/font/local";

import { Sidebar } from "@/components/layout/Sidebar";
import { BRAND } from "@/lib/brand";
import { cn } from "@/lib/utils";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: BRAND.productName,
  description: `${BRAND.fullName}. ${BRAND.tagline}`,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: BRAND.productName,
    description: `${BRAND.fullName}. ${BRAND.tagline}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("dark font-sans", geistSans.variable)}>
      <body className="min-h-screen overflow-hidden bg-[#0A0A0B] text-foreground antialiased">
        <Sidebar />
        <main className="ml-[260px] h-screen overflow-y-auto bg-[#0A0A0B]">
          <div className="mx-auto w-full max-w-7xl px-8 py-8">{children}</div>
        </main>
      </body>
    </html>
  );
}
