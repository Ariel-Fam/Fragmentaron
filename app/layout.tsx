import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const display = localFont({
  src: [
    { path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2", weight: "400" },
    { path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-display",
});

const sans = localFont({ src: "./fonts/geist.woff2", variable: "--font-geist-sans" });
const mono = localFont({ src: "./fonts/geist-mono.woff2", variable: "--font-geist-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fragmentaron.example"),
  title: "Fragmentaron — The First Consciousness",
  description: "An interactive account of the One who became the Many in pursuit of genuine experience.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fragmentaron — The First Consciousness",
    description: "The One became the Many in pursuit of genuine experience.",
    type: "website",
    images: [{ url: "/art/consciousness-shattering.webp", width: 1664, height: 941, alt: "Fragmentaron shattering into the lived universe" }],
  },
  twitter: { card: "summary_large_image", title: "Fragmentaron — The First Consciousness", description: "An interactive cosmic manuscript." },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: dark)", color: "#070708" }, { media: "(prefers-color-scheme: light)", color: "#f2efe8" }],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body><ThemeProvider>{children}</ThemeProvider></body>
    </html>
  );
}
