"use client";

import { useCallback, useEffect, useState } from "react";

type ScamVirusAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

const STYLES = `
@keyframes sva-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes sva-siren {
  0%, 100% { border-color: #ff0000; box-shadow: 0 0 25px #ff0000; }
  50% { border-color: #0066ff; box-shadow: 0 0 25px #0066ff; }
}
@keyframes sva-flash { 0%, 100% { background: #000a33; } 50% { background: #330000; } }
@keyframes sva-shake {
  0%, 100% { transform: translateX(0) rotate(0); }
  25% { transform: translateX(-3px) rotate(-1deg); }
  75% { transform: translateX(3px) rotate(1deg); }
}
@keyframes sva-skull { 0%, 100% { transform: scale(1) rotate(-4deg); } 50% { transform: scale(1.15) rotate(4deg); } }
@keyframes sva-marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@keyframes sva-fadein { from { opacity: 0; transform: scale(0.6) rotate(-8deg); } to { opacity: 1; transform: scale(1) rotate(0); } }
@keyframes sva-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }

.sva-root {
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
  animation: sva-siren 0.6s linear infinite, sva-flash 0.6s steps(2) infinite;
}
.sva-root *, .sva-root *::before, .sva-root *::after { box-sizing: border-box; }

.sva-marquee {
  background: #fff;
  color: #d00000;
  font-weight: 900;
  font-size: clamp(11px, 1.4vw, 15px);
  padding: 4px 0;
  white-space: nowrap;
  overflow: hidden;
}
.sva-marquee span {
  display: inline-block;
  padding-left: 100%;
  animation: sva-marquee 13s linear infinite;
}

.sva-body {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  align-items: center;
  gap: clamp(10px, 2vw, 32px);
  padding: clamp(12px, 2vw, 22px) clamp(14px, 3vw, 48px);
  max-width: 1400px;
  margin: 0 auto;
}

.sva-col { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; }
.sva-small { font-size: clamp(11px, 1.2vw, 14px); }
.sva-alert { font-size: clamp(12px, 1.3vw, 16px); font-weight: 700; animation: sva-blink 0.8s steps(1) infinite; }

.sva-title {
  font-size: clamp(19px, 2.6vw, 34px);
  font-weight: 900;
  line-height: 1.05;
  margin: 2px 0;
  color: #fff;
  text-shadow: 0 0 10px #ff2a2a, 2px 2px 0 #000;
  animation: sva-shake 0.3s linear infinite;
}

.sva-skull { font-size: clamp(40px, 5vw, 64px); animation: sva-skull 0.8s ease-in-out infinite; }

.sva-scanbox {
  width: 100%;
  max-width: 340px;
  background: #001233;
  border: 2px solid #3da5ff;
  border-radius: 8px;
  padding: 10px 12px;
  text-align: left;
  font-family: 'Courier New', monospace;
}
.sva-scanrow { display: flex; justify-content: space-between; font-size: clamp(10px, 1.1vw, 12px); margin-bottom: 4px; color: #9fd3ff; }
.sva-scanbar { width: 100%; height: 14px; background: #002255; border-radius: 4px; overflow: hidden; border: 1px solid #3da5ff; }
.sva-scanfill {
  height: 100%;
  background: repeating-linear-gradient(45deg, #ff2a2a, #ff2a2a 8px, #ffb800 8px, #ffb800 16px);
  transition: width 0.25s linear;
}
.sva-threats { color: #ff5a5a; font-weight: 900; font-size: clamp(13px, 1.5vw, 16px); margin-top: 6px; }

.sva-cta {
  width: 100%;
  max-width: 360px;
  padding: clamp(12px, 1.4vw, 18px) 10px;
  border: 4px solid #fff;
  border-radius: 10px;
  background: linear-gradient(180deg, #2a8bff 0%, #0047ab 100%);
  color: #fff;
  font-size: clamp(16px, 1.8vw, 22px);
  font-weight: 900;
  font-family: inherit;
  text-shadow: 2px 2px 0 #00234d;
  cursor: pointer;
  animation: sva-pulse 0.6s ease-in-out infinite;
}
.sva-cta:hover { filter: brightness(1.2); }

.sva-disclaimer { font-size: clamp(9px, 0.9vw, 11px); opacity: 0.6; line-height: 1.3; margin-top: 6px; max-width: 360px; }

.sva-close {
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

.sva-overlay {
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
.sva-overlay-card {
  background: #001233;
  border: 6px solid #3da5ff;
  border-radius: 12px;
  box-shadow: 0 0 60px #3da5ff;
  padding: 24px 28px;
  max-width: min(90vw, 420px);
  text-align: center;
  color: #d8ecff;
  font-family: 'Courier New', monospace;
  animation: sva-fadein 0.4s ease-out;
}
.sva-overlay-card img {
  max-width: 100%;
  max-height: 50vh;
  border-radius: 8px;
  margin-bottom: 12px;
  border: 2px solid #3da5ff;
}

@media (max-width: 900px) {
  .sva-body { grid-template-columns: 1fr 1fr; }
  .sva-col--cta { grid-column: 1 / -1; }
}
@media (max-width: 600px) {
  .sva-body { grid-template-columns: 1fr; gap: 10px; }
}
@media (prefers-reduced-motion: reduce) {
  .sva-root, .sva-root *, .sva-overlay-card { animation: none !important; }
}
`;

const formatStuck = (s: number) =>
  `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

export default function ScamVirusAd({
  easterEggSrc = "/easter-egg.png",
  easterEggAlt = "Rapport de nettoyage",
}: ScamVirusAdProps) {
  const [scan, setScan] = useState(0);
  const [threats, setThreats] = useState(1337);
  const [stuckFor, setStuckFor] = useState(0);
  const [closePos, setClosePos] = useState({ top: 34, right: 1 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setScan((p) => {
        if (p >= 100) {
          setThreats((t) => t + Math.floor(Math.random() * 40) + 3);
          return 0;
        }
        return p + 4 + Math.random() * 9;
      });
    }, 220);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => setStuckFor((s) => s + 1), 1000);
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

      <div className="sva-root" role="complementary" aria-label="Fausse publicité">
        <div className="sva-marquee">
          <span>
            ⚠️ ALERTE SÉCURITÉ CRITIQUE ⚠️ VOTRE APPAREIL DIFFUSE VOS DONNÉES EN CE MOMENT MÊME ⚠️ TROJAN.RORO.EXE
            DÉTECTÉ EN MÉMOIRE ⚠️ NE FERMEZ SURTOUT PAS CETTE FENÊTRE ⚠️
          </span>
        </div>

        <button
          type="button"
          className="sva-close"
          style={{ top: closePos.top > 28 ? `${closePos.top}%` : 34, right: `${closePos.right}%` }}
          onMouseEnter={dodge}
          onFocus={dodge}
          onClick={dodge}
          aria-label="Fermer (risqué, dit-on)"
        >
          ✕
        </button>

        <div className="sva-body">
          <div className="sva-col">
            <div className="sva-skull" aria-hidden="true">💀</div>
            <div className="sva-alert">⚠️ SYSTÈME COMPROMIS ⚠️</div>
          </div>

          <div className="sva-col">
            <div className="sva-title">ULTRA ANTIVIRUS PRO 2006</div>
            <div className="sva-scanbox">
              <div className="sva-scanrow">
                <span>Analyse en cours…</span>
                <span>{Math.min(100, Math.round(scan))}%</span>
              </div>
              <div className="sva-scanbar">
                <div className="sva-scanfill" style={{ width: `${Math.min(100, scan)}%` }} />
              </div>
              <div className="sva-threats">☣ {threats.toLocaleString("fr-FR")} menaces détectées</div>
              <div className="sva-scanrow" style={{ marginTop: "6px", marginBottom: 0 }}>
                <span>Temps bloqué ici</span>
                <span>{formatStuck(stuckFor)}</span>
              </div>
            </div>
          </div>

          <div className="sva-col sva-col--cta">
            <button type="button" className="sva-cta" onClick={() => setOpen(true)}>
              🛡️ NETTOYER MON APPAREIL 🛡️
            </button>
            <div className="sva-disclaimer">
              Aucun virus n&apos;a jamais existé. Trojan.Roro.exe est en réalité une photo de Romain, pas franchement
              dangereuse mais pas franchement rassurante non plus. Ceci est une fausse pub, évidemment.
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="sva-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={easterEggAlt}>
          <div className="sva-overlay-card">
            <img src={easterEggSrc} alt={easterEggAlt} />
            <div style={{ fontWeight: 900, color: "#8fffb0" }}>✅ ANALYSE TERMINÉE — 0 VIRUS RÉEL TROUVÉ</div>
            <div style={{ fontSize: "12px", opacity: 0.75, marginTop: "6px" }}>
              (Le seul vrai danger ici, c&apos;était cette pub.)
            </div>
          </div>
        </div>
      )}
    </>
  );
}
