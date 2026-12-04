"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type ScamVirusAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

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
            <Image src={easterEggSrc} alt={easterEggAlt} width={2139} height={2880} priority />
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
