type LogoMarkProps = {
  className?: string;
  inverted?: boolean;
};

export function LogoMark({ className, inverted = false }: LogoMarkProps) {
  const ink = inverted ? "#f2ecdf" : "#191612";
  const ground = inverted ? "#191612" : "#f2ecdf";

  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 108 88"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill={ink}>
        <path d="M36 84V61.5c0-21 12-34 30-34 16.8 0 28.6 10.7 30.6 26.5l.4 5.2 7.2 5.1-7.2 4.2V84H36Z" />
        <path
          d="M10 84V62.7C10 43.2 21.8 30.5 39 30.5c15.1 0 25.3 9 27.6 22.9l.4 5 7 5-7 4.1V84H10Z"
          stroke={ground}
          strokeWidth="3.4"
        />
      </g>
      <g>
        <g transform="translate(38 48)">
          <Gear spokes={8} radius={13.5} color="#0a91cf" hole={ground} />
        </g>
        <g transform="translate(68 53)">
          <Gear spokes={8} radius={11.4} color="#b81f2c" hole={ground} />
        </g>
      </g>
    </svg>
  );
}

function Gear({
  spokes,
  radius,
  color,
  hole,
}: {
  spokes: number;
  radius: number;
  color: string;
  hole: string;
}) {
  const teeth = Array.from({ length: spokes }, (_, index) => index * (360 / spokes));
  return (
    <g>
      {teeth.map((angle) => (
        <rect
          key={angle}
          fill={color}
          height={radius * 0.34}
          rx="1.2"
          transform={`rotate(${angle})`}
          width={radius * 0.26}
          x={-radius * 0.13}
          y={-radius - radius * 0.18}
        />
      ))}
      <circle fill={color} r={radius * 0.9} />
      <circle fill={hole} r={radius * 0.4} />
    </g>
  );
}

export function Wordmark({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`wordmark${inverted ? " wordmark--inverted" : ""}`}>
      <span className="wordmark__iedc">
        IEDC <span className="wordmark__at">@</span>
      </span>
      <span className="wordmark__bar">SAINTGITS</span>
    </span>
  );
}

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <span className={`brand${inverted ? " brand--inverted" : ""}`}>
      <LogoMark className="brand__mark" inverted={inverted} />
      <Wordmark inverted={inverted} />
    </span>
  );
}
