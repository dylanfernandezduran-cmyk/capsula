import type { Metadata } from "next";
import { Barlow_Condensed, Bodoni_Moda, Inter } from "next/font/google";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { GenderGate } from "@/components/GenderGate";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_NAME} · prendas auténticas de las marcas del lookbook`,
    template: `%s · ${SITE_NAME}`,
  },
  description: `${SITE_TAGLINE} Tienda independiente de reventa, no afiliada a las marcas. El checkout es una prueba: no se realiza ningún cobro.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${inter.variable} ${bodoni.variable} ${condensed.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ivory text-chocolate">
        <Providers>
          <GenderGate />
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
