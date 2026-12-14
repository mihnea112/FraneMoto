import type { Metadata } from "next";
import { PT_Sans, PT_Sans_Narrow } from "next/font/google";
import CategoryNav from "@/components/CategoryNav";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { StoreProvider } from "@/components/Store";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const body = PT_Sans({ subsets: ["latin", "latin-ext"], weight: ["400", "700"], variable: "--font-body" });
const head = PT_Sans_Narrow({ subsets: ["latin", "latin-ext"], weight: ["700"], variable: "--font-head" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "FraneMoto — piese de frână și ambreiaj", template: "%s | FraneMoto" },
  description: "Plăcuțe, discuri, furtunuri și ambreiaje pentru motociclete, scootere, ATV și SXS.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${body.variable} ${head.variable}`}>
      <body>
        <StoreProvider>
          <Header />
          <CategoryNav />
          <main className="wrap min-h-[60vh] py-6 lg:py-8">{children}</main>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
