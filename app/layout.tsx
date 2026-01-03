import { Zap, Layout, Settings, Menu } from "lucide-react";
import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Remix Studio",
  description: "Repurpose your content instantly.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div style={{ display: "flex", minHeight: "100vh" }}>
          {/* Sidebar */}
          <aside
            style={{
              width: "260px",
              backgroundColor: "var(--surface)",
              borderRight: "1px solid var(--border)",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              gap: "2rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  background: "var(--accent-gradient)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Zap size={18} color="white" fill="white" />
              </div>
              <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>Remix Studio</span>
            </div>

            <nav style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <Link
                href="/"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.75rem 1rem",
                  backgroundColor: "var(--surface-hover)",
                  color: "var(--text-main)",
                  borderRadius: "var(--radius)",
                  textDecoration: "none",
                  fontSize: "0.95rem",
                }}
              >
                <Layout size={18} />
                Remix Engine
              </Link>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.75rem 1rem",
                  color: "var(--text-muted)",
                  textDecoration: "none",
                  fontSize: "0.95rem",
                  cursor: "not-allowed",
                  opacity: 0.6,
                }}
              >
                <Settings size={18} />
                Settings
              </div>
            </nav>

            <div style={{ marginTop: "auto" }}>
              <div
                style={{
                  padding: "1rem",
                  background: "rgba(139, 92, 246, 0.1)",
                  border: "1px solid rgba(139, 92, 246, 0.2)",
                  borderRadius: "var(--radius)",
                }}
              >
                <p style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 600, marginBottom: "0.5rem" }}>
                  Free Dev Mode
                </p>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", lineHeight: 1.4 }}>
                  All features unlocked for testing.
                </p>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
            {/* Header */}
            <header
              style={{
                height: "64px",
                borderBottom: "1px solid var(--border)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 2rem",
                backgroundColor: "var(--background)",
              }}
            >
              <h1 style={{ fontSize: "1rem", fontWeight: 500, color: "var(--text-muted)" }}>Dashboard</h1>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: "var(--surface)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontSize: "0.8rem", fontWeight: 600 }}>AK</span>
                </div>
              </div>
            </header>

            <div style={{ padding: "2rem", flex: 1, overflowY: "auto" }}>
              {children}
            </div>
          </main>
        </div>
      </body>
    </html>
  );
}
