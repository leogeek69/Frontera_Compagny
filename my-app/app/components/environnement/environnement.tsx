import { Box, Flex, Text, Image, SimpleGrid } from "@chakra-ui/react";
import ScamEcoAd from "../pub/ecolo";

const HISTORY = [
  {
    year: "2006",
    title: "« Une vérité qui dérange » fait entrer le climat dans la culture populaire",
    text:
      "Le documentaire d'Al Gore popularise les enjeux du réchauffement climatique auprès du grand public. Il vaudra à son auteur, avec le GIEC, le prix Nobel de la paix l'année suivante.",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Al_Gore%2C_Vice_President_of_the_United_States%2C_official_portrait_1994.jpg",
    alt: "Portrait d'Al Gore",
  },
  {
    year: "2013",
    title: "Le GIEC établit avec certitude l'origine humaine du réchauffement",
    text:
      "Le cinquième rapport d'évaluation du GIEC affirme, avec un niveau de confiance supérieur à 95 %, que l'activité humaine est la cause principale du réchauffement observé depuis le milieu du XXe siècle.",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/29/Projected_Change_in_Temperatures.svg",
    alt: "Projections de changement de température selon différents scénarios du GIEC",
  },
  {
    year: "2015",
    title: "L'Accord de Paris, premier accord climatique universel",
    text:
      "Lors de la COP21, près de 200 pays s'engagent à limiter le réchauffement climatique bien en dessous de 2°C. Il sera signé dès avril 2016 par un nombre record de nations à l'ONU.",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/af/Secretary_Kerry_Holds_Granddaughter_Dobbs-Higginson_on_Lap_While_Signing_COP21_Climate_Change_Agreement_at_UN_General_Assembly_Hall_in_New_York_%2826556850026%29.jpg",
    alt: "Signature de l'Accord de Paris à l'ONU",
  },
  {
    year: "2016",
    title: "La couche d'ozone antarctique commence à se refermer",
    text:
      "Des mesures satellite confirment les premiers signes de rétablissement du trou dans la couche d'ozone, trente ans après le protocole de Montréal : la preuve qu'un accord international peut inverser un désastre environnemental.",
    img: "https://upload.wikimedia.org/wikipedia/commons/7/7d/TOMS_Global_Ozone_65N-65S.png",
    alt: "Mesures satellite de l'ozone global",
  },
  {
    year: "2019",
    title: "Les grèves mondiales pour le climat",
    text:
      "Des millions d'élèves et d'étudiants quittent les cours à travers le monde pour réclamer une action climatique, portés par le mouvement Fridays for Future et la figure de Greta Thunberg.",
    img: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Students_marching%2C_School_strikes_for_climate_-_Fridays_For_Future_in_Milan%2C_Italy_-_24_May%2C_2019-05-24.jpg",
    alt: "Grève étudiante pour le climat à Milan",
  },
  {
    year: "2022",
    title: "Création du fonds « pertes et dommages »",
    text:
      "Lors de la COP27, la communauté internationale s'accorde pour la première fois à créer un fonds destiné à financer les dégâts climatiques déjà subis par les pays les plus vulnérables.",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/28/The_2022_United_Nations_Climate_Change_Conference_kick-off_in_Sharm_El_Sheikh.jpg",
    alt: "Ouverture de la COP27 à Charm el-Cheikh",
  },
];

const FUTURE = [
  {
    year: "2028",
    inv: "Inv. 2028-09",
    title: "La forêt plantée par drones",
    text:
      "Des essaims de drones disperseraient des capsules de graines pré-germées sur des terrains trop accidentés pour une replantation humaine, reboisant en quelques saisons ce qui prenait jadis des décennies.",
  },
  {
    year: "2033",
    inv: "Inv. 2033-17",
    title: "Le béton qui respire",
    text:
      "Un ciment capable d'absorber le CO2 de l'air en durcissant équiperait la majorité des nouveaux bâtiments urbains, transformant discrètement chaque façade en petit puits de carbone.",
  },
  {
    year: "2038",
    inv: "Inv. 2038-05",
    title: "Les bactéries mangeuses de plastique",
    text:
      "Une enzyme capable de digérer les plastiques océaniques en quelques semaines serait déployée à grande échelle dans les zones d'accumulation des déchets marins.",
  },
  {
    year: "2042",
    inv: "Inv. 2042-21",
    title: "L'usine à nuages",
    text:
      "Une installation expérimentale testerait l'éclaircissement artificiel des nuages marins pour renvoyer une partie du rayonnement solaire — technologie aussi prometteuse que controversée.",
  },
  {
    year: "2046",
    inv: "Inv. 2046-01",
    title: "Le compost universel",
    text:
      "Chaque foyer disposerait d'un composteur capable de transformer n'importe quel déchet organique en terreau en quelques heures. Une note du musée affirme qu'un certain Romain en aurait bricolé un prototype dans son jardin dès les années 2020 — mais la mémoire du musée s'efface déjà, et rien ne le confirme plus.",
  },
];

const Environnement = () => {
  return (
    <Box bg="#f6f1e7" color="#241f1a">
      <Box maxW="1100px" mx="auto" px="6" pt={{ base: "14", md: "20" }} pb="6">
        <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "2xl", md: "3xl" }} letterSpacing="0.08em" mb="2">
          Environnement
        </Text>
        <Box w="80px" h="2px" bg="#d8b65c" mx="auto" mb="10" />
        <Text fontSize={{ base: "sm", md: "lg" }} lineHeight="1.6" maxW="820px" mx="auto" textAlign="center">
          Bienvenue dans l&apos;aile Environnement du musée Frontera. Quarante années de prise de conscience, de
          2006 à 2046 : une première salle rassemble les tournants qui ont déjà eu lieu, la suivante ceux que la
          mémoire du musée s&apos;efforce encore de retenir avant qu&apos;ils ne s&apos;effacent.
        </Text>
      </Box>

      <ScamEcoAd />

      {/* Section 1 — Histoire réelle */}
      <Box maxW="1100px" mx="auto" px="6" py={{ base: "10", md: "14" }}>
        <Text fontSize="xs" letterSpacing="0.3em" textTransform="uppercase" color="#8a6d1f" textAlign="center" mb="2">
          Salle permanente — 2006 → 2025
        </Text>
        <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="0.06em" mb="10">
          Les tournants qui ont déjà changé la planète
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap="8">
          {HISTORY.map((item) => (
            <Flex
              key={item.year}
              direction="column"
              bg="#fffdf7"
              borderWidth="1px"
              borderColor="#e4d4a4"
              overflow="hidden"
            >
              <Box h="200px" overflow="hidden" bg="#ece3cc">
                <Image src={item.img} alt={item.alt} w="100%" h="100%" objectFit="cover" loading="lazy" />
              </Box>
              <Box p="5">
                <Text fontSize="xs" letterSpacing="0.1em" textTransform="uppercase" color="#8a6d1f" mb="1">
                  {item.year}
                </Text>
                <Text fontFamily="var(--font-oi), cursive" fontSize="md" mb="2">
                  {item.title}
                </Text>
                <Text fontSize="sm" lineHeight="1.6" color="#3a332a">
                  {item.text}
                </Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Box>

      {/* Section 2 — Avancées imaginaires */}
      <Box maxW="1100px" mx="auto" px="6" py={{ base: "10", md: "14" }}>
        <Text fontSize="xs" letterSpacing="0.3em" textTransform="uppercase" color="#8a6d1f" textAlign="center" mb="2">
          Cabinet des curiosités futures — 2026 → 2046
        </Text>
        <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="0.06em" mb="3">
          Les réparations que l&apos;avenir nous réserve (peut-être)
        </Text>
        <Text fontSize="sm" color="#5b4f3f" textAlign="center" maxW="760px" mx="auto" mb="10">
          Ici, le musée Frontera s&apos;autorise une pointe de fiction : des pièces qui n&apos;existent pas encore,
          datées jusqu&apos;en 2046 — année où, dit-on, nos souvenirs du futur commencent déjà à s&apos;effacer.
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
          {FUTURE.map((item) => (
            <Flex key={item.year} direction="column" bg="#fffdf7" borderWidth="1px" borderColor="#e4d4a4">
              <Flex
                h="120px"
                align="center"
                justify="center"
                bg="repeating-linear-gradient(45deg, #ece3cc, #ece3cc 10px, #f6f1e7 10px, #f6f1e7 20px)"
                fontSize="3xl"
                borderBottomWidth="1px"
                borderColor="#e4d4a4"
              >
                🌱
              </Flex>
              <Box p="5">
                <Flex justify="space-between" mb="1">
                  <Text fontSize="xs" letterSpacing="0.08em" textTransform="uppercase" color="#8a6d1f">
                    {item.year}
                  </Text>
                  <Text fontSize="10px" color="#b0a378">
                    {item.inv}
                  </Text>
                </Flex>
                <Text fontFamily="var(--font-oi), cursive" fontSize="md" mb="2">
                  {item.title}
                </Text>
                <Text fontSize="sm" lineHeight="1.6" color="#3a332a">
                  {item.text}
                </Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Box>

      <ScamEcoAd />
    </Box>
  );
};

export default Environnement;
