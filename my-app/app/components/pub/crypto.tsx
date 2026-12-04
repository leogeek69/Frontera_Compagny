"use client";

import { useCallback, useEffect, useState } from "react";

type ScamCryptoAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

const STYLES = `
@keyframes sca-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes sca-neon {
  0% { border-color: #ffd700; box-shadow: 0 0 25px #ffd700; }
  33% { border-color: #a200ff; box-shadow: 0 0 25px #a200ff; }
  66% { border-color: #00e5ff; box-shadow: 0 0 25px #00e5ff; }
  100% { border-color: #ffd700; box-shadow: 0 0 25px #ffd700; }
}
@keyframes sca-flash { 0%, 100% { background: #0a0024; } 50% { background: #190047; } }
@keyframes sca-shake {
  0%, 100% { transform: translateX(0) rotate(0); }
  25% { transform: translateX(-4px) rotate(-1deg); }
  75% { transform: translateX(4px) rotate(1deg); }
}
@keyframes sca-launch {
  0%, 85% { transform: translateY(0) rotate(-45deg); }
  92% { transform: translateY(-10px) rotate(-45deg); }
  100% { transform: translateY(-120px) rotate(-45deg); opacity: 0; }
}
@keyframes sca-marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@keyframes sca-gold {
  0% { color: #ffd700; text-shadow: 0 0 10px #ff8c00; }
  50% { color: #fff6a8; text-shadow: 0 0 20px #ffd700; }
  100% { color: #ffd700; text-shadow: 0 0 10px #ff8c00; }
}
@keyframes sca-twinkle { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
@keyframes sca-fadein { from { opacity: 0; transform: scale(0.6) rotate(-8deg); } to { opacity: 1; transform: scale(1) rotate(0); } }
@keyframes sca-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }

.sca-root {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  border-top: 6px dashed #ffd700;
  border-bottom: 6px dashed #ffd700;
  font-family: 'Comic Sans MS', 'Comic Sans', Impact, sans-serif;
  color: #fff;
  text-align: center;
  overflow: hidden;
  user-select: none;
  animation: sca-neon 2.4s linear infinite, sca-flash 0.9s steps(2) infinite;
}
.sca-root *, .sca-root *::before, .sca-root *::after { box-sizing: border-box; }

.sca-stars { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.sca-stars span { position: absolute; font-size: 10px; animation: sca-twinkle 1.6s ease-in-out infinite; }

.sca-marquee {
  position: relative;
  background: #ffd700;
  color: #1a0033;
  font-weight: 900;
  font-size: clamp(11px, 1.4vw, 15px);
  padding: 4px 0;
  white-space: nowrap;
  overflow: hidden;
}
.sca-marquee span {
  display: inline-block;
  padding-left: 100%;
  animation: sca-marquee 15s linear infinite;
}

.sca-body {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  align-items: center;
  gap: clamp(10px, 2vw, 32px);
  padding: clamp(12px, 2vw, 22px) clamp(14px, 3vw, 48px);
  max-width: 1400px;
  margin: 0 auto;
}

.sca-col { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; }
.sca-small { font-size: clamp(11px, 1.2vw, 14px); }
.sca-alert { font-size: clamp(12px, 1.3vw, 16px); font-weight: 700; animation: sca-blink 1s steps(1) infinite; }

.sca-title {
  font-size: clamp(20px, 2.8vw, 36px);
  font-weight: 900;
  line-height: 1.05;
  margin: 2px 0;
  animation: sca-gold 0.9s ease-in-out infinite, sca-shake 0.35s linear infinite;
}

.sca-rocket { font-size: clamp(34px, 4vw, 52px); display: inline-block; animation: sca-launch 2.6s ease-in infinite; }

.sca-ticker {
  width: 100%;
  max-width: 340px;
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid #ffd700;
  border-radius: 10px;
  padding: 10px 14px;
}
.sca-price { font-size: clamp(20px, 2.4vw, 30px); font-weight: 900; }
.sca-price--up { color: #00ff44; }
.sca-price--down { color: #ff3b3b; }
.sca-countdown { color: #ff3b3b; font-weight: 900; animation: sca-blink 0.6s steps(1) infinite; }

.sca-cta {
  width: 100%;
  max-width: 360px;
  padding: clamp(12px, 1.4vw, 18px) 10px;
  border: 4px solid #fff;
  border-radius: 999px;
  background: linear-gradient(180deg, #a200ff 0%, #4b0082 100%);
  color: #fff;
  font-size: clamp(17px, 1.9vw, 24px);
  font-weight: 900;
  font-family: inherit;
  text-shadow: 2px 2px 0 #2a0047;
  cursor: pointer;
  animation: sca-pulse 0.6s ease-in-out infinite;
}
.sca-cta:hover { filter: brightness(1.2); }

.sca-disclaimer { font-size: clamp(9px, 0.9vw, 11px); opacity: 0.55; line-height: 1.3; margin-top: 6px; max-width: 360px; }

.sca-close {
  position: absolute;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: none;
  background: #555;
  color: #ccc;
  font-size: 12px;
  cursor: pointer;
  z-index: 3;
  transition: top 0.15s ease-out, right 0.15s ease-out;
}

.sca-overlay {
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
.sca-overlay-card {
  background: #0a0024;
  border: 6px solid #ffd700;
  border-radius: 12px;
  box-shadow: 0 0 60px #ffd700;
  padding: 24px 28px;
  max-width: min(90vw, 420px);
  text-align: center;
  color: #ffeab3;
  animation: sca-fadein 0.4s ease-out;
}
.sca-overlay-card img {
  max-width: 100%;
  max-height: 45vh;
  border-radius: 8px;
  margin-bottom: 12px;
  border: 2px solid #ffd700;
  filter: sepia(0.15);
}

@media (max-width: 900px) {
  .sca-body { grid-template-columns: 1fr 1fr; }
  .sca-col--cta { grid-column: 1 / -1; }
}
@media (max-width: 600px) {
  .sca-body { grid-template-columns: 1fr; gap: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .sca-root, .sca-root *, .sca-overlay-card { animation: none !important; }
  .sca-stars { display: none; }
}
`;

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
      <style>{STYLES}</style>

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
            <img src={easterEggSrc} alt={easterEggAlt} />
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
