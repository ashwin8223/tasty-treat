"use client";

import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

import { QueryProvider } from "./QueryProvider";
import { ThemeProvider } from "./ThemeContext";

type ProvidersProps = {
  children: ReactNode;
};

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider>
      <QueryProvider>{children}</QueryProvider>

      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerStyle={{
          zIndex: 9999,
        }}
        toastOptions={{
          duration: 4000,
          style: {
            background: "var(--surface)",
            color: "var(--text-primary)",
            border: "1px solid var(--border)",
            boxShadow: "var(--shadow)",
            borderRadius: "12px",
            fontSize: "13px",
            padding: "12px 16px",
          },
          success: {
            iconTheme: {
              primary: "var(--green)",
              secondary: "var(--surface)",
            },
          },
        }}
      />
    </ThemeProvider>
  );
}
