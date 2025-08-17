import type { Metadata } from "next";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Good Price - Выкуп авто в Спб и ЛО",
  description: "Выкуп авто в Спб и ЛО до 95% от рыночной цены!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} antialiased`}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
