// The same stars on every visit, so the page never shifts. A few of them twinkle.
const stars = (() => {
  let seed = 20;
  const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 70 }, (_, i) => ({ x: next() * 100, y: next() * 100, r: 0.6 + next() * 1.3, o: 0.35 + next() * 0.6, twinkle: i % 9 === 0, big: i % 14 === 0 }));
})();

export function Stars({ className = "" }: { className?: string }) {
  return (
    <svg className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} aria-hidden="true">
      {stars.map((s, i) =>
        s.big ? (
          <svg key={i} x={`${s.x.toFixed(2)}%`} y={`${s.y.toFixed(2)}%`} overflow="visible">
            <path d="M0-9Q1.3-1.3 9 0 1.3 1.3 0 9-1.3 1.3-9 0-1.3-1.3 0-9z" fill="#fbe3a6" className="twinkle" style={{ animationDelay: `${(i % 5) * 0.8}s` }} />
          </svg>
        ) : (
          <circle key={i} cx={`${s.x.toFixed(2)}%`} cy={`${s.y.toFixed(2)}%`} r={s.r.toFixed(2)} fill="#fff3cf" opacity={s.o.toFixed(2)} className={s.twinkle ? "twinkle" : undefined} style={s.twinkle ? { animationDelay: `${(i % 7) * 0.6}s` } : undefined} />
        ),
      )}
    </svg>
  );
}
