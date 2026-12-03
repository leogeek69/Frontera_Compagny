import { HStack, VStack, Link, Button } from "@chakra-ui/react";

const links = [
  { name: "Santé", href: "#health" },
  { name: "Espace", href: "#space" },
  { name: "Numérique", href: "#numeric" },
  { name: "Environnement", href: "#environment" },
];

const MenuLinks = ({ isMobile = false }) => {
  const LinkComponent = isMobile ? VStack : HStack;

  return (
    <LinkComponent gap={isMobile ? 4 : 8} align="center">
      {links.map((link) => (
        <Link
          key={link.name}
          href={link.href}
          fontWeight="medium"
          color="blue.600"
          _hover={{
            color: "blue.500",
            textDecoration: "underline",
          }}
          transition="color 0.2s ease"
        >
          {link.name}
        </Link>
      ))}
    </LinkComponent>
  );
};

export default MenuLinks;