import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WerkbonApp - Digitale Werkbonnen voor Vakmensen",
  description: "Maak werkbonnen op je telefoon. Klant tekent digitaal. Direct PDF.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
