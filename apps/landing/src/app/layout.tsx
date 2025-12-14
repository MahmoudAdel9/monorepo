import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { NextAdapterProvider } from "@/providers/NextAdapter";
import "./globals.css";

// Next.js font optimization
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Landing Page",
  description: "Built with shared components",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <NextAdapterProvider fontClassName={inter.className}>
          {children}
        </NextAdapterProvider>
      </body>
    </html>
  );
}
