"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type ScamCryptoAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

const STARS = [
  { top: "15%", left: "6%", delay: "0s" },
  { top: "70%", left: "12%", delay: "0.4s" },
  { top: "30%", left: "88%", delay: "0.8s" },
  { top: "80%", left: "92%", delay: "1.2s" },
  { top: "10%", left: "45%", delay: "0.6s" },
];

const formatTime = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function ScamCryptoAd({
  easterEggSrc = "/musee.png",
  easterEggAlt = "Photo exclusive et non truquée de la fusée",
}: ScamCryptoAdProps) {
  const [price, setPrice] = useState(0.0042);
  const [up, setUp] = useState(true);
  const [investors, setInvestors] = useState(4_204);
  const [countdown, setCountdown] = useState(180);
  const [closePos, setClosePos] = useState({ top: 34, right: 1 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setPrice((p) => {
        const delta = (Math.random() - 0.4) * p * 0.3;
        setUp(delta >= 0);
        return Math.max(0.0001, +(p + delta).toFixed(4));
      });
      setInvestors((i) => i + Math.floor(Math.random() * 5));
    }, 900);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown((c) => (c <= 0 ? 60 + Math.floor(Math.random() * 300) : c - 1));
    }, 1000);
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
      <div className="sca-root" role="complementary" aria-label="Fausse publicité">
        <div className="sca-stars" aria-hidden="true">
          {STARS.map((s, i) => (
            <span key={i} style={{ top: s.top, left: s.left, animationDelay: s.delay }}>
              ✦
            </span>
          ))}
        </div>

        <div className="sca-marquee">
          <span>
            🚀 LE $ROROCOIN VA DÉCOLLER DANS QUELQUES SECONDES 🚀 UN MILLIARDAIRE QUE NOUS NE POUVONS PAS NOMMER POUR
            DES RAISONS LÉGALES EN A PARLÉ 🚀 L&apos;AGENCE SPATIALE AURAIT TENTÉ DE FAIRE RETIRER CETTE PUB 🚀
          </span>
        </div>

        <button
          type="button"
          className="sca-close"
          style={{ top: closePos.top > 28 ? `${closePos.top}%` : 34, right: `${closePos.right}%` }}
          onMouseEnter={dodge}
          onFocus={dodge}
          onClick={dodge}
          aria-label="Fermer (vous allez rater le décollage)"
        >
          ✕
        </button>

        <div className="sca-body">
          <div className="sca-col">
            <div className="sca-rocket" aria-hidden="true">🚀</div>
            <div className="sca-alert">⚠️ FENÊTRE DE TIR OUVERTE ⚠️</div>
            <div className="sca-title">$ROROCOIN</div>
          </div>

          <div className="sca-col">
            <div className="sca-ticker">
              <div className={`sca-price ${up ? "sca-price--up" : "sca-price--down"}`}>
                {up ? "▲" : "▼"} {price.toFixed(4)} €
              </div>
              <div className="sca-small">
                👥 {investors.toLocaleString("fr-FR")} investisseurs à bord
              </div>
              <div className="sca-small">
                🕐 Décollage dans <b className="sca-countdown">{formatTime(countdown)}</b>
              </div>
            </div>
          </div>

          <div className="sca-col sca-col--cta">
            <button type="button" className="sca-cta" onClick={() => setOpen(true)}>
              🪐 INVESTIR AVANT LE DÉCOLLAGE 🪐
            </button>
            <div className="sca-disclaimer">
              $ROROCOIN n&apos;existe pas. Il n&apos;y a pas de fusée. Romain n&apos;est pas astronaute, il a juste un
              casque de vélo. Ceci est une fausse pub, évidemment — investir comporte des risques, notamment celui de
              perdre votre argent ici.
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="sca-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={easterEggAlt}>
          <div className="sca-overlay-card">
            <Image src={easterEggSrc} alt={easterEggAlt} width={900} height={600} priority />
            <div style={{ fontWeight: 900 }}>📸 PHOTO EXCLUSIVE (ET CONFIDENTIELLE) DE LA FUSÉE</div>
            <div style={{ fontSize: "12px", opacity: 0.75, marginTop: "6px" }}>
              (C&apos;est le musée. Il n&apos;y a jamais eu de fusée.)
            </div>
          </div>
        </div>
      )}
    </>
  );
}
