import { Box, Flex, Text, Image, SimpleGrid } from "@chakra-ui/react";
import NextLink from "next/link";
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
    <Box bg="#f6f1e7" color="#241f1a">
      <style>{`
        @keyframes homepage-hero-zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.18); }
        }
        @keyframes homepage-fade-up {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Box position="relative" left="50%" transform="translateX(-50%)" w="100vw" h={{ base: "320px", md: "560px" }} overflow="hidden">
        <Image
          src="/musee.png"
          alt="Façade du musée Frontera"
          w="100%"
          h="100%"
          objectFit="cover"
          style={{ animation: "homepage-hero-zoom 18s ease-in-out infinite alternate" }}
        />
        <Box
          position="absolute"
          inset="0"
          bgGradient="to-t"
          gradientFrom="rgba(10,8,6,0.88)"
          gradientVia="rgba(10,8,6,0.25)"
          gradientTo="rgba(10,8,6,0.1)"
        />
        <Flex
          position="absolute"
          inset="0"
          direction="column"
          align="center"
          justify="center"
          gap="3"
          px="6"
          textAlign="center"
          color="#f3e8c9"
          style={{ animation: "homepage-fade-up 1.1s ease-out" }}
        >
          <Text fontSize={{ base: "xs", md: "sm" }} letterSpacing="0.35em" textTransform="uppercase" color="#d8b65c">
            Musée National
          </Text>
          <Text fontFamily="var(--font-oi), cursive" fontSize={{ base: "4xl", md: "7xl" }} fontWeight="bold" letterSpacing="0.05em">
            Frontera
          </Text>
          <Box w={{ base: "100px", md: "160px" }} h="2px" bg="#d8b65c" />
          <Text fontSize={{ base: "sm", md: "lg" }} fontStyle="italic" maxW="2xl" color="#e9ddbd">
            Galerie permanente des grands enjeux de notre siècle
          </Text>
        </Flex>
      </Box>

      <Flex justify="center" px="6" mt={{ base: "-10", md: "-16" }} position="relative" zIndex="1">
        <Box
          bg="#fffdf7"
          borderWidth="1px"
          borderColor="#d8b65c"
          boxShadow="0 18px 40px rgba(0,0,0,0.18)"
          maxW="720px"
          px={{ base: "6", md: "10" }}
          py={{ base: "6", md: "9" }}
          textAlign="center"
        >
          <Text fontSize={{ base: "xs", md: "sm" }} letterSpacing="0.3em" textTransform="uppercase" color="#8a6d1f" mb="3">
            À propos de ce lieu
          </Text>
          <Text fontSize={{ base: "md", md: "lg" }} lineHeight="1.8">
            Bienvenue au musée Frontera, une galerie imaginaire qui expose, le temps d&apos;une nuit, les grandes
            œuvres et curiosités liées à la santé, à l&apos;espace, au numérique et à l&apos;environnement. Chaque
            aile rassemble des pièces choisies pour raconter, avec sérieux et un peu d&apos;humour, les défis de
            notre époque.
          </Text>
        </Box>
      </Flex>

      {/* Les ailes du musée */}
      <Box maxW="1100px" mx="auto" px="6" py={{ base: "14", md: "20" }}>
        <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "2xl", md: "3xl" }} letterSpacing="0.08em" mb="2">
          Les ailes du musée
        </Text>
        <Box w="80px" h="2px" bg="#d8b65c" mx="auto" mb="10" />

        <SimpleGrid columns={{ base: 1, sm: 2, md: 4 }} gap="6">
          {WINGS.map((wing) => (
            <Box
              key={wing.name}
              asChild
              bg="#fffdf7"
              borderWidth="1px"
              borderColor="#e4d4a4"
              px="5"
              py="7"
              textAlign="center"
              transition="transform 0.2s ease, box-shadow 0.2s ease"
              _hover={{ transform: "translateY(-4px)", boxShadow: "0 12px 28px rgba(0,0,0,0.14)", borderColor: "#d8b65c" }}
            >
              <NextLink href={wing.href}>
                <Text fontFamily="var(--font-oi), cursive" fontSize="lg" mb="2" letterSpacing="0.04em">
                  {wing.name}
                </Text>
                <Text fontSize="sm" color="#5b4f3f" lineHeight="1.6">
                  {wing.description}
                </Text>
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
