import { Box, Image } from "@chakra-ui/react";

export default function CinemaPoster() {
  return (
    <Box
      maxW="420px"
      mx="auto"
      borderRadius="28px"
      overflow="hidden"
      boxShadow="0 25px 60px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(216, 182, 92, 0.25)"
    >
      <Image
        src="/cinema.png"
        alt="Affiche parodique « Five Nights at Plantefev's », inspirée des jeux d'horreur Five Nights at Freddy's"
        w="100%"
        h="auto"
        display="block"
      />
    </Box>
  );
}
