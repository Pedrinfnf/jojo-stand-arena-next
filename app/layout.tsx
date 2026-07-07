import "./globals.css";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "JOJO Stand Arena 3D • Next.js + Three.js + AI",
  description: "O melhor jogo de JoJo do mundo – Star Platinum • The World • Crazy Diamond – 3D HTML5, 60fps, IA Stand Agent, mobile touch – Antigravity Awesome Skills",
  manifest: "/manifest.json",
  openGraph: {
    title: "JOJO Stand Arena 3D",
    description: "Fighter 3D em HTML5 – Za Warudo, Ora Ora, Dora Dora – 100% IA",
    images: ["/cover.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#0a0014",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Black+Ops+One&family=Orbitron:wght@500;700;900&display=swap" rel="stylesheet" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="bg-jojo-morioh text-white overflow-hidden touch-none select-none">
        {children}
      </body>
    </html>
  );
}
