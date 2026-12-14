import type { Metadata } from "next";
import "./globals.css";
import { inter } from "./fonts";

export const metadata: Metadata = {
  title: "CareNSafe | Stay Fresh. Stay Confident.",
  description:
    "Discover CareNSafe cotton comfort products with trusted quality and free shipping on orders above ₹390.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
