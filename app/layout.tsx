import type { Metadata } from "next";
import { Orbitron, Space_Grotesk, Sora, Inter } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import CursorTrail from "@/components/CursorTrail";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["300", "400", "500", "600", "700"],
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["300", "400", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "ae-karina.world | Karina Fan Site",
  description:
    "The ultimate fan archive for Karina of aespa — photos, videos, works, and more.",
  keywords: ["Karina", "aespa", "karina fan site", "ae-karina", "카리나"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${orbitron.variable} ${spaceGrotesk.variable} ${sora.variable} ${inter.variable} font-inter bg-space-dark text-white antialiased`}
      >
        <NavBar />
        <CursorTrail />
        <main>{children}</main>
        <footer className="border-t border-neon-violet/10 py-10 mt-24">
          <div className="max-w-7xl mx-auto px-4 text-center space-y-2">
            <p className="font-orbitron text-xs text-white/30 tracking-widest">
              AE-KARINA.WORLD
            </p>
            <p className="text-xs text-white/15 font-inter">
              Fan site dedicated to Karina of aespa. Not affiliated with SM
              Entertainment.
            </p>
            <p className="text-xs text-white/10 font-inter">
              All media belongs to their respective owners.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
