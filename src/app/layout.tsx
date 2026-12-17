import type { Metadata, Viewport } from "next";
import { Chakra_Petch, Outfit } from "next/font/google";
import { MotionConfig } from "framer-motion";
import StickyNav from "./components/StickyNav";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTopOnRoute from "./components/ScrollToTopOnRoute";
import ThemeSwitcher from "./components/ThemeSwitcher";
import "./globals.css";

const chakraPetch = Chakra_Petch({
  variable: "--font-chakra-petch",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const THEME_INIT_SCRIPT = `(function(){try{var v=["helios-gold","solar-yellow","solar-orange","ev-green","track-red","light-yellow-orange","yellow-green","orange-green","full-spectrum"];var p=new URLSearchParams(window.location.search).get("theme");var s=localStorage.getItem("helios-theme-preview");var t=(p&&v.indexOf(p)>-1)?p:((s&&v.indexOf(s)>-1)?s:"helios-gold");document.documentElement.setAttribute("data-theme",t);}catch(e){}})();`;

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
    images: ["/gallery/seasons/2025-26/hero-track.png"],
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
      data-theme="helios-gold"
      suppressHydrationWarning
      className={`${chakraPetch.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col relative bg-black text-white">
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
          <ThemeSwitcher />
        </MotionConfig>
      </body>
    </html>
  );
}