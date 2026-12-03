import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { MotionConfig } from "framer-motion";
import StickyNav from "./components/StickyNav";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://djs-helios.vercel.app"
  ),
  title: "DJS Helios — Solar Electric Vehicle Committee, DJSCE Mumbai",
  description:
    "DJS Helios is the official student-run Solar Electric Vehicle team of Dwarkadas J. Sanghvi College of Engineering, Mumbai. Designing, building, and racing clean solar cars since 2015.",
  icons: {
    icon: "/helios-logo.jpg",
  },
  openGraph: {
    title: "DJS Helios — Solar Electric Vehicle Committee",
    description:
      "Student-built solar electric vehicles engineered at Dwarkadas J. Sanghvi College of Engineering, Mumbai.",
    images: ["/gallery/hero-track.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-[#F7F6F2] text-[#0B121E]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <ScrollToTopOnRoute />
          <ScrollProgress />
          <StickyNav />
          <main id="main-content" tabIndex={-1} className="flex-1 w-full flex flex-col focus:outline-none">
            {children}
          </main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
