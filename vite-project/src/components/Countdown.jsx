import { useEffect, useState } from 'react';

function getRemaining(targetISO) {
  const diff = Math.max(0, new Date(targetISO).getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export function Countdown({ targetISO }) {
  const [timeLeft, setTimeLeft] = useState(() => getRemaining(targetISO));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(getRemaining(targetISO));
    }, 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="countdown" aria-label="Wedding countdown">
      {units.map((unit) => (
        <div key={unit.label} className="countdown-box">
          <span className="countdown-value">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="countdown-label">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}
