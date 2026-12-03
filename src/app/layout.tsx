import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import StickyNav from "./components/StickyNav";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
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
    icon: "/helios-icon.png",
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
      className={`${chakraPetch.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative bg-[#06090F] text-slate-50">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <MotionConfig reducedMotion="user">
          <ScrollToTopOnRoute />
          <ScrollProgress />
          <StickyNav />
          <main
            id="main-content"
            tabIndex={-1}
            className="flex-1 w-full flex flex-col focus:outline-none"
          >
            {children}
          </main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
