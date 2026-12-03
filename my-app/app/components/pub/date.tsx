"use client";

import { useCallback, useEffect, useState } from "react";

type ScamDatingAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

const STYLES = `
@keyframes sda-blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes sda-rainbow {
  0% { border-color: #ff0080; box-shadow: 0 0 25px #ff0080; }
  25% { border-color: #ff4d4d; box-shadow: 0 0 25px #ff4d4d; }
  50% { border-color: #ffea00; box-shadow: 0 0 25px #ffea00; }
  75% { border-color: #c800ff; box-shadow: 0 0 25px #c800ff; }
  100% { border-color: #ff0080; box-shadow: 0 0 25px #ff0080; }
}
@keyframes sda-flash { 0%, 100% { background: #4a0026; } 50% { background: #7a0042; } }
@keyframes sda-shake {
  0%, 100% { transform: translateX(0) rotate(0); }
  25% { transform: translateX(-4px) rotate(-1deg); }
  75% { transform: translateX(4px) rotate(1deg); }
}
@keyframes sda-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.06); } }
@keyframes sda-heartbeat { 0%, 100% { transform: scale(1); } 15% { transform: scale(1.3); } 30% { transform: scale(1); } 45% { transform: scale(1.2); } }
@keyframes sda-float { 0% { transform: translateY(0) rotate(0); opacity: 1; } 100% { transform: translateY(-120px) rotate(25deg); opacity: 0; } }
@keyframes sda-marquee { from { transform: translateX(0); } to { transform: translateX(-100%); } }
@keyframes sda-pink {
  0% { color: #ff66c4; text-shadow: 0 0 10px #ff0080; }
  50% { color: #ffd1ec; text-shadow: 0 0 20px #ff66c4; }
  100% { color: #ff66c4; text-shadow: 0 0 10px #ff0080; }
}
@keyframes sda-dots { 0%, 20% { opacity: 0.2; } 50% { opacity: 1; } 100% { opacity: 0.2; } }
@keyframes sda-ring { 0% { box-shadow: 0 0 0 0 rgba(0,255,68,0.8); } 100% { box-shadow: 0 0 0 10px rgba(0,255,68,0); } }
@keyframes sda-fadein { from { opacity: 0; transform: scale(0.6) rotate(-8deg); } to { opacity: 1; transform: scale(1) rotate(0); } }

.sda-root {
  position: relative;
  width: 100%;
  box-sizing: border-box;
  border-top: 6px dashed #ff0080;
  border-bottom: 6px dashed #ff0080;
  font-family: 'Comic Sans MS', 'Comic Sans', Impact, sans-serif;
  color: #fff;
  text-align: center;
  overflow: hidden;
  user-select: none;
  animation: sda-rainbow 1.2s linear infinite, sda-flash 0.8s steps(2) infinite;
}
.sda-root *, .sda-root *::before, .sda-root *::after { box-sizing: border-box; }

.sda-marquee {
  background: #ff0080;
  color: #fff;
  font-weight: 900;
  font-size: clamp(11px, 1.4vw, 15px);
  padding: 4px 0;
  white-space: nowrap;
  overflow: hidden;
}
.sda-marquee span {
  display: inline-block;
  padding-left: 100%;
  animation: sda-marquee 14s linear infinite;
}

.sda-hearts { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }
.sda-hearts span { position: absolute; bottom: -20px; font-size: 22px; animation: sda-float 3s linear infinite; }

.sda-body {
  position: relative;
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  align-items: center;
  gap: clamp(10px, 2vw, 32px);
  padding: clamp(12px, 2vw, 22px) clamp(14px, 3vw, 48px);
  max-width: 1400px;
  margin: 0 auto;
}

.sda-col { display: flex; flex-direction: column; align-items: center; gap: 6px; min-width: 0; }

.sda-small { font-size: clamp(11px, 1.2vw, 14px); }
.sda-alert { font-size: clamp(12px, 1.3vw, 16px); font-weight: 700; animation: sda-blink 1s steps(1) infinite; }

.sda-title {
  font-size: clamp(22px, 3vw, 42px);
  font-weight: 900;
  line-height: 1.05;
  margin: 2px 0;
  animation: sda-pink 0.9s ease-in-out infinite, sda-shake 0.35s linear infinite;
}

.sda-profile {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid #ff66c4;
  border-radius: 16px;
  padding: 10px 14px;
  width: 100%;
  max-width: 380px;
  text-align: left;
}

.sda-avatar {
  position: relative;
  flex-shrink: 0;
  width: clamp(56px, 6vw, 76px);
  height: clamp(56px, 6vw, 76px);
  border-radius: 50%;
  border: 3px solid #ff66c4;
  background: radial-gradient(circle, #ffb3dd 0%, #ff0080 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(30px, 3.4vw, 42px);
}
.sda-avatar-inner { filter: blur(1.5px); }
.sda-online {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #00ff44;
  border: 2px solid #fff;
  animation: sda-ring 1s ease-out infinite;
}

.sda-name { font-size: clamp(16px, 1.8vw, 22px); font-weight: 900; }
.sda-distance { color: #ffea00; font-weight: 900; }
.sda-behind { color: #ff3b3b; font-weight: 900; animation: sda-blink 0.4s steps(1) infinite; }

.sda-bubble {
  background: #fff;
  color: #222;
  border-radius: 16px 16px 16px 4px;
  padding: 8px 12px;
  font-size: clamp(12px, 1.3vw, 15px);
  max-width: 380px;
  width: 100%;
  text-align: left;
  font-family: system-ui, sans-serif;
}
.sda-typing span { display: inline-block; animation: sda-dots 1.2s infinite; font-weight: 900; }
.sda-typing span:nth-child(2) { animation-delay: 0.2s; }
.sda-typing span:nth-child(3) { animation-delay: 0.4s; }

.sda-badge {
  display: inline-block;
  min-width: 22px;
  padding: 1px 6px;
  border-radius: 11px;
  background: #ff3b3b;
  color: #fff;
  font-weight: 900;
  animation: sda-heartbeat 1.2s ease-in-out infinite;
}

.sda-cta {
  width: 100%;
  max-width: 360px;
  padding: clamp(12px, 1.4vw, 18px) 10px;
  border: 4px solid #fff;
  border-radius: 999px;
  background: linear-gradient(180deg, #ff4da6 0%, #d10068 100%);
  color: #fff;
  font-size: clamp(17px, 1.9vw, 24px);
  font-weight: 900;
  font-family: inherit;
  text-shadow: 2px 2px 0 #66002f;
  cursor: pointer;
  animation: sda-pulse 0.6s ease-in-out infinite;
}
.sda-cta:hover { filter: brightness(1.2); }

.sda-disclaimer { font-size: clamp(9px, 0.9vw, 11px); opacity: 0.55; line-height: 1.3; margin-top: 6px; max-width: 360px; }

.sda-close {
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

.sda-overlay {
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
.sda-overlay img {
  max-width: 90vw;
  max-height: 85vh;
  border-radius: 12px;
  border: 6px solid #ff66c4;
  box-shadow: 0 0 60px #ff0080;
  animation: sda-fadein 0.4s ease-out;
}

@media (max-width: 900px) {
  .sda-body { grid-template-columns: 1fr 1fr; }
  .sda-col--cta { grid-column: 1 / -1; }
}

@media (max-width: 600px) {
  .sda-body { grid-template-columns: 1fr; gap: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .sda-root, .sda-root *, .sda-overlay img { animation: none !important; }
  .sda-hearts { display: none; }
}
`;

const MESSAGES = [
  "Salut toi 😊 t'es dispo pour discuter ?",
  "Je t'ai vu passer tout à l'heure 👀",
  "Pourquoi tu réponds pas ?? 🥺",
  "Clique juste sur le bouton stp 🙏",
  "J'ai besoin de tes coordonnées bancaires pour mon billet d'avion ✈️",
];

const HEARTS = [
  { left: "5%", delay: "0s" },
  { left: "18%", delay: "1.2s" },
  { left: "33%", delay: "0.6s" },
  { left: "52%", delay: "2s" },
  { left: "68%", delay: "0.3s" },
  { left: "82%", delay: "1.6s" },
  { left: "94%", delay: "0.9s" },
];

export default function ScamDatingAd({
  easterEggSrc = "/easter-egg.png",
  easterEggAlt = "Easter egg",
}: ScamDatingAdProps) {
  const [distance, setDistance] = useState(5);
  const [unread, setUnread] = useState(3);
  const [singles, setSingles] = useState(17);
  const [msgIndex, setMsgIndex] = useState(0);
  const [typing, setTyping] = useState(true);
  const [closePos, setClosePos] = useState({ top: 34, right: 1 });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setDistance((d) => (d <= 0.15 ? 5 : Math.max(0.1, +(d - 0.1 - Math.random() * 0.15).toFixed(1))));
      setSingles((s) => s + (Math.random() < 0.3 ? 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setTyping(true);
      setTimeout(() => {
        setTyping(false);
        setMsgIndex((i) => (i + 1) % MESSAGES.length);
        setUnread((u) => u + 1);
      }, 1500);
    }, 4500);
    const first = setTimeout(() => setTyping(false), 1500);
    return () => {
      clearInterval(id);
      clearTimeout(first);
    };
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

  const isBehind = distance <= 0.3;

  return (
    <>
      <style>{STYLES}</style>

      <div className="sda-root" role="complementary" aria-label="Fausse publicité">
        <div className="sda-hearts" aria-hidden="true">
          {HEARTS.map((h) => (
            <span key={h.left} style={{ left: h.left, animationDelay: h.delay }}>
              💖
            </span>
          ))}
        </div>

        <div className="sda-marquee">
          <span>
            💘 {singles} CÉLIBATAIRES À MOINS DE 5 KM DE CHEZ TOI 💘 INSCRIPTION 100% GRATUITE* 💘 VÉRONIQUE T'A
            ENVOYÉ UN CLIN D'ŒIL 😉 💘 TA VOISINE EST PEUT-ÊTRE INSCRITE 💘
          </span>
        </div>

        <button
          type="button"
          className="sda-close"
          style={{ top: closePos.top > 28 ? `${closePos.top}%` : 34, right: `${closePos.right}%` }}
          onMouseEnter={dodge}
          onFocus={dodge}
          onClick={dodge}
          aria-label="Fermer (elle sera triste)"
        >
          ✕
        </button>

        <div className="sda-body">
          <div className="sda-col">
            <div className="sda-alert">🔔 NOUVELLE RENCONTRE !!! 🔔</div>
            <div className="sda-title">CÉLIB'LOVE 3000 💋</div>
            <div className="sda-small">
              Le site n°1 des rencontres <b style={{ color: "#ffea00" }}>près de chez toi</b> (selon nous)
            </div>
          </div>

          <div className="sda-col">
            <div className="sda-profile">
              <div className="sda-avatar">
                <span className="sda-avatar-inner">👩‍🦰</span>
                <span className="sda-online" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="sda-name">Véronique, 47 ans</div>
                <div className="sda-small">
                  📍{" "}
                  {isBehind ? (
                    <span className="sda-behind">ELLE EST DERRIÈRE TOI 😳</span>
                  ) : (
                    <>
                      à <span className="sda-distance">{distance.toFixed(1).replace(".", ",")} km</span> de chez toi
                    </>
                  )}
                </div>
                <div className="sda-small" style={{ color: "#00ff44" }}>
                  ● En ligne maintenant
                </div>
              </div>
            </div>

            <div className="sda-bubble">
              {typing ? (
                <span className="sda-typing">
                  Véronique écrit <span>.</span>
                  <span>.</span>
                  <span>.</span>
                </span>
              ) : (
                MESSAGES[msgIndex]
              )}
            </div>
          </div>

          <div className="sda-col sda-col--cta">
            <div className="sda-small">
              📩 Tu as <span className="sda-badge">{unread}</span> messages non lus
            </div>
            <button type="button" className="sda-cta" onClick={() => setOpen(true)}>
              💌 RÉPONDRE À VÉRONIQUE 💌
            </button>
            <div className="sda-disclaimer">
              *Gratuit pendant 0 seconde puis 89,99 €/semaine. Véronique n'existe pas. Elle n'a jamais existé. Ceci
              est une fausse pub, évidemment.
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="sda-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={easterEggAlt}>
          <img src={easterEggSrc} alt={easterEggAlt} />
        </div>
      )}
    </>
  );
}