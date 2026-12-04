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
                    <div className="fcp-snapback">😏 Ah non en fait, c&apos;est obligatoire.</div>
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
