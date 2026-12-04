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
    <Box className="vitrine">
      <Text className="museum-section-label">Exposition partenaire — Decathlon</Text>
      <Text className="museum-section-title">La Vitrine Caméléon</Text>
      <Text className="vitrine-intro">
        Présentée en partenariat avec Decathlon, cette vitrine illustre une innovation numérique au service de la
        pratique sportive : une même fiche produit, capable de changer de nature selon l&apos;équipement
        qu&apos;elle présente et le public qui la consulte. D&apos;un côté une paire de chaussettes de sport, de
        l&apos;autre un vélo gravel technique — observez la fiche s&apos;adapter, de la lecture grand public à la
        fiche technique détaillée, pour rendre l&apos;équipement sportif plus clair pour toutes et tous.
      </Text>

      <Flex className="vitrine-controls">
        {(Object.keys(PRODUCTS) as ProductKey[]).map((key) => (
          <button
            key={key}
            type="button"
            aria-pressed={product === key}
            onClick={() => setProduct(key)}
            className={`vitrine-btn ${product === key ? "vitrine-btn--active" : ""}`}
          >
            {key === "chaussettes" ? "🧦 Chaussettes de sport" : "🚲 Vélo gravel"}
          </button>
        ))}
      </Flex>

      <Flex className="vitrine-modes">
        {(["simple", "expert"] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`vitrine-btn-sm ${mode === m ? "vitrine-btn-sm--active" : ""}`}
          >
            {m === "simple" ? "Lecture vulgarisée" : "Fiche technique"}
          </button>
        ))}
      </Flex>

      <Box aria-live="polite" as="section" aria-label={`Fiche produit : ${p.name}`}>
        <Flex className={`vitrine-header ${isBike ? "vitrine-header--bike" : ""}`}>
          <Box className={`vitrine-visual ${isBike ? "vitrine-visual--bike" : ""}`}>{isBike ? "🚲" : "🧦"}</Box>
          <Box className={`vitrine-info ${isBike ? "vitrine-info--bike" : ""}`}>
            <Text className="vitrine-brand">{p.brand}</Text>
            <Text className="vitrine-name">{p.name}</Text>
            <Text className="vitrine-tagline">{p.tagline}</Text>
            <Text className="vitrine-price">
              {p.price} <Text as="span" className="vitrine-price-note">— {p.priceNote}</Text>
            </Text>
          </Box>
        </Flex>

        <Text className={`vitrine-pitch ${isBike ? "vitrine-pitch--bike" : ""}`}>
          {mode === "simple" ? p.pitchSimple : p.pitchExpert}
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2 }} gap="6" mb="6">
          <Box>
            <Text className="vitrine-field-label">
              {isBike ? "Guide des tailles (cadre)" : "Tailles disponibles"}
            </Text>
            <Wrap>
              {p.sizes.map((s) => (
                <Box key={s} className="vitrine-chip">
                  {s}
                </Box>
              ))}
            </Wrap>
          </Box>
          <Box>
            <Text className="vitrine-field-label">Coloris</Text>
            <Wrap>
              {p.colors.map((c) => (
                <Flex key={c.label} className="vitrine-color-chip">
                  <Box className="vitrine-swatch" style={{ background: c.hex }} />
                  {c.label}
                </Flex>
              ))}
            </Wrap>
          </Box>
        </SimpleGrid>

        {isBike && p.specs && (
          <Box mb="6">
            <Text className="vitrine-field-label">Caractéristiques techniques</Text>
            <Box as="dl" className="vitrine-specs">
              {p.specs.map((s) => (
                <Flex key={s.label} className="vitrine-spec-row">
                  <Text as="dt" className="vitrine-spec-label">
                    {s.label}
                  </Text>
                  <Text as="dd" className="vitrine-spec-value">
                    {s.value}
                  </Text>
                </Flex>
              ))}
            </Box>
          </Box>
        )}

        <SimpleGrid columns={{ base: 1, md: 2 }} gap="6" mb="2">
          <Box>
            <Text className="vitrine-field-label">{isBike ? "Disponibilité & atelier" : "L'essentiel"}</Text>
            <Box as="ul" className="vitrine-list">
              {p.bullets.map((b) => (
                <Box as="li" key={b}>
                  {b}
                </Box>
              ))}
            </Box>
          </Box>
          <Box>
            <Text className="vitrine-field-label">Pour aller avec</Text>
            <Box as="ul" className="vitrine-list">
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
