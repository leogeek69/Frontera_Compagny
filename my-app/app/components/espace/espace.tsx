import { Box, Flex, Text, SimpleGrid } from "@chakra-ui/react";
import Image from "next/image";
import ScamCryptoAd from "../pub/crypto";

const HISTORY = [
  {
    year: "2008",
    title: "Falcon 1, premier lancement orbital privé réussi",
    text:
      "Après trois échecs, la petite fusée Falcon 1 de SpaceX atteint l'orbite : la première fusée développée par une entreprise privée (et non un État) à y parvenir. Le début d'une nouvelle ère pour le spatial commercial.",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Falcon_1_Flight_4_liftoff.jpg",
    alt: "Décollage de la fusée Falcon 1",
  },
  {
    year: "2012",
    title: "Curiosity se pose sur Mars",
    text:
      "Le rover de la NASA atterrit sur Mars au terme d'une descente spectaculaire surnommée les « sept minutes de terreur ». Il explore depuis le cratère Gale à la recherche de traces d'un passé habitable.",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Curiosity_Self-Portrait_at_%27Big_Sky%27_Drilling_Site.jpg",
    alt: "Autoportrait du rover Curiosity sur Mars",
  },
  {
    year: "2014",
    title: "Philae se pose sur une comète",
    text:
      "Au terme d'un voyage de dix ans, la sonde européenne Rosetta largue l'atterrisseur Philae sur la comète 67P/Tchourioumov-Guérassimenko : une première mondiale pour un engin posé en douceur sur un noyau cométaire.",
    img: "https://upload.wikimedia.org/wikipedia/commons/9/95/Philae_lander_%28transparent_bg%29.png",
    alt: "L'atterrisseur Philae",
  },
  {
    year: "2019",
    title: "Première image d'un trou noir",
    text:
      "Le consortium international Event Horizon Telescope dévoile la toute première image directe d'un trou noir supermassif, au centre de la galaxie M87 — un anneau de lumière entourant l'ombre de l'horizon des événements.",
    img: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Black_hole_-_Messier_87.jpg",
    alt: "Première image directe d'un trou noir, galaxie M87",
  },
  {
    year: "2021",
    title: "Lancement du télescope spatial James Webb",
    text:
      "Successeur de Hubble, le télescope James Webb est déployé à 1,5 million de kilomètres de la Terre. Son miroir déployable de 6,5 mètres observe l'univers dans l'infrarouge, jusqu'aux toutes premières galaxies.",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/2a/JWST_spacecraft_model_3.png",
    alt: "Maquette du télescope spatial James Webb",
  },
  {
    year: "2023",
    title: "Chandrayaan-3 se pose près du pôle sud lunaire",
    text:
      "L'agence spatiale indienne (ISRO) réussit l'alunissage de Chandrayaan-3 près du pôle sud de la Lune, faisant de l'Inde le premier pays à poser un engin dans cette région riche en glace d'eau.",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Chandrayaan-3_%E2%80%93_Image_of_Vikram_lander_on_lunar_surface_taken_by_Pragyan_rover_navcam_at_1104_IST%2C_30_August_2023_from_15_meters_away_%28with_text%29.webp",
    alt: "Image du module Vikram sur la surface lunaire, prise par le rover Pragyan",
  },
];

const FUTURE = [
  {
    year: "2028",
    inv: "Inv. 2028-11",
    title: "La base lunaire permanente",
    text:
      "Un premier module habité resterait occupé en continu près du pôle sud lunaire, ravitaillé par des vols automatisés réguliers. Les plans d'origine, dit-on, prévoyaient un distributeur de boissons chaudes.",
  },
  {
    year: "2033",
    inv: "Inv. 2033-04",
    title: "L'ascenseur spatial expérimental",
    text:
      "Un câble de quelques kilomètres, tendu depuis une plateforme océanique, testerait pour la première fois la montée de fret vers une orbite basse sans fusée — un vieux rêve d'ingénieur enfin mis à l'essai.",
  },
  {
    year: "2038",
    inv: "Inv. 2038-19",
    title: "La mine d'astéroïde low-cost",
    text:
      "Une petite sonde robotisée ramènerait les premiers grammes de métaux extraits d'un astéroïde proche de la Terre, pour un coût enfin inférieur à celui de l'extraction terrestre équivalente.",
  },
  {
    year: "2042",
    inv: "Inv. 2042-02",
    title: "Le tourisme martien",
    text:
      "Les premiers civils effectueraient un survol habité de Mars, sans y atterrir — un aller-retour de plusieurs mois vendu, paraît-il, avec petit-déjeuner inclus.",
  },
  {
    year: "2046",
    inv: "Inv. 2046-01",
    title: "Le signal",
    text:
      "Un motif radio d'origine non naturelle serait capté en direction d'une étoile proche. Une archive corrompue du musée prétend qu'une antenne artisanale montée par un certain Romain, dans son jardin, l'aurait détecté en premier — mais la mémoire du musée s'efface déjà, et rien ne le confirme plus.",
  },
];

const Espace = () => {
  return (
    <Box className="museum-page">
      <Box className="museum-shell museum-hero">
        <Text className="museum-title">Espace</Text>
        <Box className="museum-divider" />
        <Text className="museum-intro">
          Bienvenue dans l&apos;aile Espace du musée Frontera. Quarante années de conquête, de 2006 à 2046 : une
          première salle rassemble les exploits qui ont déjà eu lieu, la suivante ceux que la mémoire du musée
          s&apos;efforce encore de retenir avant qu&apos;ils ne s&apos;effacent.
        </Text>
      </Box>

      <ScamCryptoAd />

      {/* Section 1 — Histoire réelle */}
      <Box className="museum-shell museum-section">
        <Text className="museum-section-label">Salle permanente — 2006 → 2025</Text>
        <Text className="museum-section-title museum-section-title--history">
          Les exploits qui ont déjà conquis l&apos;espace
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap="8">
          {HISTORY.map((item) => (
            <Flex key={item.year} className="museum-card">
              <Box className="museum-card-image">
                <Image src={item.img} alt={item.alt} fill sizes="(max-width: 48em) 100vw, 50vw" />
              </Box>
              <Box className="museum-card-body">
                <Text className="museum-card-year">{item.year}</Text>
                <Text className="museum-card-title">{item.title}</Text>
                <Text className="museum-card-text">{item.text}</Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Box>

      {/* Section 2 — Avancées imaginaires */}
      <Box className="museum-shell museum-section">
        <Text className="museum-section-label">Cabinet des curiosités futures — 2026 → 2046</Text>
        <Text className="museum-section-title">
          Les frontières que l&apos;avenir nous réserve (peut-être)
        </Text>
        <Text className="museum-section-subtitle">
          Ici, le musée Frontera s&apos;autorise une pointe de fiction : des pièces qui n&apos;existent pas encore,
          datées jusqu&apos;en 2046 — année où, dit-on, nos souvenirs du futur commencent déjà à s&apos;effacer.
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
          {FUTURE.map((item) => (
            <Flex key={item.year} className="museum-future-card">
              <Flex className="museum-future-icon">🛰️</Flex>
              <Box className="museum-card-body">
                <Flex className="museum-future-header">
                  <Text className="museum-card-year">{item.year}</Text>
                  <Text className="museum-future-inv">{item.inv}</Text>
                </Flex>
                <Text className="museum-card-title">{item.title}</Text>
                <Text className="museum-card-text">{item.text}</Text>
              </Box>
            </Flex>
          ))}
        </SimpleGrid>
      </Box>

      <ScamCryptoAd />
    </Box>
  );
};

export default Espace;
