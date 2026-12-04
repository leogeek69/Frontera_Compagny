"use client";

import { useCallback, useEffect, useState } from "react";

type ScamEcoAdProps = {
  signatory?: string;
};

const LEAVES = [
  { left: "4%", delay: "0s", emoji: "🍃" },
  { left: "20%", delay: "1.1s", emoji: "⚡" },
  { left: "36%", delay: "0.5s", emoji: "🍃" },
  { left: "55%", delay: "1.8s", emoji: "🍃" },
  { left: "70%", delay: "0.3s", emoji: "⚡" },
  { left: "85%", delay: "1.4s", emoji: "🍃" },
];

const formatSurvived = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function ScamEcoAd({ signatory = "Roro" }: ScamEcoAdProps) {
  const [savings, setSavings] = useState(128_430);
  const [stock, setStock] = useState(3);
  const [survived, setSurvived] = useState(0);
  const [closePos, setClosePos] = useState({ top: 34, right: 1 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setSavings((s) => s + Math.floor(Math.random() * 40) + 1);
      setStock((n) => (Math.random() < 0.1 ? (n <= 1 ? 3 + Math.floor(Math.random() * 3) : n - 1) : n));
    }, 700);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setSurvived((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const dodge = useCallback(() => {
    setClosePos({
      top: 30 + Math.round(Math.random() * 60),
      right: Math.round(Math.random() * 90),
    });
  }, []);

  return (
    <>
      <div className="sea-root" role="complementary" aria-label="Fausse publicité">
        <div className="sea-leaves" aria-hidden="true">
          {LEAVES.map((l, i) => (
            <span key={i} style={{ left: l.left, animationDelay: l.delay }}>
              {l.emoji}
            </span>
          ))}
        </div>

        <div className="sea-marquee">
          <span>
            🌍 CETTE PETITE PRISE DIVISE VOTRE FACTURE D&apos;ÉLECTRICITÉ PAR 10 🌍 EDF AURAIT TENTÉ DE LA FAIRE
            INTERDIRE 🌍 LIVRAISON OFFERTE AUJOURD&apos;HUI SEULEMENT 🌍
          </span>
        </div>

        <button
          type="button"
          className="sea-close"
          style={{ top: closePos.top > 28 ? `${closePos.top}%` : 34, right: `${closePos.right}%` }}
          onMouseEnter={dodge}
          onFocus={dodge}
          onClick={dodge}
          aria-label="Fermer (la planète en pâtira peut-être)"
        >
          ✕
        </button>

        <div className="sea-body">
          <div className="sea-col">
            <div className="sea-plug" aria-hidden="true">🔌</div>
            <div className="sea-alert">⚠️ OFFRE ÉCO-RESPONSABLE ⚠️</div>
            <div className="sea-title">PRISE VERTE MIRACLE</div>
          </div>

          <div className="sea-col">
            <div className="sea-counter">
              <div className="sea-savings">💶 {savings.toLocaleString("fr-FR")} € économisés</div>
              <div className="sea-small">par nos clients (selon nous)</div>
              <div className="sea-small">
                📦 Plus que <b className="sea-stock">{stock}</b> prise{stock > 1 ? "s" : ""} en stock !!!
              </div>
              <div className="sea-small">⏱ Temps résisté : {formatSurvived(survived)}</div>
            </div>
          </div>

          <div className="sea-col sea-col--cta">
            <button type="button" className="sea-cta" onClick={() => setOpen(true)}>
              🔌 COMMANDER MA PRISE MIRACLE 🔌
            </button>
            <div className="sea-disclaimer">
              Aucune prise ne divise rien par rien. Les économies affichées sont fictives, tout comme le nombre de
              stock restant. Ceci est une fausse pub, évidemment — la vraie économie d&apos;énergie, c&apos;est de
              fermer cet onglet.
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="sea-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label="Certificat d'économie d'énergie">
          <div className="sea-diploma">
            <div className="sea-diploma-seal" aria-hidden="true">🏅</div>
            <div className="sea-diploma-h">Certificat d&apos;économie d&apos;énergie</div>
            <div>Décerné à</div>
            <div className="sea-diploma-name">Vous, courageux lecteur</div>
            <div>pour avoir survécu à cette publicité pendant {formatSurvived(survived)}</div>
            <div className="sea-diploma-sig">
              Signé : {signatory}, expert non certifié en électricité
              <br />
              (il n&apos;a lui-même jamais payé de facture — il vit chez ses parents)
            </div>
          </div>
        </div>
      )}
    </>
  );
}
