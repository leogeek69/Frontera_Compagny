"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type ScamPokerAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

const formatTime = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

const CARDS = ["🂡", "🂮", "🂭", "🂫", "🂪"];

export default function ScamPokerAd({
  easterEggSrc = "/easter-egg.png",
  easterEggAlt = "Easter egg",
}: ScamPokerAdProps) {
  const [secondsLeft, setSecondsLeft] = useState(299);
  const [players, setPlayers] = useState(13_337);
  const [seats, setSeats] = useState(3);
  const [closePos, setClosePos] = useState({ top: 34, right: 1 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s <= 0 ? 299 : s - 1));
      setPlayers((p) => p + Math.floor(Math.random() * 7));
      setSeats((n) => (Math.random() < 0.08 ? (n <= 1 ? 3 : n - 1) : n));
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
      <div className="spa-root" role="complementary" aria-label="Fausse publicité">
        <div className="spa-marquee">
          <span>
            🔥 KEVIN, 19 ANS, A GAGNÉ 47 382 € EN 3 MINUTES 🔥 LES BANQUES LE DÉTESTENT 🔥 SA MÉTHODE SECRÈTE
            RÉVÉLÉE 🔥 LES CASINOS VEULENT FAIRE INTERDIRE CETTE PUB 🔥
          </span>
        </div>

        <button
          type="button"
          className="spa-close"
          style={{ top: closePos.top > 28 ? `${closePos.top}%` : 34, right: `${closePos.right}%` }}
          onMouseEnter={dodge}
          onFocus={dodge}
          onClick={dodge}
          aria-label="Fermer (bonne chance)"
        >
          ✕
        </button>

        <div className="spa-body">
          <div className="spa-col">
            <div className="spa-alert">⚠️ FÉLICITATIONS !!! ⚠️</div>
            <div className="spa-small">
              Vous êtes le <b style={{ color: "#00ff44" }}>1 000 000ème</b> visiteur !!!
            </div>
            <div className="spa-title">ULTRA POKER DELUXE 3000</div>
          </div>

          <div className="spa-col">
            <div className="spa-cards">
              {CARDS.map((c, i) => (
                <span
                  key={c}
                  style={{
                    color: i % 2 ? "#ff3b3b" : "#fff",
                    animation: `spa-spin ${1.5 + i * 0.3}s linear infinite`,
                  }}
                >
                  {c}
                </span>
              ))}
            </div>
            <div className="spa-offer">10 000 € OFFERTS* 💰💰💰</div>
            <div className="spa-small">
              ⏰ Offre expire dans <b className="spa-timer">{formatTime(secondsLeft)}</b>
            </div>
            <div className="spa-small">
              👥 {players.toLocaleString("fr-FR")} joueurs en ligne • Plus que{" "}
              <b style={{ color: "#ffea00" }}>{seats}</b> place{seats > 1 ? "s" : ""} !!!
            </div>
          </div>

          <div className="spa-col spa-col--cta">
            <button type="button" className="spa-cta" onClick={() => setOpen(true)}>
              👉 RÉCLAMER MES GAINS 👈
            </button>
            <div className="spa-disclaimer">
              *Sous réserve de dépôt de votre âme. Aucun gain réel. Ceci est une fausse pub, évidemment. 100% légit™
              approuvé par personne.
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="spa-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={easterEggAlt}>
          <Image src={easterEggSrc} alt={easterEggAlt} width={2139} height={2880} priority />
        </div>
      )}
    </>
  );
}