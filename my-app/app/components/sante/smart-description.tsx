"use client";

import { useState } from "react";
import { Box, Flex, Text, SimpleGrid, Wrap } from "@chakra-ui/react";

type ProductKey = "chaussettes" | "velo";
type Mode = "simple" | "expert";

type Color = { label: string; hex: string };

type Product = {
  brand: string;
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  pitchSimple: string;
  pitchExpert: string;
  sizes: string[];
  colors: Color[];
  bullets: string[];
  specs?: { label: string; value: string }[];
  accessories: string[];
};

const PRODUCTS: Record<ProductKey, Product> = {
  chaussettes: {
    brand: "Decathlon",
    name: "Chaussettes de sport hautes RS 100",
    tagline: "Lot de 3 paires",
    price: "3,99 €",
    priceNote: "le lot de 3 paires",
    pitchSimple: "Des chaussettes simples et confortables pour le sport du quotidien, à un prix tout doux.",
    pitchExpert:
      "Chaussette haute à majorité coton, renforcée pour résister aux frottements répétés de la pratique sportive. Lavage machine 40°C, séchage en tambour à basse température autorisé.",
    sizes: ["35/38", "39/42", "43/46"],
    colors: [
      { label: "Noir", hex: "#000000" },
      { label: "Blanc", hex: "#FFFFFF" },
      { label: "Blanc ultra", hex: "#F7F7FF" },
      { label: "Noir fumé", hex: "#2C2B2E" },
    ],
    bullets: [
      "Majorité coton, pour respirer au quotidien",
      "Vendues en lot de 3 paires",
      "Lavables en machine à 40°C",
    ],
    accessories: ["Une teinte de plus pour varier les jours", "Lessive textile technique", "Chaussures de sport polyvalentes"],
  },
  velo: {
    brand: "Van Rysel",
    name: "Vélo Gravel GRVL AF — SRAM Apex 1×12",
    tagline: "Cadre aluminium · fourche carbone",
    price: "1 149,99 €",
    priceNote: "hors accessoires",
    pitchSimple: "Un vélo polyvalent pour partir à l'aventure, aussi à l'aise sur route que sur chemin.",
    pitchExpert:
      "Transmission SRAM Apex mécanique 12 vitesses, pneus de 45 mm et freins à disque hydrauliques : ce gravel en cadre aluminium et fourche carbone est pensé pour sortir des sentiers battus en toute sécurité.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [{ label: "Beige crème", hex: "#DECDBB" }],
    bullets: [
      "Essai et montage personnalisé possibles en atelier",
      "Compatible bagagerie pour le bikepacking",
      "Pièces SRAM standard : facile à réparer, pensé seconde vie",
    ],
    specs: [
      { label: "Poids", value: "11,3 kg" },
      { label: "Transmission", value: "SRAM Apex, 1×12 vitesses" },
      { label: "Freinage", value: "Disques hydrauliques" },
      { label: "Pneus", value: "45 mm" },
      { label: "Cadre / fourche", value: "Aluminium / carbone" },
      { label: "Garantie", value: "À vie (cadre), 5 ans (fourche carbone)" },
    ],
    accessories: ["Sacoches de cadre pour le bikepacking", "Kit anti-crevaison tubeless", "Compteur GPS"],
  },
};

export default function SmartDescription() {
  const [product, setProduct] = useState<ProductKey>("chaussettes");
  const [mode, setMode] = useState<Mode>("simple");
  const p = PRODUCTS[product];
  const isBike = product === "velo";

  return (
    <Box
      maxW="1100px"
      mx="auto"
      px="6"
      py={{ base: "10", md: "14" }}
      bg="#fffdf7"
      borderWidth="1px"
      borderColor="#e4d4a4"
    >
      <Text fontSize={{ base: "xs", md: "sm" }} letterSpacing="0.3em" textTransform="uppercase" color="#8a6d1f" mb="2" textAlign="center">
        Exposition temporaire
      </Text>
      <Text fontFamily="var(--font-oi), cursive" textAlign="center" fontSize={{ base: "xl", md: "2xl" }} letterSpacing="0.06em" mb="3">
        La Vitrine Caméléon
      </Text>
      <Text fontSize={{ base: "sm", md: "md" }} lineHeight="1.7" color="#5b4f3f" maxW="760px" mx="auto" textAlign="center" mb="8">
        Une collaboration imaginée avec Decathlon : la même vitrine, mais une interface qui change entièrement de
        nature selon l&apos;objet qu&apos;elle présente. D&apos;un côté une paire de chaussettes, de l&apos;autre un
        vélo gravel technique — regardez la fiche se transformer.
      </Text>

      {/* Contrôles */}
      <Flex justify="center" gap="3" wrap="wrap" mb="2">
        {(Object.keys(PRODUCTS) as ProductKey[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={product === key}
            onClick={() => setProduct(key)}
            style={{
              fontFamily: "var(--font-roboto-condensed), system-ui, sans-serif",
              padding: "8px 18px",
              borderRadius: "999px",
              border: "1px solid #d8b65c",
              background: product === key ? "#d8b65c" : "transparent",
              color: product === key ? "#241f1a" : "#8a6d1f",
              fontWeight: 600,
              fontSize: "13px",
              cursor: "pointer",
            }}
          >
            {key === "chaussettes" ? "🧦 Chaussettes de sport" : "🚲 Vélo gravel"}
          </button>
        ))}
      </Flex>

      <Flex justify="center" gap="2" wrap="wrap" mb="8">
        {(["simple", "expert"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            style={{
              fontFamily: "var(--font-roboto-condensed), system-ui, sans-serif",
              padding: "5px 14px",
              borderRadius: "999px",
              border: "1px dashed #c9b88a",
              background: mode === m ? "#241f1a" : "transparent",
              color: mode === m ? "#f6f1e7" : "#8a6d1f",
              fontWeight: 500,
              fontSize: "11.5px",
              letterSpacing: "0.04em",
              cursor: "pointer",
            }}
          >
            {m === "simple" ? "Lecture vulgarisée" : "Fiche technique"}
          </button>
        ))}
      </Flex>

      {/* Fiche produit, change de forme selon le produit */}
      <Box aria-live="polite" as="section" aria-label={`Fiche produit : ${p.name}`}>
        <Flex direction={{ base: "column", md: isBike ? "column" : "row" }} align="center" gap="6" mb="6">
          <Box
            flexShrink="0"
            w={{ base: "140px", md: isBike ? "100%" : "180px" }}
            h={isBike ? { base: "160px", md: "220px" } : { base: "140px", md: "180px" }}
            bg="#f6f1e7"
            borderWidth="1px"
            borderColor="#e4d4a4"
            display="flex"
            alignItems="center"
            justifyContent="center"
            fontSize={isBike ? "5xl" : "4xl"}
          >
            {isBike ? "🚲" : "🧦"}
          </Box>
          <Box textAlign={{ base: "center", md: isBike ? "center" : "left" }}>
            <Text fontSize="xs" letterSpacing="0.15em" textTransform="uppercase" color="#8a6d1f">
              {p.brand}
            </Text>
            <Text fontFamily="var(--font-oi), cursive" fontSize={{ base: "lg", md: "xl" }} mt="1">
              {p.name}
            </Text>
            <Text fontSize="sm" color="#5b4f3f" mt="1">
              {p.tagline}
            </Text>
            <Text fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" color="#241f1a" mt="2">
              {p.price}{" "}
              <Text as="span" fontSize="sm" fontWeight="normal" color="#8a6d1f">
                — {p.priceNote}
              </Text>
            </Text>
          </Box>
        </Flex>

        <Text fontSize={{ base: "sm", md: "md" }} lineHeight="1.7" mb="6" maxW="760px" mx={isBike ? "auto" : undefined} textAlign={isBike ? "center" : "left"}>
          {mode === "simple" ? p.pitchSimple : p.pitchExpert}
        </Text>

        {/* Tailles & couleurs : toujours présent, mais mise en avant différente */}
        <SimpleGrid columns={{ base: 1, md: 2 }} gap="6" mb="6">
          <Box>
            <Text fontSize="xs" letterSpacing="0.1em" textTransform="uppercase" color="#8a6d1f" mb="2">
              {isBike ? "Guide des tailles (cadre)" : "Tailles disponibles"}
            </Text>
            <Wrap>
              {p.sizes.map((s) => (
                <Box key={s} px="3" py="1.5" borderWidth="1px" borderColor="#d8b65c" fontSize="sm">
                  {s}
                </Box>
              ))}
            </Wrap>
          </Box>
          <Box>
            <Text fontSize="xs" letterSpacing="0.1em" textTransform="uppercase" color="#8a6d1f" mb="2">
              Coloris
            </Text>
            <Wrap>
              {p.colors.map((c) => (
                <Flex key={c.label} align="center" gap="2" px="3" py="1.5" borderWidth="1px" borderColor="#e4d4a4" fontSize="sm">
                  <Box w="14px" h="14px" borderRadius="full" bg={c.hex} borderWidth="1px" borderColor="#c9b88a" />
                  {c.label}
                </Flex>
              ))}
            </Wrap>
          </Box>
        </SimpleGrid>

        {/* Zone spécifique vélo : fiche technique étendue */}
        {isBike && p.specs && (
          <Box mb="6">
            <Text fontSize="xs" letterSpacing="0.1em" textTransform="uppercase" color="#8a6d1f" mb="2">
              Caractéristiques techniques
            </Text>
            <Box as="dl" borderWidth="1px" borderColor="#e4d4a4">
              {p.specs.map((s, i) => (
                <Flex
                  key={s.label}
                  justify="space-between"
                  px="4"
                  py="2.5"
                  borderTopWidth={i === 0 ? "0" : "1px"}
                  borderColor="#e4d4a4"
                  fontSize="sm"
                >
                  <Text as="dt" color="#5b4f3f">
                    {s.label}
                  </Text>
                  <Text as="dd" fontWeight="600">
                    {s.value}
                  </Text>
                </Flex>
              ))}
            </Box>
          </Box>
        )}

        <SimpleGrid columns={{ base: 1, md: 2 }} gap="6" mb="2">
          <Box>
            <Text fontSize="xs" letterSpacing="0.1em" textTransform="uppercase" color="#8a6d1f" mb="2">
              {isBike ? "Disponibilité & atelier" : "L'essentiel"}
            </Text>
            <Box as="ul" fontSize="sm" lineHeight="1.7" color="#3a332a" pl="4">
              {p.bullets.map((b) => (
                <Box as="li" key={b}>
                  {b}
                </Box>
              ))}
            </Box>
          </Box>
          <Box>
            <Text fontSize="xs" letterSpacing="0.1em" textTransform="uppercase" color="#8a6d1f" mb="2">
              Pour aller avec
            </Text>
            <Box as="ul" fontSize="sm" lineHeight="1.7" color="#3a332a" pl="4">
              {p.accessories.map((a) => (
                <Box as="li" key={a}>
                  {a}
                </Box>
              ))}
            </Box>
          </Box>
        </SimpleGrid>
      </Box>
    </Box>
  );
}
