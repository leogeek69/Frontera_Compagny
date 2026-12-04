import { Box, Flex, Text } from "@chakra-ui/react";
import CinemaPoster from "./cinema-poster";
import ScamVirusAd from "../pub/virus";

const Numerique = () => {
  return (
    <Box className="museum-page">
      <Box className="museum-shell museum-hero">
        <Text className="museum-title">Numérique</Text>
        <Box className="museum-divider" />
        <Text className="museum-intro">
          Bienvenue dans l&apos;aile Numérique du musée Frontera, consacrée aux technologies qui façonnent notre
          époque — et à la culture qu&apos;elles ont fait naître en chemin, des forums obscurs aux phénomènes
          viraux.
        </Text>
      </Box>

      <ScamVirusAd />

      {/* Section Cinéma */}
      <Box className="museum-shell museum-section">
        <Text className="museum-section-label">Salle obscure</Text>
        <Text className="museum-section-title museum-section-title--history">
          Cinéma : quand le jeu vidéo numérique devient légende
        </Text>

        <Flex direction={{ base: "column", md: "row" }} gap={{ base: "8", md: "12" }} align="center">
          <Box flex="1" order={{ base: 2, md: 1 }}>
            <Text className="museum-body-text">
              En 2014, le développeur indépendant Scott Cawthon sort seul <em>Five Nights at Freddy&apos;s</em>, un
              petit jeu d&apos;horreur où il s&apos;agit de survivre, enfermé dans un bureau, aux assauts
              d&apos;animatroniques la nuit. Relayé par des vidéos de joueurs terrifiés, il devient en quelques
              semaines l&apos;un des plus gros phénomènes culturels nés directement d&apos;Internet, donnant
              naissance à une franchise entière, des films et des générations d&apos;imitateurs.
            </Text>
            <Text className="museum-body-text museum-body-text--muted">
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
