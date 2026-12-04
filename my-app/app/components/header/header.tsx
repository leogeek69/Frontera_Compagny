import { HStack, VStack, Link } from "@chakra-ui/react";
import NextLink from "next/link";

const links = [
  { name: "Santé", href: "/sante" },
  { name: "Espace", href: "/espace" },
  { name: "Numérique", href: "/numerique" },
  { name: "Environnement", href: "/environnement" },
];

type MenuLinksProps = {
  isMobile?: boolean;
  onNavigate?: () => void;
};

const MenuLinks = ({ isMobile = false, onNavigate }: MenuLinksProps) => {
  const LinkComponent = isMobile ? VStack : HStack;

  return (
    <LinkComponent gap={isMobile ? 4 : 8} align="center" w={isMobile ? "full" : undefined}>
      {links.map((link) => (
        <Link
          key={link.name}
          asChild
          fontWeight="medium"
          fontSize={isMobile ? "lg" : "md"}
          color="blue.600"
          onClick={onNavigate}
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