import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlayWorld",
  description: "Plataforma global de jogos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
