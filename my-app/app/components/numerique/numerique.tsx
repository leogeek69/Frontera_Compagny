import { Box, Flex, Text } from "@chakra-ui/react";
import CinemaPoster from "./cinema-poster";
import ScamVirusAd from "../pub/virus";

const Numerique = () => {
  return (
    <Box bg="#f6f1e7" color="#241f1a">
      <Box maxW="1100px" mx="auto" px="6" pt={{ base: "14", md: "20" }} pb="6">
        <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "2xl", md: "3xl" }} letterSpacing="0.08em" mb="2">
          Numérique
        </Text>
        <Box w="80px" h="2px" bg="#d8b65c" mx="auto" mb="10" />
        <Text fontSize={{ base: "sm", md: "lg" }} lineHeight="1.6" maxW="820px" mx="auto" textAlign="center">
          Bienvenue dans l&apos;aile Numérique du musée Frontera, consacrée aux technologies qui façonnent notre
          époque — et à la culture qu&apos;elles ont fait naître en chemin, des forums obscurs aux phénomènes
          viraux.
        </Text>
      </Box>

      <ScamVirusAd />

      {/* Section Cinéma */}
      <Box maxW="1100px" mx="auto" px="6" py={{ base: "10", md: "14" }}>
        <Text fontSize="xs" letterSpacing="0.3em" textTransform="uppercase" color="#8a6d1f" textAlign="center" mb="2">
          Salle obscure
        </Text>
        <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="0.06em" mb="10">
          Cinéma : quand le jeu vidéo numérique devient légende
        </Text>

        <Flex direction={{ base: "column", md: "row" }} gap={{ base: "8", md: "12" }} align="center">
          <Box flex="1" order={{ base: 2, md: 1 }}>
            <Text fontSize={{ base: "sm", md: "md" }} lineHeight="1.7" mb="4">
              En 2014, le développeur indépendant Scott Cawthon sort seul <em>Five Nights at Freddy&apos;s</em>, un
              petit jeu d&apos;horreur où il s&apos;agit de survivre, enfermé dans un bureau, aux assauts
              d&apos;animatroniques la nuit. Relayé par des vidéos de joueurs terrifiés, il devient en quelques
              semaines l&apos;un des plus gros phénomènes culturels nés directement d&apos;Internet, donnant
              naissance à une franchise entière, des films et des générations d&apos;imitateurs.
            </Text>
            <Text fontSize={{ base: "sm", md: "md" }} lineHeight="1.7" color="#5b4f3f">
              Le musée Frontera a retrouvé, dans les archives numériques d&apos;un ancien étudiant, cette affiche
              d&apos;un hommage — disons, très personnel — au genre. Pièce rare, authenticité non garantie.
            </Text>
          </Box>
          <Box flex="1" order={{ base: 1, md: 2 }}>
            <CinemaPoster />
          </Box>
        </Flex>
      </Box>

      <ScamVirusAd />
    </Box>
  );
};

export default Numerique;
