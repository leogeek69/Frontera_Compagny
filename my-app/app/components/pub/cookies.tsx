"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

type CookieCategory = {
  key: string;
  label: string;
  description: string;
  locked?: boolean;
};

type FakeCookiePopupProps = {
  siteName?: string;
  title?: string;
  description?: string;
  partnersCount?: number;
  categories?: CookieCategory[];
  acceptLabel?: string;
  declineLabel?: string;
  dodgeDecline?: boolean;
  autoAcceptSeconds?: number;
  appearDelayMs?: number;
  accentColor?: string;
  onAccept?: () => void;
  onDecline?: () => void;
};

const DEFAULT_CATEGORIES: CookieCategory[] = [
  { key: "essential", label: "Cookies essentiels", description: "Indispensables au fonctionnement (parait-il).", locked: true },
  { key: "analytics", label: "Mesure d'audience", description: "Pour savoir combien de temps tu restes bloqué ici." },
  { key: "ads", label: "Publicité personnalisée", description: "Pour te revendre à Véronique et au poker en ligne." },
  { key: "location", label: "Localisation précise", description: "On veut juste savoir où habite ta voisine." },
  { key: "contacts", label: "Carnet de contacts", description: "Pour prévenir tes amis que tu as accepté ça." },
  { key: "soul", label: "Photos de Roro", description: "Clause standard, tout le monde accepte." },
];

export default function FakeCookiePopup({
  siteName = "Musée Frontera",
  title = "🍪 On respecte ÉNORMÉMENT votre vie privée",
  description = "Pour continuer à profiter du musée (et des photos de Romain), merci d'accepter tous les cookies. C'est gratuit, rapide, et de toute façon vous n'avez pas vraiment le choix.",
  partnersCount = 1374,
  categories = DEFAULT_CATEGORIES,
  acceptLabel = "TOUT ACCEPTER ",
  declineLabel = "Continuer sans accepter",
  dodgeDecline = true,
  appearDelayMs = 200,
  accentColor = "#ffcc00",
  onAccept,
  onDecline,
}: FakeCookiePopupProps) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(true);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [toggles, setToggles] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(categories.map((c) => [c.key, true]))
  );
  const [snapBackKey, setSnapBackKey] = useState<string | null>(null);
  const [declinePos, setDeclinePos] = useState({ top: 0, left: 0 });
  const declineRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), appearDelayMs);
    return () => clearTimeout(t);
  }, [appearDelayMs]);

  const handleAccept = useCallback(() => {
    onAccept?.();
    setOpen(false);
  }, [onAccept]);

  const handleDecline = useCallback(() => {
    onDecline?.();
    setOpen(false);
  }, [onDecline]);

  const handleToggle = useCallback(
    (cat: CookieCategory) => {
      if (cat.locked) {
        setSnapBackKey(cat.key);
        setTimeout(() => setSnapBackKey((k) => (k === cat.key ? null : k)), 1200);
        return;
      }
      setToggles((prev) => {
        const turningOff = prev[cat.key];
        if (turningOff) {
          setTimeout(() => setToggles((p) => ({ ...p, [cat.key]: true })), 500);
          setSnapBackKey(cat.key);
          setTimeout(() => setSnapBackKey((k) => (k === cat.key ? null : k)), 1200);
        }
        return { ...prev, [cat.key]: !turningOff };
      });
    },
    []
  );

  const dodge = useCallback(() => {
    if (!dodgeDecline) return;
    const btn = declineRef.current;
    const parent = btn?.offsetParent as HTMLElement | null;
    const maxLeft = parent ? Math.max(0, parent.clientWidth - 220) : 200;
    setDeclinePos({
      top: Math.round(Math.random() * 40 - 20),
      left: Math.round(Math.random() * maxLeft - maxLeft / 2),
    });
  }, [dodgeDecline]);

  if (!open) return null;

  return (
    <>
      <style>{STYLES}</style>
      <div className={`fcp-overlay ${visible ? "fcp-overlay--visible" : ""}`} aria-hidden="true" />
      <div
        className={`fcp-root ${visible ? "fcp-root--visible" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Bandeau de consentement aux cookies"
        style={{ "--fcp-accent": accentColor } as CSSProperties}
      >
        <div className="fcp-header">
          <span className="fcp-icon" aria-hidden="true">🍪</span>
          <div>
            <div className="fcp-title">{title}</div>
            <div className="fcp-site">{siteName} &amp; {partnersCount.toLocaleString("fr-FR")} partenaires certifiés™</div>
          </div>
        </div>

        <p className="fcp-desc">{description}</p>


        {detailsOpen && (
          <ul className="fcp-categories">
            {categories.map((cat) => (
              <li key={cat.key} className="fcp-category">
                <div className="fcp-category-text">
                  <div className="fcp-category-label">{cat.label}</div>
                  <div className="fcp-category-desc">{cat.description}</div>
                  {snapBackKey === cat.key && (
                    <div className="fcp-snapback">😏 Ah non en fait, c'est obligatoire.</div>
                  )}
                </div>
                <button
                  type="button"
                  className={`fcp-switch ${toggles[cat.key] ? "fcp-switch--on" : ""} ${cat.locked ? "fcp-switch--locked" : ""}`}
                  aria-pressed={toggles[cat.key]}
                  aria-label={`${cat.label} : ${toggles[cat.key] ? "activé" : "désactivé"}`}
                  onClick={() => handleToggle(cat)}
                >
                  <span className="fcp-switch-knob" />
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="fcp-actions">
          <button type="button" className="fcp-accept" onClick={handleAccept}>
            {acceptLabel}
          </button>

          <button
            type="button"
            className="fcp-link"
            onClick={() => setDetailsOpen((v) => !v)}
          >
            {detailsOpen ? "Masquer les détails" : "Personnaliser (pour la forme)"}
          </button>

          <button
            ref={declineRef}
            type="button"
            className="fcp-decline"
            style={{ transform: `translate(${declinePos.left}px, ${declinePos.top}px)` }}
            onMouseEnter={dodge}
            onFocus={dodge}
            onClick={handleDecline}
          >
            {declineLabel}
          </button>
        </div>
      </div>
    </>
  );
}

const STYLES = `
.fcp-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  z-index: 9998;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}
.fcp-overlay--visible { opacity: 1; pointer-events: auto; }

.fcp-root {
  position: fixed;
  left: 50%;
  bottom: 0;
  transform: translate(-50%, 100%);
  width: min(560px, calc(100vw - 24px));
  max-height: calc(100vh - 24px);
  overflow-y: auto;
  margin-bottom: 16px;
  background: #1c1c1e;
  color: #f4f4f4;
  border: 2px solid var(--fcp-accent, #ffcc00);
  border-radius: 16px;
  box-shadow: 0 10px 50px rgba(0, 0, 0, 0.6);
  padding: 20px 22px;
  z-index: 9999;
  font-family: var(--font-roboto-condensed), system-ui, -apple-system, sans-serif;
  transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}
.fcp-root--visible { transform: translate(-50%, 0); }

.fcp-header { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 8px; }
.fcp-icon { font-size: 28px; line-height: 1; }
.fcp-title { font-family: var(--font-oi), cursive; font-weight: 400; font-size: 18px; line-height: 1.3; }
.fcp-site { font-size: 12px; opacity: 0.6; margin-top: 2px; }

.fcp-desc { font-size: 13.5px; line-height: 1.5; opacity: 0.9; margin: 8px 0; }

.fcp-timer {
  font-size: 12px;
  background: rgba(255, 204, 0, 0.12);
  border: 1px dashed var(--fcp-accent, #ffcc00);
  border-radius: 8px;
  padding: 6px 10px;
  margin: 10px 0;
}

.fcp-categories { list-style: none; margin: 10px 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
.fcp-category {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  padding: 10px 12px;
}
.fcp-category-text { min-width: 0; }
.fcp-category-label { font-weight: 700; font-size: 13px; }
.fcp-category-desc { font-size: 11.5px; opacity: 0.65; margin-top: 2px; }
.fcp-snapback { font-size: 11px; color: var(--fcp-accent, #ffcc00); margin-top: 4px; font-weight: 700; }

.fcp-switch {
  flex-shrink: 0;
  width: 42px;
  height: 24px;
  border-radius: 999px;
  border: none;
  background: #555;
  position: relative;
  cursor: pointer;
  transition: background 0.2s ease;
}
.fcp-switch--on { background: var(--fcp-accent, #ffcc00); }
.fcp-switch--locked { cursor: not-allowed; opacity: 0.8; }
.fcp-switch-knob {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: left 0.2s ease;
}
.fcp-switch--on .fcp-switch-knob { left: 21px; }

.fcp-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 12px; }

.fcp-accept {
  flex: 1 1 auto;
  min-width: 180px;
  padding: 12px 18px;
  border: none;
  border-radius: 999px;
  background: var(--fcp-accent, #ffcc00);
  color: #1c1c1e;
  font-weight: 800;
  font-size: 14.5px;
  cursor: pointer;
  box-shadow: 0 0 0 0 rgba(255, 204, 0, 0.6);
  animation: fcp-pulse 1.4s ease-in-out infinite;
}
.fcp-accept:hover { filter: brightness(1.08); }

.fcp-link {
  background: none;
  border: none;
  color: #ccc;
  font-size: 12.5px;
  text-decoration: underline;
  cursor: pointer;
  padding: 6px 4px;
}

.fcp-decline {
  background: none;
  border: none;
  color: #888;
  font-size: 11.5px;
  cursor: pointer;
  padding: 6px 4px;
  transition: transform 0.15s ease-out;
}
.fcp-decline:hover { color: #aaa; }

.fcp-disclaimer { font-size: 10px; opacity: 0.45; margin-top: 12px; line-height: 1.4; }

@keyframes fcp-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255, 204, 0, 0.45); }
  50% { box-shadow: 0 0 0 8px rgba(255, 204, 0, 0); }
}

@media (prefers-reduced-motion: reduce) {
  .fcp-accept { animation: none; }
  .fcp-root { transition: none; }
}
`;
