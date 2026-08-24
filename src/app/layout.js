import { Manrope, DM_Serif_Display, Anton } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const editorial = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-editorial",
  display: "swap",
});

const heading = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://monolithcricketlive.com"),
  title: "MONOLITH Cricket Live — Live Cricket Scores, Streaming & Matches",
  description:
    "Live cricket scores, HD streaming, ball-by-ball commentary and match centres for Test, ODI, T20 and every major tournament — IPL, World Cup, WTC and more.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} ${editorial.variable} ${heading.variable}`}>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}