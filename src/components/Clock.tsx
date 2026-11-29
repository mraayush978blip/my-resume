import { useEffect, useState } from 'react';

const fmt = () =>
  new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' }).format(new Date());

/** Local time in Indore — a small "a real person lives here" detail. */
export default function Clock({ className = '' }: { className?: string }) {
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 15_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className}>
      Indore <span className="tabular-nums">{t}</span> IST
    </span>
  );
}
