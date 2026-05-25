import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Snigdha's Date List 🌸",
  description: "A kawaii date planner, made with ♥ for Snigdha",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;500;700;800&family=Press+Start+2P&family=Kosugi+Maru&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
