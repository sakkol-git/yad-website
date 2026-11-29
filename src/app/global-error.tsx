"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  // The root layout and its stylesheet may be unavailable in this boundary.
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#f9f9f8",
          color: "#111413",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <main
          style={{
            minHeight: "100vh",
            boxSizing: "border-box",
            display: "grid",
            placeItems: "center",
            padding: "32px 16px",
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: 480,
              boxSizing: "border-box",
              padding: 32,
              border: "1px solid #d9e0dc",
              borderRadius: 6,
              background: "#ffffff",
            }}
          >
            <h1 style={{ margin: "0 0 24px", fontSize: 32, lineHeight: 1.2, color: "#0f4c3a" }}>
              Something Went Wrong
            </h1>
            <p style={{ lineHeight: 1.6, margin: "0 0 32px" }}>
              We encountered an unexpected problem. Please try refreshing the page.
            </p>
            <button
              onClick={() => reset()}
              style={{
                width: "100%",
                minHeight: 48,
                padding: "12px 16px",
                border: 0,
                borderRadius: 6,
                background: "#0f4c3a",
                color: "#ffffff",
                fontSize: 16,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Refresh Page
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
