import { Box, Text } from "@chakra-ui/react";

const sante = () => {
  return (
    <Box bg="#f6f1e7" color="#241f1a">
        <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "2xl", md: "3xl" }} letterSpacing="0.08em" mb="2">
          Santé
        </Text>
        <Box w="80px" h="2px" bg="#d8b65c" mx="auto" mb="10" />
        <Box maxW="1100px" mx="auto" px="6" py={{ base: "14", md: "20" }}>
          <Text fontSize={{ base: "sm", md: "lg" }} lineHeight="1.6">
            Bienvenue dans l'aile Santé du musée Frontera. Ici, nous explorons les grands enjeux de la santé publique et de la médecine moderne. Découvrez les avancées scientifiques, les défis sanitaires mondiaux et les innovations qui façonnent notre avenir en matière de santé.
          </Text>
          <Text fontSize={{ base: "sm", md: "lg" }} lineHeight="1.6" mt="4">
            Ici, nous verrons les avancées que le futur nous réserve.
            </Text>
        </Box>
    </Box>
  );
}

export default sante;