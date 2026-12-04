import { Box, Flex, Text, SimpleGrid } from "@chakra-ui/react";
import NextLink from "next/link";
import Image from "next/image";
import ScamPokerAd from "../pub/poker";

const WINGS = [
  {
    name: "Santé",
    href: "/sante",
    description: "Les œuvres et initiatives qui réinventent le soin et le bien-être.",
  },
  {
    name: "Espace",
    href: "/espace",
    description: "Une galerie tournée vers les étoiles et les grandes conquêtes.",
  },
  {
    name: "Numérique",
    href: "/numerique",
    description: "L'aile consacrée aux technologies qui façonnent notre époque.",
  },
  {
    name: "Environnement",
    href: "/environnement",
    description: "Un hommage aux œuvres qui pensent la planète de demain.",
  },
];

const homepage = () => {
  return (
    <Box className="museum-page">
      <Box className="homepage-hero">
        <Image
          src="/musee.png"
          alt="Façade du musée Frontera"
          fill
          sizes="100vw"
          priority
          className="homepage-hero-image"
        />
        <Box className="homepage-hero-overlay" />
        <Flex className="homepage-hero-content">
          <Text className="homepage-eyebrow">Musée National</Text>
          <Text className="homepage-hero-title">Frontera</Text>
          <Box className="homepage-hero-divider" />
          <Text className="homepage-hero-tagline">Galerie permanente des grands enjeux de notre siècle</Text>
        </Flex>
      </Box>

      <Flex className="homepage-about-wrap">
        <Box className="homepage-about">
          <Text className="homepage-about-label">À propos de ce lieu</Text>
          <Text className="homepage-about-text">
            Bienvenue au musée Frontera, une galerie imaginaire qui expose, le temps d&apos;une nuit, les grandes
            œuvres et curiosités liées à la santé, à l&apos;espace, au numérique et à l&apos;environnement. Chaque
            aile rassemble des pièces choisies pour raconter, avec sérieux et un peu d&apos;humour, les défis de
            notre époque.
          </Text>
        </Box>
      </Flex>

      {/* Les ailes du musée */}
      <Box className="homepage-wings-section">
        <Text className="museum-title">Les ailes du musée</Text>
        <Box className="museum-divider" />

        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} gap="6">
          {WINGS.map((wing) => (
            <Box key={wing.name} asChild className="homepage-wing-card">
              <NextLink href={wing.href}>
                <Text className="homepage-wing-name">{wing.name}</Text>
                <Text className="homepage-wing-desc">{wing.description}</Text>
              </NextLink>
            </Box>
          ))}
        </SimpleGrid>
      </Box>
      <ScamPokerAd />
    </Box>
  );
};

export default homepage;
