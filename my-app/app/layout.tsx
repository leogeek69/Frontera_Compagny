import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Oi, Roboto_Condensed } from "next/font/google";
import { Provider } from "./components/provider";
import Navbar from "./components/header/navbar";
import "./globals.css";

const oi = Oi({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-oi",
});

const robotoCondensed = Roboto_Condensed({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-roboto-condensed",
});

export const metadata: Metadata = {
  title: "Nuit de l'info - Frontera",
  description: "Sujet 2026 musée",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${oi.variable} ${robotoCondensed.variable}`}>
        <Provider>
          <Navbar />
          {children}
        </Provider>
      </body>
    </html>
  );
}