import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "../context/CartContext";
import { UIProvider } from "../context/UIContext";
import CartSidebar from "../components/CartSidebar";
import "./app.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Foodzy - Food Delivery Ecommerce",
  description: "Your one-stop shop for food delivery",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} overflow-x-hidden antialiased`}>
        <CartProvider>
          <UIProvider>
            {children}
            <CartSidebar />
          </UIProvider>
        </CartProvider>
      </body>
    </html>
  );
}
