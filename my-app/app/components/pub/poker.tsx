"use client";

import { useCallback, useEffect, useState } from "react";

type ScamPokerAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

const STYLES = `
@keyframes spa-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes spa-rainbow {
  0% { border-color: #ff0000; box-shadow: 0 0 25px #ff0000; }
  20% { border-color: #ffea00; box-shadow: 0 0 25px #ffea00; }
  40% { border-color: #00ff44; box-shadow: 0 0 25px #00ff44; }
  60% { border-color: #00e5ff; box-shadow: 0 0 25px #00e5ff; }
  80% { border-color: #ff00e6; box-shadow: 0 0 25px #ff00e6; }
  100% { border-color: #ff0000; box-shadow: 0 0 25px #ff0000; }
}
@keyframes spa-flash { 0%, 100% { background: #1a0033; } 50% { background: #3d0066; } }
@keyframes spa-shake {
  0%, 100% { transform: translateX(0) rotate(0); }
  25% { transform: translateX(-4px) rotate(-1deg); }
  75% { transform: translateX(4px) rotate(1deg); }
}
@keyframes spa-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes spa-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes spa-marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@keyframes spa-gold {
  0% { color: #ffd700; text-shadow: 0 0 10px #ff8c00; }
  50% { color: #fff6a8; text-shadow: 0 0 20px #ffd700; }
  100% { color: #ffd700; text-shadow: 0 0 10px #ff8c00; }
}
@keyframes spa-fadein { from { opacity: 0; transform: scale(0.6) rotate(-8deg); } to { opacity: 1; transform: scale(1) rotate(0); } }

.spa-root {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  border-top: 6px dashed #ff0000;
  border-bottom: 6px dashed #ff0000;
  font-family: 'Comic Sans MS', 'Comic Sans', Impact, sans-serif;
  color: #fff;
  text-align: center;
  overflow: hidden;
  user-select: none;
  animation: spa-rainbow 1.2s linear infinite, spa-flash 0.8s steps(2) infinite;
}
.spa-root *, .spa-root *::before, .spa-root *::after { box-sizing: border-box; }

.spa-marquee {
  background: #ffea00;
  color: #d00000;
  font-weight: 900;
  font-size: clamp(11px, 1.4vw, 15px);
  padding: 4px 0;
  white-space: nowrap;
  overflow: hidden;
}
.spa-marquee span {
  display: inline-block;
  padding-left: 100%;
  animation: spa-marquee 14s linear infinite;
}

.spa-body {
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  align-items: center;
  gap: clamp(10px, 2vw, 32px);
  padding: clamp(12px, 2vw, 22px) clamp(14px, 3vw, 48px);
  max-width: 1400px;
  margin: 0 auto;
}

.spa-col { display: flex; flex-direction: column; align-items: center; gap: 4px; min-width: 0; }

.spa-small { font-size: clamp(11px, 1.2vw, 14px); }
.spa-alert { font-size: clamp(12px, 1.3vw, 16px); font-weight: 700; animation: spa-blink 1s steps(1) infinite; }

.spa-title {
  font-size: clamp(24px, 3.4vw, 46px);
  font-weight: 900;
  line-height: 1.05;
  margin: 2px 0;
  animation: spa-gold 0.9s ease-in-out infinite, spa-shake 0.35s linear infinite;
}

.spa-cards { display: flex; justify-content: center; gap: clamp(6px, 1vw, 14px); font-size: clamp(28px, 3vw, 44px); }
.spa-cards span { display: inline-block; }

.spa-offer {
  font-size: clamp(20px, 2.8vw, 38px);
  font-weight: 900;
  color: #00ff44;
  text-shadow: 0 0 8px #00ff44;
}
.spa-timer { color: #ff3b3b; font-size: 1.25em; animation: spa-blink 0.5s steps(1) infinite; }

.spa-cta {
  width: 100%;
  max-width: 360px;
  padding: clamp(12px, 1.4vw, 18px) 10px;
  border: 4px solid #fff;
  border-radius: 12px;
  background: linear-gradient(180deg, #00e640 0%, #009926 100%);
  color: #fff;
  font-size: clamp(17px, 1.9vw, 24px);
  font-weight: 900;
  font-family: inherit;
  text-shadow: 2px 2px 0 #004d13;
  cursor: pointer;
  animation: spa-pulse 0.6s ease-in-out infinite;
}
.spa-cta:hover { filter: brightness(1.25); }

.spa-disclaimer { font-size: clamp(9px, 0.9vw, 11px); opacity: 0.55; line-height: 1.3; margin-top: 6px; max-width: 360px; }

.spa-close {
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: #555;
  color: #ccc;
  font-size: 12px;
  cursor: pointer;
  z-index: 2;
  transition: top 0.15s ease-out, right 0.15s ease-out;
}

.spa-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  cursor: pointer;
  padding: 20px;
}
.spa-overlay img {
  max-width: 90vw;
  max-height: 85vh;
  border-radius: 12px;
  border: 6px solid #ffd700;
  box-shadow: 0 0 60px #ffd700;
  animation: spa-fadein 0.4s ease-out;
}

@media (max-width: 900px) {
  .spa-body { grid-template-columns: 1fr 1fr; }
  .spa-col--cta { grid-column: 1 / -1; }
}

@media (max-width: 600px) {
  .spa-body { grid-template-columns: 1fr; gap: 10px; }
  .spa-cards { font-size: 30px; }
}

@media (prefers-reduced-motion: reduce) {
  .spa-root, .spa-root *, .spa-overlay img { animation: none !important; }
}
`;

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
      <style>{STYLES}</style>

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
          <img src={easterEggSrc} alt={easterEggAlt} />
        </div>
      )}
    </>
  );
}