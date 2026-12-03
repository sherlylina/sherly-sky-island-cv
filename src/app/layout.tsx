import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { cv } from "@/data/cv";

export const metadata: Metadata = {
  title: `${cv.name} | Interactive CV`,
  description: `${cv.title}. Explore my CV as a pixel-art town.`,
};

export const viewport: Viewport = {
  themeColor: "#0b1020",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
