import { Box, Text , Image } from "@chakra-ui/react";

const Logo = () => {
  return (
    <Box>
      <Image src="/logo.png" alt="Logo" boxSize="7em" objectFit="cover"
    borderRadius="full"
    fit="cover"/>
    </Box>
  );
};

export default Logo