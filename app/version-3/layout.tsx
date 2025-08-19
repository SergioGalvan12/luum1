import type React from "react";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lüm Wellness Studio - Pilates & Bienestar",
  description:
    "Descubre tu equilibrio en Lüm Wellness Studio. Clases de pilates profesionales en un ambiente sereno y elegante.",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
