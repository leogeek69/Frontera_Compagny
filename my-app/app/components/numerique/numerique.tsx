import { Box, Flex, Text, SimpleGrid } from "@chakra-ui/react";
import Image from "next/image";

const HISTORY = [
  {
    year: "2006",
    title: "YouTube rejoint Google, la vidéo en ligne devient grand public",
    text:
      "Rachetée par Google un an à peine après sa création, la plateforme généralise le partage de vidéos par tous et pour tous, posant les bases d'une nouvelle culture numérique faite de contenus amateurs devenus mondiaux.",
    img: "https://upload.wikimedia.org/wikipedia/commons/0/09/YouTube_full-color_icon_%282017%29.svg",
    alt: "Logo de YouTube",
  },
  {
    year: "2007",
    title: "L'iPhone invente le smartphone moderne",
    text:
      "En réunissant téléphone, ordinateur de poche et écran tactile dans un seul objet, le premier iPhone d'Apple redéfinit l'usage quotidien du numérique et ouvre la voie à l'informatique mobile généralisée.",
    img: "https://upload.wikimedia.org/wikipedia/commons/6/6d/First_iPhone_Macworld_2007_DSCF1286.agr.jpg",
    alt: "Premier iPhone, 2007",
  },
  {
    year: "2009",
    title: "Bitcoin, naissance des monnaies numériques décentralisées",
    text:
      "Le réseau Bitcoin, imaginé par le pseudonyme Satoshi Nakamoto, entre en fonctionnement : la première monnaie numérique fondée sur une chaîne de blocs publique et sans autorité centrale.",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/46/Bitcoin.svg",
    alt: "Symbole du Bitcoin",
  },
  {
    year: "2014",
    title: "Un jeu vidéo indépendant devient un phénomène mondial",
    text:
      "Développé seul par Scott Cawthon, Five Nights at Freddy's s'impose en quelques semaines comme l'un des plus grands succès viraux nés directement d'Internet, montrant la puissance culturelle du jeu vidéo indépendant à l'ère du numérique.",
    img: "https://upload.wikimedia.org/wikipedia/commons/1/1e/Five_Nights_at_Freddy%27s.svg",
    alt: "Logo de Five Nights at Freddy's",
  },
  {
    year: "2016",
    title: "AlphaGo bat un champion du monde de go",
    text:
      "Le programme d'intelligence artificielle AlphaGo, développé par DeepMind, remporte quatre parties sur cinq face au champion Lee Sedol — un tournant dans l'histoire de l'intelligence artificielle appliquée.",
    img: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Plateau_de_jeu_de_go_%C3%A9pais.jpg",
    alt: "Plateau de jeu de go",
  },
  {
    year: "2022",
    title: "L'intelligence artificielle générative entre dans le quotidien",
    text:
      "La mise en ligne publique de ChatGPT fait découvrir au grand public les modèles de langage génératifs, qui s'invitent en quelques mois dans l'éducation, le travail et la création.",
    img: "https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg",
    alt: "Logo de ChatGPT",
  },
];

const FUTURE = [
  {
    year: "2028",
    inv: "Inv. 2028-16",
    title: "Le premier réseau quantique civil",
    text:
      "Un réseau de communication expérimental utiliserait l'intrication quantique pour transmettre des données entre deux villes, inviolable par construction plutôt que par chiffrement.",
  },
  {
    year: "2033",
    inv: "Inv. 2033-08",
    title: "La traduction universelle instantanée",
    text:
      "Un assistant numérique traduirait n'importe quelle langue parlée en temps réel et sans décalage perceptible, effaçant une à une les barrières de communication entre les peuples.",
  },
  {
    year: "2038",
    inv: "Inv. 2038-21",
    title: "L'interface cerveau-ordinateur grand public",
    text:
      "Un dispositif non invasif permettrait de piloter un ordinateur par la pensée pour des usages quotidiens simples, ouvrant l'informatique à des personnes qui en étaient jusque-là exclues.",
  },
  {
    year: "2042",
    inv: "Inv. 2042-06",
    title: "Le calcul mondial partagé",
    text:
      "Des millions d'appareils individuels mettraient en commun leur puissance de calcul inutilisée pour faire avancer la recherche scientifique à l'échelle planétaire.",
  },
  {
    year: "2046",
    inv: "Inv. 2046-01",
    title: "La mémoire numérique universelle",
    text:
      "Chaque foyer disposerait d'une archive personnelle capable de conserver une vie entière de souvenirs numériques. Il ne reste de son fonctionnement exact qu'une description incomplète — la mémoire du musée s'efface déjà, et rien ne le confirme plus.",
  },
];

const Numerique = () => {
  return (
    <Box className="museum-page">
      <Box className="museum-shell museum-hero">
        <Text className="museum-title">Numérique</Text>
        <Box className="museum-divider" />
        <Text className="museum-intro">
          Bienvenue dans l&apos;aile Numérique du musée Frontera. Quarante années de technologies, de 2006 à 2046 :
          une première salle rassemble les inventions qui ont déjà eu lieu, la suivante celles que la mémoire du
          musée s&apos;efforce encore de retenir avant qu&apos;elles ne s&apos;effacent.
        </Text>
      </Box>

      <Box className="museum-shell museum-section">
        <Text className="museum-section-label">Salle permanente — 2006 → 2025</Text>
        <Text className="museum-section-title museum-section-title--history">
          Les technologies qui ont déjà changé notre époque
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap="8">
          {HISTORY.map((item) => (
            <Flex key={item.year} className="museum-card">
              <Box className="museum-card-image">
                <Image
                  src={item.img}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 48em) 100vw, 50vw"
                  unoptimized={item.img.endsWith(".svg")}
                />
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

      <Box className="museum-shell museum-section">
        <Text className="museum-section-label">Cabinet des curiosités futures — 2026 → 2046</Text>
        <Text className="museum-section-title">
          Les technologies que l&apos;avenir nous réserve (peut-être)
        </Text>
        <Text className="museum-section-subtitle">
          Ici, le musée Frontera s&apos;autorise une pointe de fiction : des pièces qui n&apos;existent pas encore,
          datées jusqu&apos;en 2046 — année où, dit-on, nos souvenirs du futur commencent déjà à s&apos;effacer.
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap="6">
          {FUTURE.map((item) => (
            <Flex key={item.year} className="museum-future-card">
              <Flex className="museum-future-icon">💾</Flex>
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
    </Box>
  );
};

export default Numerique;
