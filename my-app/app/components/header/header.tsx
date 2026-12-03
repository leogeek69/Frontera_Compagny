import { HStack, VStack, Link } from "@chakra-ui/react";
import NextLink from "next/link";

const links = [
  { name: "Santé", href: "/sante" },
  { name: "Espace", href: "/espace" },
  { name: "Numérique", href: "/numerique" },
  { name: "Environnement", href: "/environnement" },
];

const MenuLinks = ({ isMobile = false }) => {
  const LinkComponent = isMobile ? VStack : HStack;

  return (
    <LinkComponent gap={isMobile ? 4 : 8} align="center">
      {links.map((link) => (
        <Link
          key={link.name}
          asChild
          fontWeight="medium"
          color="blue.600"
          _hover={{
            color: "blue.500",
            textDecoration: "underline",
          }}
          transition="color 0.2s ease"
        >
          <NextLink href={link.href}>{link.name}</NextLink>
        </Link>
      ))}
    </LinkComponent>
  );
};

export default MenuLinks;