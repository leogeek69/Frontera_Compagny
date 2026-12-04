"use client";

import { useCallback, useEffect, useState } from "react";

type ScamEcoAdProps = {
  signatory?: string;
};

const STYLES = `
@keyframes sea-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes sea-aurora {
  0% { border-color: #2ecc71; box-shadow: 0 0 25px #2ecc71; }
  33% { border-color: #ffe066; box-shadow: 0 0 25px #ffe066; }
  66% { border-color: #00c2a8; box-shadow: 0 0 25px #00c2a8; }
  100% { border-color: #2ecc71; box-shadow: 0 0 25px #2ecc71; }
}
@keyframes sea-flash { 0%, 100% { background: #04200f; } 50% { background: #0a3a1d; } }
@keyframes sea-shake {
  0%, 100% { transform: translateX(0) rotate(0); }
  25% { transform: translateX(-3px) rotate(-1deg); }
  75% { transform: translateX(3px) rotate(1deg); }
}
@keyframes sea-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes sea-spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
@keyframes sea-float { 0% { transform: translateY(0) rotate(0); opacity: 1; } 100% { transform: translateY(-120px) rotate(-25deg); opacity: 0; } }
@keyframes sea-marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@keyframes sea-green {
  0% { color: #6dffb0; text-shadow: 0 0 10px #2ecc71; }
  50% { color: #e4ffc2; text-shadow: 0 0 20px #ffe066; }
  100% { color: #6dffb0; text-shadow: 0 0 10px #2ecc71; }
}
@keyframes sea-fadein { from { opacity: 0; transform: scale(0.6) rotate(-6deg); } to { opacity: 1; transform: scale(1) rotate(0); } }

.sea-root {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  border-top: 6px dashed #2ecc71;
  border-bottom: 6px dashed #2ecc71;
  font-family: 'Comic Sans MS', 'Comic Sans', Impact, sans-serif;
  color: #fff;
  text-align: center;
  overflow: hidden;
  user-select: none;
  animation: sea-aurora 2.2s linear infinite, sea-flash 0.9s steps(2) infinite;
}
.sea-root *, .sea-root *::before, .sea-root *::after { box-sizing: border-box; }

.sea-leaves { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.sea-leaves span { position: absolute; bottom: -20px; font-size: 20px; animation: sea-float 3.4s linear infinite; }

.sea-marquee {
  background: #ffe066;
  color: #0a3a1d;
  font-weight: 900;
  font-size: clamp(11px, 1.4vw, 15px);
  padding: 4px 0;
  white-space: nowrap;
  overflow: hidden;
}
.sea-marquee span {
  display: inline-block;
  padding-left: 100%;
  animation: sea-marquee 14s linear infinite;
}

.sea-body {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  align-items: center;
  gap: clamp(10px, 2vw, 32px);
  padding: clamp(12px, 2vw, 22px) clamp(14px, 3vw, 48px);
  max-width: 1400px;
  margin: 0 auto;
}

.sea-col { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; }
.sea-small { font-size: clamp(11px, 1.2vw, 14px); }
.sea-alert { font-size: clamp(12px, 1.3vw, 16px); font-weight: 700; animation: sea-blink 1s steps(1) infinite; }

.sea-title {
  font-size: clamp(20px, 2.8vw, 38px);
  font-weight: 900;
  line-height: 1.05;
  margin: 2px 0;
  animation: sea-green 0.9s ease-in-out infinite, sea-shake 0.35s linear infinite;
}

.sea-plug { font-size: clamp(36px, 4vw, 52px); display: inline-block; animation: sea-spin 3s linear infinite; }

.sea-counter {
  width: 100%;
  max-width: 340px;
  background: rgba(255, 255, 255, 0.08);
  border: 2px solid #2ecc71;
  border-radius: 10px;
  padding: 10px 14px;
}
.sea-savings { font-size: clamp(18px, 2.2vw, 26px); font-weight: 900; color: #6dffb0; }
.sea-stock { color: #ffe066; font-weight: 900; animation: sea-blink 0.7s steps(1) infinite; }

.sea-cta {
  width: 100%;
  max-width: 360px;
  padding: clamp(12px, 1.4vw, 18px) 10px;
  border: 4px solid #fff;
  border-radius: 999px;
  background: linear-gradient(180deg, #2ecc71 0%, #0f7a3f 100%);
  color: #fff;
  font-size: clamp(16px, 1.8vw, 23px);
  font-weight: 900;
  font-family: inherit;
  text-shadow: 2px 2px 0 #06381b;
  cursor: pointer;
  animation: sea-pulse 0.6s ease-in-out infinite;
}
.sea-cta:hover { filter: brightness(1.2); }

.sea-disclaimer { font-size: clamp(9px, 0.9vw, 11px); opacity: 0.55; line-height: 1.3; margin-top: 6px; max-width: 360px; }

.sea-close {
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

.sea-overlay {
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
.sea-diploma {
  position: relative;
  background: #fdf6e3;
  color: #2b1d0e;
  border: 10px double #d8b65c;
  border-radius: 6px;
  padding: 32px 36px;
  max-width: min(90vw, 440px);
  text-align: center;
  font-family: 'Georgia', 'Times New Roman', serif;
  animation: sea-fadein 0.4s ease-out;
}
.sea-diploma-seal { font-size: 40px; margin-bottom: 8px; }
.sea-diploma-h { font-size: clamp(16px, 2vw, 20px); letter-spacing: 0.08em; text-transform: uppercase; margin-bottom: 10px; }
.sea-diploma-name { font-size: clamp(20px, 2.4vw, 26px); font-style: italic; margin: 10px 0; }
.sea-diploma-sig { font-size: 12px; opacity: 0.7; margin-top: 14px; }

@media (max-width: 900px) {
  .sea-body { grid-template-columns: 1fr 1fr; }
  .sea-col--cta { grid-column: 1 / -1; }
}
@media (max-width: 600px) {
  .sea-body { grid-template-columns: 1fr; gap: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .sea-root, .sea-root *, .sea-diploma { animation: none !important; }
  .sea-leaves { display: none; }
}
`;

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
      <style>{STYLES}</style>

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
