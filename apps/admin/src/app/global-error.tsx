"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

type GlobalErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error("Admin root layout error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px",
          background: "#f7f8fa",
          color: "#20242c",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <main
          style={{
            width: "100%",
            maxWidth: "440px",
            padding: "40px 32px",
            border: "1px solid #e7e9ee",
            borderRadius: "16px",
            background: "#ffffff",
            textAlign: "center",
            boxShadow: "0 2px 8px rgba(25, 35, 50, 0.05)",
          }}
        >
          <div
            style={{
              width: "56px",
              height: "56px",
              margin: "0 auto 20px",
              display: "grid",
              placeItems: "center",
              borderRadius: "16px",
              background: "#fff1eb",
              color: "#e8794a",
            }}
          >
            <AlertTriangle size={28} />
          </div>

          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              color: "#9299a5",
            }}
          >
            TASTY TREAT · ADMIN PORTAL
          </span>

          <h1
            style={{
              margin: "14px 0 0",
              fontSize: "24px",
              fontWeight: 800,
              letterSpacing: "-0.5px",
            }}
          >
            Application unavailable
          </h1>

          <p
            style={{
              margin: "14px 0 0",
              fontSize: "13px",
              lineHeight: 1.8,
              color: "#697180",
            }}
          >
            Something unexpected happened while starting the application. Please
            try reloading it.
          </p>

          <button
            type="button"
            onClick={reset}
            style={{
              width: "100%",
              height: "44px",
              marginTop: "28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              border: 0,
              borderRadius: "8px",
              background: "#e8794a",
              color: "#ffffff",
              fontSize: "12px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            <RefreshCw size={15} />
            Reload Application
          </button>

          <p
            style={{
              margin: "24px 0 0",
              fontSize: "10px",
              color: "#9299a5",
            }}
          >
            © 2026 Tasty Treat · Restaurant management
          </p>
        </main>
      </body>
    </html>
  );
}
