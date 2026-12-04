import { Box, Flex, Text, SimpleGrid } from "@chakra-ui/react";
import Image from "next/image";
import SmartDescription from "./smart-description";
import ScamDatingAd from "../pub/date";
import ScamPokerAd from "../pub/poker";

const HISTORY = [
  {
    year: "2006",
    title: "Gardasil, le premier vaccin contre un cancer",
    text:
      "Le vaccin Gardasil est autorisé contre les souches de papillomavirus humain responsables de la majorité des cancers du col de l'utérus : une première mondiale, un vaccin capable de prévenir un cancer.",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Gardasil_vaccine_and_box_new.jpg",
    alt: "Flacon et boîte du vaccin Gardasil",
  },
  {
    year: "2012",
    title: "CRISPR-Cas9, l'édition du vivant à portée de pipette",
    text:
      "Jennifer Doudna et Emmanuelle Charpentier montrent que le système CRISPR-Cas9, emprunté aux bactéries, permet de couper et réécrire l'ADN avec une précision inédite — une découverte récompensée par le prix Nobel de chimie 2020.",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Streptococcus_pyogenes_Cas9-DNA-RNA_complex_PDB_4OO8.png",
    alt: "Structure moléculaire du complexe Cas9-ADN-ARN",
  },
  {
    year: "2013",
    title: "Les prothèses imprimées en 3D sortent de l'atelier",
    text:
      "Des collectifs bénévoles comme e-NABLE popularisent des mains prothétiques imprimées en 3D, open-source et peu coûteuses, offertes à des enfants dans le monde entier : l'impression 3D devient un outil de santé solidaire.",
    img: "https://upload.wikimedia.org/wikipedia/commons/2/25/3-D_Printed_Prosthetic_Hand_%285229%29_%2818306292659%29.jpg",
    alt: "Main prothétique imprimée en 3D",
  },
  {
    year: "2020",
    title: "Un vaccin à ARN messager en moins d'un an",
    text:
      "Face à la pandémie de Covid-19, Pfizer-BioNTech et Moderna mettent au point et font autoriser leurs vaccins à ARN messager en moins de douze mois — une prouesse scientifique et industrielle sans précédent.",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/69/Covid19_vaccine_biontech_pfizer_3.jpg",
    alt: "Flacon de vaccin Pfizer-BioNTech contre la Covid-19",
  },
  {
    year: "2021",
    title: "AlphaFold résout une énigme vieille de 50 ans",
    text:
      "Le programme d'intelligence artificielle AlphaFold, développé par DeepMind, prédit la structure tridimensionnelle de presque toutes les protéines connues, un outil désormais incontournable pour la recherche médicale.",
    img: "https://upload.wikimedia.org/wikipedia/commons/e/ee/T1044-alphafold3-layey-by-layer.gif",
    alt: "Prédiction de structure de protéine par AlphaFold",
  },
  {
    year: "2023",
    title: "Première thérapie génique CRISPR autorisée",
    text:
      "Casgevy devient le premier traitement fondé sur CRISPR-Cas9 autorisé pour soigner la drépanocytose, une maladie génétique du sang : la preuve que l'édition du génome soigne désormais de vrais patients.",
    img: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Sickle_cell_01.jpg",
    alt: "Globules rouges déformés par la drépanocytose",
  },
];

const FUTURE = [
  {
    year: "2028",
    inv: "Inv. 2028-07",
    title: "Le tissu auto-cicatrisant",
    text:
      "Une fibre textile capable de refermer d'elle-même les micro-abrasions cutanées après une chute en vélo gravel. Encore à l'étude, dit la légende du musée, dans un atelier proche de Lille.",
  },
  {
    year: "2033",
    inv: "Inv. 2033-22",
    title: "Le diagnostic par la sueur",
    text:
      "Un capteur textile discret qui analyserait en continu électrolytes et marqueurs inflammatoires pendant l'effort, pour alerter avant la blessure plutôt qu'après.",
  },
  {
    year: "2038",
    inv: "Inv. 2038-14",
    title: "La prothèse neuro-adaptative",
    text:
      "Une prothèse qui se calibrerait sur le système nerveux périphérique de son porteur pour restaurer une véritable sensation de contact avec le sol ou le guidon.",
  },
  {
    year: "2042",
    inv: "Inv. 2042-03",
    title: "L'atelier de bio-impression sur ordonnance",
    text:
      "Des imprimantes hospitalières capables de produire, à la demande, cartilages et petits vaisseaux sanguins personnalisés — la réparation du corps pensée comme une pièce détachée.",
  },
  {
    year: "2046",
    inv: "Inv. 2046-01",
    title: "La chaussette thérapeutique autonome",
    text:
      "Elle ajusterait seule sa compression et sa température selon le pouls du marcheur. Une note manuscrite dans les archives du musée prétend qu'un prototype aurait discrètement circulé chez Decathlon dès les années 2020 — mais la mémoire du musée s'efface déjà, et rien ne le confirme plus.",
  },
];

const Sante = () => {
  return (
    <Box className="museum-page">
      <Box className="museum-shell museum-hero">
        <Text className="museum-title">Santé</Text>
        <Box className="museum-divider" />
        <Text className="museum-intro">
          Bienvenue dans l&apos;aile Santé du musée Frontera. Quarante années d&apos;inventions, de 2006 à 2046 :
          une première salle rassemble celles qui ont déjà eu lieu, la suivante celles que la mémoire du musée
          s&apos;efforce encore de retenir avant qu&apos;elles ne s&apos;effacent — et une dernière vitrine, bien
          réelle cette fois, montre comment une simple fiche produit peut, elle aussi, se réinventer.
        </Text>
      </Box>

      <ScamDatingAd />

      {/* Section 1 — Histoire réelle */}
      <Box className="museum-shell museum-section">
        <Text className="museum-section-label">Salle permanente — 2006 → 2025</Text>
        <Text className="museum-section-title museum-section-title--history">
          Les inventions qui ont déjà changé la santé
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

      <ScamPokerAd />

      {/* Section 2 — Avancées imaginaires */}
      <Box className="museum-shell museum-section">
        <Text className="museum-section-label">Cabinet des curiosités futures — 2026 → 2046</Text>
        <Text className="museum-section-title">
          Les avancées que l&apos;avenir nous réserve (peut-être)
        </Text>
        <Text className="museum-section-subtitle">
          Ici, le musée Frontera s&apos;autorise une pointe de fiction : des pièces qui n&apos;existent pas encore,
          datées jusqu&apos;en 2046 — année où, dit-on, nos souvenirs du futur commencent déjà à s&apos;effacer.
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
          {FUTURE.map((item) => (
            <Flex key={item.year} className="museum-future-card">
              <Flex className="museum-future-icon">🔮</Flex>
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

      <ScamDatingAd />

      {/* Section 3 — Démonstrateur Decathlon */}
      <SmartDescription />

      <ScamPokerAd />
    </Box>
  );
};

export default Sante;
