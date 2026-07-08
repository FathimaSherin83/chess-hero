const piecePaths = {
  king: (
    <>
      {/* Cross */}
      <rect x="58" y="6" width="4" height="18" rx="2" />
      <rect x="51" y="13" width="18" height="4" rx="2" />

      {/* Crown */}
      <path d="M38 35L50 52L60 40L70 52L82 35L88 64H32Z" />

      {/* Neck */}
      <rect x="47" y="64" width="26" height="10" rx="4" />

      {/* Body */}
      <path d="M42 74Q60 66 78 74L90 110H30Z" />

      {/* Base */}
      <rect x="26" y="108" width="68" height="8" rx="4" />
    </>
  ),

  queen: (
    <>
      <circle cx="40" cy="25" r="5" />
      <circle cx="60" cy="18" r="5" />
      <circle cx="80" cy="25" r="5" />

      <path d="M35 35L48 55L60 40L72 55L85 35L92 68H28Z" />

      <rect x="44" y="68" width="32" height="10" rx="4" />

      <path d="M40 78Q60 70 80 78L92 110H28Z" />

      <rect x="24" y="108" width="72" height="8" rx="4" />
    </>
  ),

  bishop: (
    <>
      <ellipse cx="60" cy="28" rx="16" ry="22" />

      <path
        d="M60 12L60 44"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />

      <rect
        x="46"
        y="50"
        width="28"
        height="12"
        rx="5"
      />

      <path
        d="M42 62Q60 56 78 62L90 110H30Z"
      />

      <rect
        x="25"
        y="108"
        width="70"
        height="8"
        rx="4"
      />
    </>
  ),

  knight: (
    <>
      <path
        d="
          M40 98
          L40 42
          Q40 18 64 18
          Q82 18 84 34
          Q86 48 70 54
          L82 66
          L76 78
          L84 98
          Z
        "
      />

      <circle
        cx="67"
        cy="33"
        r="3"
      />

      <rect
        x="28"
        y="98"
        width="64"
        height="10"
        rx="4"
      />
    </>
  ),

  rook: (
    <>
      <rect x="38" y="16" width="8" height="12" />
      <rect x="56" y="16" width="8" height="12" />
      <rect x="74" y="16" width="8" height="12" />

      <rect
        x="36"
        y="28"
        width="48"
        height="18"
        rx="3"
      />

      <rect
        x="44"
        y="46"
        width="32"
        height="18"
        rx="3"
      />

      <path d="M42 64L82 64L90 110H30Z" />

      <rect
        x="24"
        y="108"
        width="72"
        height="8"
        rx="4"
      />
    </>
  ),

  pawn: (
    <>
      <circle
        cx="60"
        cy="26"
        r="15"
      />

      <rect
        x="48"
        y="42"
        width="24"
        height="18"
        rx="8"
      />

      <path
        d="
          M44 60
          Q60 54
          76 60
          L86 108
          H34
          Z
        "
      />

      <rect
        x="26"
        y="108"
        width="68"
        height="8"
        rx="4"
      />
    </>
  ),
};

const ChessPiece = ({
  type = "king",
  size = 110,
  color = "#D4AF37",
  className = "",
}) => {
  return (
    <svg
      viewBox="0 0 120 120"
      width={size}
      height={size}
      className={className}
    >
      <defs>
        <linearGradient
          id="pieceGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFE082" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#A97818" />
        </linearGradient>

        <filter id="pieceGlow">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g
        fill="url(#pieceGradient)"
        stroke={color}
        strokeWidth="1"
        filter="url(#pieceGlow)"
      >
        {piecePaths[type]}
      </g>
    </svg>
  );
};

export default ChessPiece;