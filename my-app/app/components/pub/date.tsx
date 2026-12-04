"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";

type ScamDatingAdProps = {
  easterEggSrc?: string;
  easterEggAlt?: string;
};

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
  easterEggSrc = "/kawai.png",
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
            💘 {singles} CÉLIBATAIRES À MOINS DE 5 KM DE CHEZ TOI 💘 INSCRIPTION 100% GRATUITE* 💘 VÉRONIQUE T&apos;A
            ENVOYÉ UN CLIN D&apos;ŒIL 😉 💘 TA VOISINE EST PEUT-ÊTRE INSCRITE 💘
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
            <div className="sda-title">CÉLIB&apos;LOVE 3000 💋</div>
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
              *Gratuit pendant 0 seconde puis 89,99 €/semaine. Véronique n&apos;existe pas. Elle n&apos;a jamais existé. Ceci
              est une fausse pub, évidemment.
            </div>
          </div>
        </div>
      </div>

      {open && (
        <div className="sda-overlay" onClick={() => setOpen(false)} role="dialog" aria-modal="true" aria-label={easterEggAlt}>
          <Image src={easterEggSrc} alt={easterEggAlt} width={1024} height={1024} priority />
        </div>
      )}
    </>
  );
}