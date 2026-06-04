import { Inter, JetBrains_Mono, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import FloatingDock from "@/components/ui/floating-dock";
import SmoothScroll from "@/components/ui/smooth-scroll";
import { CloudBackground } from "@/components/ui/cloud-background";
import { Preloader } from "@/components/ui/preloader";


const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-commitmono",
  display: "swap",
});

const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-domaine",
  display: "swap",
});



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${serif.variable}`}>
      <body className="text-[#f0f0f0] antialiased bg-[#000000]">
        <Preloader />
        <div className="fixed inset-0 z-0">
          <CloudBackground />
        </div>
        <div className="relative z-10">
          <SmoothScroll>
            {children}
            <FloatingDock />
          </SmoothScroll>
        </div>
      </body>
    </html>
  );
}
