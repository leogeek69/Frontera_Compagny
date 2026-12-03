import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Provider } from "./components/provider";

export const metadata: Metadata = {
  title: "Mon site",
  description: "Description du site",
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