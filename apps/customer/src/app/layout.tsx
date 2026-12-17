import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Chatbot } from "@/features/chatbot/Chatbot";
import { CartBottomBar, CartProvider } from "@/features/cart";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: "Tasty Treat — Good food. Great moments.",
    template: "%s | Tasty Treat",
  },
  description:
    "Discover delicious food, order online or reserve your table at Tasty Treat.",
  icons: {
    icon: "/favicon.ico",
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={inter.variable}>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <Chatbot />
          <CartBottomBar />
          <Toaster
            position="top-center"
            gutter={12}
            toastOptions={{
              duration: 3500,
              className: "tasty-toast",
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
