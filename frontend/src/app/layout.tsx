import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import ClientProviders from "./providers";
import Navbar from "@/components/Navbar";

const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Circlechain | Web3 Crypto Platform",
  description: "Save, Buy and Sell Your blockchain asset",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={montserrat.className} suppressHydrationWarning>
        <ClientProviders>
          <div className="main-bg-container">
            {/* Background Glows */}
            <div className="glow glow-1" />
            <div className="glow glow-2" />
            <div className="glow glow-3" />
            <Navbar />
            {children}
          </div>
        </ClientProviders>
      </body>
    </html>
  );
}
