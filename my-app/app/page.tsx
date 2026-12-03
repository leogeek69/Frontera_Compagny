import { Flex, Box } from "@chakra-ui/react";
import Logo from "./components/logo/logo";
import MenuLinks from "./components/header/header";
import ScamDatingAd from "./components/pub/date";
import ScamPokerAd from "./components/pub/poker";
import FakeCookiePopup from "./components/pub/cookies";
import Homepage from "./components/homepage/homepage";

function Home() {
  return (
    <><Box as="header" position="sticky" top="4" zIndex="sticky" px="4">
      <Flex
        as="nav"
        align="center"
        justify="space-between"
        gap="6"
        mx="auto"
        w="fit-content"
        maxW="full"
        px="6"
        py="2"
        rounded="full"
        bg="bg.panel/80"
        backdropFilter="blur(12px)"
        borderWidth="1px"
        borderColor="border.muted"
        shadow="xl"
      >
        <Logo />

        {/* Desktop Menu */}
        <Box display={{ base: "none", md: "block" }}>
          <MenuLinks />
        </Box>
      </Flex>
      <Flex
        as="content"
        align="center"
        justify="space-between"
        gap="6"
        mx="auto"
        w="fit-content"
        maxW="full"
        px="6"
        py="2"
        paddingTop="6"
        >
        <Homepage />
      </Flex>
        {/* <ScamPokerAd />
        <ScamDatingAd /> */}
      </Box>
      <FakeCookiePopup /></>
  );
}

export default Home;