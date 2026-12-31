import { GeistSans } from "geist/font/sans";
import { Anybody } from "next/font/google";
import "./tokens.css";
import "./globals.css";

const anybody = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody", display: "swap" });

export const metadata = {
  title: "Masora Technologies | Solutions numériques pour les entreprises",
  description: "Masora Technologies : développement web et mobile, solutions ERP et accompagnement numérique.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      { url: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
    ],
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
};

export const viewport = { themeColor: "#eef2fb" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${GeistSans.variable} ${anybody.variable}`}>
      <body>{children}</body>
    </html>
  );
}
