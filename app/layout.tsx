import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "X402 Fair Mint DApp",
  description: "A secure and fair token distribution platform leveraging X402 (Proof of Work) and Abstract Global Wallet",
  keywords: ["blockchain", "Abstract", "AGW", "X402", "fair mint", "token distribution"],
  authors: [{ name: "X402 Team" }],
  openGraph: {
    title: "X402 Fair Mint DApp",
    description: "Fair token distribution with Proof of Work",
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
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
