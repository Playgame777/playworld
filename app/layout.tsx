import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const title = Sora({ subsets: ["latin"], variable: "--font-title" });

export const metadata: Metadata = {
  title: "PlayWorld",
  description: "Plataforma global de jogos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${body.variable} ${title.variable}`}>
      <body>{children}</body>
    </html>
  );
}
