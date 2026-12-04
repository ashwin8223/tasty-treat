import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "../components/providers/providers";

export const metadata: Metadata = {
  title: {
    default: "Tasty Treat Admin",
    template: "%s | Tasty Treat Admin",
  },
  description: "Tasty Treat restaurant management workspace.",
};

export const viewport: Viewport = {
  themeColor: "#f7f8fa",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
