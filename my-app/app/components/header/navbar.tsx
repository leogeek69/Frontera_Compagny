"use client";

import { useEffect, useState } from "react";
import { Box, Flex, IconButton } from "@chakra-ui/react";
import { HiBars3, HiXMark } from "react-icons/hi2";
import Logo from "../logo/logo";
import MenuLinks from "./header";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Ferme le menu mobile si l'écran repasse en desktop pendant qu'il est ouvert.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 48em)");
    const close = () => setIsOpen(false);
    mql.addEventListener("change", close);
    return () => mql.removeEventListener("change", close);
  }, []);

  return (
    <Box as="header" pt="4" px="4" position="relative" zIndex="1000">
      <Flex
        as="nav"
        align="center"
        justify="space-between"
        gap={{ base: "4", md: "6" }}
        mx="auto"
        w="fit-content"
        maxW="full"
        px={{ base: "4", md: "6" }}
        py="2"
        rounded="full"
        bg="bg.panel/80"
        backdropFilter="blur(12px)"
        borderWidth="1px"
        borderColor="border.muted"
        shadow="xl"
      >
        <Logo />

        {/* Menu desktop */}
        <Box display={{ base: "none", md: "block" }}>
          <MenuLinks />
        </Box>

        {/* Bouton burger mobile */}
        <IconButton
          aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
          display={{ base: "flex", md: "none" }}
          variant="ghost"
          size="sm"
          rounded="full"
        >
          {isOpen ? <HiXMark /> : <HiBars3 />}
        </IconButton>
      </Flex>

      {/* Rideau cliquable pour fermer le menu mobile */}
      {isOpen && (
        <Box
          position="fixed"
          inset="0"
          zIndex="999"
          display={{ base: "block", md: "none" }}
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Panneau du menu mobile */}
      {isOpen && (
        <Box
          display={{ base: "block", md: "none" }}
          position="absolute"
          top="100%"
          left="4"
          right="4"
          mt="2"
          p="5"
          rounded="2xl"
          bg="bg.panel"
          backdropFilter="blur(12px)"
          borderWidth="1px"
          borderColor="border.muted"
          shadow="xl"
          zIndex="1001"
        >
          <MenuLinks isMobile onNavigate={() => setIsOpen(false)} />
        </Box>
      )}
    </Box>
  );
};

export default Navbar;
