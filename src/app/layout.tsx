import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Barlow_Condensed, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "DJS Helios | Official Solar EV Team",
  description:
    "Official solar EV committee of Dwarkadas J. Sanghvi College of Engineering, Mumbai.",
  icons: {
    icon: "/placeholders/logo.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${barlowCondensed.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-[#070B14] text-[#9AA9C0] selection:bg-[#FFC933] selection:text-[#070B14]">
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <main className="flex-1 w-full flex flex-col">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
