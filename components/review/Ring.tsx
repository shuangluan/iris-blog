const SPECS = {
  wide: { w: 1200, h: 640, rx: 560, ry: 290, frx: 520, fry: 252, fs: 30 },
  tall: { w: 600, h: 760, rx: 276, ry: 360, frx: 244, fry: 326, fs: 26 }
} as const;

export function Ring({ text, variant }: { text: string; variant: "wide" | "tall" }) {
  const spec = SPECS[variant];
  const cx = spec.w / 2;
  const cy = spec.h / 2;
  const circ =
    Math.PI *
    (3 * (spec.rx + spec.ry) - Math.sqrt((3 * spec.rx + spec.ry) * (spec.rx + 3 * spec.ry)));
  const arc = `M${cx - spec.rx} ${cy}a${spec.rx} ${spec.ry} 0 1 1 ${2 * spec.rx} 0a${spec.rx} ${spec.ry} 0 1 1 ${-2 * spec.rx} 0`;
  const id = `rev-ring-${variant}`;
  return (
    <svg viewBox={`0 0 ${spec.w} ${spec.h}`} className="rev-oval-svg" aria-hidden="true">
      <defs>
        <path id={id} d={`${arc}${arc}`} />
      </defs>
      <ellipse cx={cx} cy={cy} rx={spec.frx} ry={spec.fry} fill="var(--rev-ink)" />
      <text fontSize={spec.fs} className="rev-ring-text">
        <textPath href={`#${id}`} textLength={circ} lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
    </svg>
  );
}
