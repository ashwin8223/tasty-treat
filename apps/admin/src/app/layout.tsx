import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { AppLayout } from "@/components/layout/AppLayout";
import { Providers } from "@/components/providers/providers";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Tasty Treat Admin",
    template: "%s | Tasty Treat Admin",
  },
  description: "Tasty Treat restaurant management workspace.",
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "any",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
    ],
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

export const viewport: Viewport = {
  themeColor: "#f7f8fa",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <AppLayout>{children}</AppLayout>
        </Providers>
      </body>
    </html>
  );
}
