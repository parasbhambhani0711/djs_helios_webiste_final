import type { Metadata, Viewport } from "next";
import { Archivo, Inter, IBM_Plex_Mono } from "next/font/google";
import { MotionConfig } from "framer-motion";
import StickyNav from "./components/StickyNav";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "DJS Helios — Official Solar Electric Vehicle Team, DJSCE Mumbai",
  description:
    "DJS Helios is the official student-run Solar Electric Vehicle team of Dwarkadas J. Sanghvi College of Engineering, Mumbai. Champions at ESVC and IASC 2018.",
  icons: {
    icon: "/helios-logo.jpg",
  },
  openGraph: {
    title: "DJS Helios — Official Solar Electric Vehicle Team",
    description:
      "Student-built solar electric vehicles from Dwarkadas J. Sanghvi College of Engineering, Mumbai.",
    images: ["/gallery/hero-track.png"],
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
      className={`${archivo.variable} ${inter.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-[#f5f1e8] text-[#191933] selection:bg-[#E08A1E] selection:text-white">
        <MotionConfig reducedMotion="user">
          <ScrollToTopOnRoute />
          <ScrollProgress />
          <StickyNav />
          <main className="flex-1 w-full flex flex-col">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
