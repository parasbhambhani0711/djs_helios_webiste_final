import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Barlow_Condensed } from "next/font/google";
import { MotionConfig } from "framer-motion";
import StickyNav from "./components/StickyNav";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";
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

export const metadata: Metadata = {
  title: "DJS Helios | Solar Electric Vehicle Team, DJSCE Mumbai",
  description:
    "The official student-run solar electric vehicle team of DJ Sanghvi College of Engineering. ESVC and IASC champions, 2018. Building India's next solar car.",
  icons: {
    icon: "/helios-logo.jpg",
  },
  openGraph: {
    title: "DJS Helios | Solar Electric Vehicle Team, DJSCE Mumbai",
    description:
      "The official student-run solar electric vehicle team of DJ Sanghvi College of Engineering. ESVC and IASC champions, 2018.",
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-[#070B14] text-[#9AA9C0] selection:bg-[#F5B82E] selection:text-[#070B14]">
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
