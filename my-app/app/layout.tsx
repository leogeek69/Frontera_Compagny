import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Provider } from "./components/provider";

export const metadata: Metadata = {
  title: "Nuit de l'info - Fontera",
  description: "Sujet 2026 musée",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}