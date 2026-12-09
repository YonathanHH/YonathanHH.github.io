import { useEffect, useState } from 'react';
import {
  DOOMSDAY_TARGET,
  isDoomsdayUnlocked,
  onDoomsdayChange,
  setDoomsdayUnlocked,
} from '../lib/doomsday';
import './DoomsdayCountdown.css';

type Remaining = {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  expired: boolean;
};

const ZERO: Remaining = { days: '00', hours: '00', minutes: '00', seconds: '00', expired: true };

const UNITS = [
  ['DAYS', 'days'],
  ['HOURS', 'hours'],
  ['MINUTES', 'minutes'],
  ['SECONDS', 'seconds'],
] as const;

/** Always two digits, so a card cannot change width when 10 becomes 09. */
function pad(value: number): string {
  return String(Math.max(0, value)).padStart(2, '0');
}

function remainingUntil(target: number): Remaining {
  const left = Math.floor((target - Date.now()) / 1000);
  if (left <= 0) return ZERO;

  return {
    days: pad(Math.floor(left / 86400)),
    hours: pad(Math.floor((left % 86400) / 3600)),
    minutes: pad(Math.floor((left % 3600) / 60)),
    seconds: pad(left % 60),
    expired: false,
  };
}

/**
 * The band the Ask widget unlocks.
 *
 * It is not rendered at all until the flag is set, so a normal visitor never
 * sees it, and the interval starts only while it is on screen. Sealing the
 * archive clears the flag, which unmounts the section and lets the effect
 * cleanup stop the timer.
 */
export default function DoomsdayCountdown() {
  const [unlocked, setUnlocked] = useState(isDoomsdayUnlocked);
  const [remaining, setRemaining] = useState(() => remainingUntil(DOOMSDAY_TARGET.getTime()));
  const [markBroken, setMarkBroken] = useState(false);

  useEffect(() => onDoomsdayChange(() => setUnlocked(isDoomsdayUnlocked())), []);

  useEffect(() => {
    if (!unlocked) return;

    const tick = () => setRemaining(remainingUntil(DOOMSDAY_TARGET.getTime()));
    tick();

    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [unlocked]);

  if (!unlocked) return null;

  return (
    <section id="doomsday-countdown" aria-labelledby="doomsday-title" className="doomsday">
      <div className="doomsday__glow" aria-hidden="true" />

      <div className="doomsday__inner">
        <div className="doomsday__top">
          <p className="doomsday__eyebrow">LATVERIAN TEMPORAL TELEMETRY // CLASSIFIED</p>
          <button
            type="button"
            className="doomsday__seal"
            onClick={() => setDoomsdayUnlocked(false)}
          >
            [SEAL ARCHIVE]
          </button>
        </div>

        {!markBroken && (
          <img
            className="doomsday__mark"
            src="/image/doom.png"
            alt=""
            width="180"
            height="180"
            loading="lazy"
            decoding="async"
            onError={() => setMarkBroken(true)}
          />
        )}

        <h2 id="doomsday-title" className="doomsday__title">
          Doomsday Countdown
        </h2>
        <p className="doomsday__subtitle">16 December 2026 // Sovereign Arrival</p>

        <div className="doomsday__grid" role="timer" aria-label="Time until 16 December 2026">
          {UNITS.map(([label, key]) => (
            <div key={label} className="doomsday__cell">
              <span className="doomsday__value">{remaining[key]}</span>
              <span className="doomsday__label">{label}</span>
            </div>
          ))}
        </div>

        {remaining.expired && (
          <p className="doomsday__status" role="status">
            Doomsday has arrived
          </p>
        )}
      </div>
    </section>
  );
}
