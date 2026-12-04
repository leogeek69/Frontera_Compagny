import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Oi, Roboto_Condensed } from "next/font/google";
import { Flex, Box } from "@chakra-ui/react";
import { Provider } from "./components/provider";
import Logo from "./components/logo/logo";
import MenuLinks from "./components/header/header";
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
          <Box as="header" pt="4" px="4">
            <Flex
              as="nav"
              align="center"
              justify="space-between"
              gap="6"
              mx="auto"
              w="fit-content"
              maxW="full"
              px="6"
              py="2"
              rounded="full"
              bg="bg.panel/80"
              backdropFilter="blur(12px)"
              borderWidth="1px"
              borderColor="border.muted"
              shadow="xl"
            >
              <Logo />

              {/* Desktop Menu */}
              <Box display={{ base: "none", md: "block" }}>
                <MenuLinks />
              </Box>
            </Flex>
          </Box>
          {children}
        </Provider>
      </body>
    </html>
  );
}