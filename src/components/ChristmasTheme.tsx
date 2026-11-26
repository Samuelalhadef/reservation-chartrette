'use client';

import { useEffect, useMemo, useState } from 'react';
import { isChristmasPeriod } from '@/lib/seasonalTheme';

const SNOW_PREF_KEY = 'noel-neige';
const BULB_COLORS = ['#dc2626', '#facc15', '#16a34a', '#2563eb', '#f97316'];

/**
 * Décor de Noël (guirlande + neige), affiché seulement pendant la période
 * définie dans lib/seasonalTheme. La date est évaluée côté navigateur : les
 * pages pré-rendues au build ne figent donc pas l'état du thème.
 * Aperçu hors période : ajouter ?noel=1 à l'URL.
 */
export default function ChristmasTheme() {
  const [active, setActive] = useState(false);
  const [snow, setSnow] = useState(true);

  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get('noel') === '1';
    if (!forced && !isChristmasPeriod()) return;
    setActive(true);
    setSnow(localStorage.getItem(SNOW_PREF_KEY) !== 'off');
  }, []);

  const flakes = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => ({
        left: (i * 37) % 100,
        size: 4 + ((i * 7) % 6),
        duration: 9 + ((i * 13) % 10),
        delay: -((i * 11) % 18),
        drift: ((i % 5) - 2) * 15,
        opacity: 0.5 + ((i * 3) % 5) / 10,
      })),
    []
  );

  if (!active) return null;

  const toggleSnow = () => {
    const next = !snow;
    setSnow(next);
    localStorage.setItem(SNOW_PREF_KEY, next ? 'on' : 'off');
  };

  return (
    <>
      {/* Guirlande lumineuse */}
      <div className="noel-garland" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className="noel-bulb"
            style={{
              backgroundColor: BULB_COLORS[i % BULB_COLORS.length],
              color: BULB_COLORS[i % BULB_COLORS.length],
              animationDelay: `${(i % 4) * 0.4}s`,
            }}
          />
        ))}
      </div>

      {/* Neige */}
      {snow && (
        <div className="noel-snow" aria-hidden="true">
          {flakes.map((f, i) => (
            <span
              key={i}
              className="noel-flake"
              style={
                {
                  left: `${f.left}%`,
                  width: f.size,
                  height: f.size,
                  opacity: f.opacity,
                  animationDuration: `${f.duration}s`,
                  animationDelay: `${f.delay}s`,
                  '--noel-drift': `${f.drift}px`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={toggleSnow}
        className="fixed bottom-4 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-lg shadow-md ring-1 ring-slate-200 backdrop-blur hover:bg-white dark:bg-primary-800/90 dark:ring-primary-700"
        title={snow ? 'Arrêter la neige' : 'Faire tomber la neige'}
        aria-label={snow ? 'Arrêter la neige' : 'Faire tomber la neige'}
        aria-pressed={snow}
      >
        <span aria-hidden="true">{snow ? '❄️' : '🎄'}</span>
      </button>
    </>
  );
}
