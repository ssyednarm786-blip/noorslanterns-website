const LEVELS = ["", "Gentle", "Medium", "Tricky"];

export const Difficulty = ({ level }: { level: 1 | 2 | 3 }) => (
  <span className="inline-flex items-center gap-1.5">
    <span className="flex gap-0.5" aria-hidden="true">
      {[1, 2, 3].map((n) => <img key={n} src="/images/lamp.svg" alt="" width={12} height={25} className={n <= level ? "" : "opacity-35 grayscale"} />)}
    </span>
    {LEVELS[level]}
  </span>
);
