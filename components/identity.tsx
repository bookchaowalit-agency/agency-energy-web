// Energy identity (DESIGN.md "Identity"): a solar site plan. The mark is a sun ring — a disc in a
// ring of rays over a horizon line. The hero art is the site seen from above: the sun's path across
// the sky, panel arrays in four plots, inverters, a cable run to a substation and the grid line out.
// Decorative only: no capacities, yields or real sites.

const rays = Array.from({ length: 12 }, (_, index) => index * 30);

export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg className={`${className} sun-mark`} viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" focusable="false">
      {rays.map((deg) => <path key={deg} d="M22 3v5" transform={`rotate(${deg} 22 19)`} className="sun-mark-ray" />)}
      <circle cx="22" cy="19" r="10.5" className="sun-mark-ring" />
      <circle cx="22" cy="19" r="7" className="sun-mark-disc" />
      <path d="M3 39h38" className="sun-mark-horizon" />
      <path d="M9 43h26" className="sun-mark-horizon sun-mark-horizon-thin" />
    </svg>
  );
}

const plots = [
  { x: 70, y: 300 },
  { x: 250, y: 300 },
  { x: 70, y: 420 },
  { x: 250, y: 420 },
];

export function HeroArt() {
  const hours = Array.from({ length: 9 }, (_, index) => index);
  return (
    <div className="sun-art" aria-hidden="true">
      <svg viewBox="0 0 600 600" role="presentation" focusable="false">
        {/* Sun path: summer and winter arcs with hour ticks, the sun at midday. */}
        <path d="M40 250 Q300 -60 560 250" className="sun-path" />
        <path d="M90 250 Q300 60 510 250" className="sun-path sun-path-low" />
        {hours.map((hour) => {
          const t = (hour + 0.5) / 9;
          const x = (1 - t) * (1 - t) * 40 + 2 * (1 - t) * t * 300 + t * t * 560;
          const y = (1 - t) * (1 - t) * 250 + 2 * (1 - t) * t * -60 + t * t * 250;
          return <circle key={hour} cx={x.toFixed(1)} cy={y.toFixed(1)} r="3" className="sun-hour" />;
        })}
        <circle cx="300" cy="96" r="58" className="sun-glow" />
        <circle cx="300" cy="96" r="40" className="sun-disc" />
        <path d="M20 250 H580" className="sun-horizon" />

        {/* Four plots of panel rows. */}
        {plots.map((plot, index) => (
          <g key={index} transform={`translate(${plot.x} ${plot.y})`}>
            <rect width="160" height="100" className="sun-plot" />
            {[0, 1, 2, 3, 4].map((row) => <path key={row} d={`M12 ${14 + row * 17} h136 l-8 10 h-136 Z`} className="sun-panel" />)}
            <text x="6" y="-8" className="sun-text">{`PLOT ${String.fromCharCode(65 + index)}`}</text>
          </g>
        ))}

        {/* Inverters, cable run, substation and the grid line out. */}
        <rect x="430" y="330" width="40" height="28" className="sun-block" />
        <rect x="430" y="450" width="40" height="28" className="sun-block" />
        <path d="M230 350 H250 M230 470 H250 M410 350 H430 M410 470 H430 M450 358 V450" className="sun-cable" />
        <path d="M470 404 H500" className="sun-cable" />
        <rect x="500" y="382" width="54" height="44" className="sun-sub" />
        <path d="M508 390 l38 28 M546 390 l-38 28" className="sun-sub-x" />
        <path d="M527 382 V300 M512 300 h30 M516 316 h22 M527 300 l-10 -30 h20 Z" className="sun-tower" />
        <path d="M527 270 C560 262 580 258 598 256" className="sun-grid" />
        <text x="430" y="320" className="sun-text">INV</text>
        <text x="500" y="446" className="sun-text">GRID</text>

        <text x="70" y="556" className="sun-text sun-text-strong">PROJECT / PERMIT / GRID</text>
        <text x="70" y="580" className="sun-text">OPERATING RISK VISIBLE</text>
      </svg>
    </div>
  );
}
