interface PalmMascotProps {
  className?: string;
  size?: number;
  thinking?: boolean;
  animated?: boolean;
}

export function PalmMascot({
  className = '',
  size = 64,
  thinking = false,
  animated = true,
}: PalmMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${animated ? (thinking ? 'palm-thinking' : 'palm-float') : ''}`}
      aria-hidden="true"
    >
      {/* Warm desert glow circle background */}
      <circle cx="50" cy="50" r="46" fill="#F8F7F4" />
      <circle cx="50" cy="50" r="43" fill="url(#palmBgGrad)" />

      {/* Soft sand mound */}
      <ellipse cx="50" cy="83" rx="26" ry="8" fill="#C9A46C" />
      <ellipse cx="50" cy="81" rx="20" ry="5.5" fill="#E3C696" />

      {/* Curved textured palm trunk */}
      <path
        d="M46 82 C47 68, 49 54, 48 40 L54 40 C55 54, 54 68, 56 82 Z"
        fill="#7A512E"
      />
      {/* Trunk bark chevron lines */}
      <path
        d="M47.5 74 Q51 72 55 74 M48 67 Q51.5 65 54.8 67 M48.3 60 Q51.5 58 54.6 60 M48.4 53 Q51.5 51 54.3 53 M48.2 46 Q51 44 53.8 46"
        stroke="#A57749"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Swaying palm crown group */}
      <g
        style={{ transformOrigin: '51px 40px' }}
        className={animated ? (thinking ? 'palm-crown-fast' : 'palm-crown-sway') : ''}
      >
        {/* Golden Qassim date clusters hanging beneath fronds */}
        <g>
          <path d="M47 41 Q42 46 41 51" stroke="#8A6035" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="40" cy="52" r="2.6" fill="#D99B26" />
          <circle cx="44" cy="53" r="2.4" fill="#B87714" />
          <circle cx="42" cy="56" r="2.3" fill="#E5AE3A" />

          <path d="M55 41 Q60 46 61 51" stroke="#8A6035" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="62" cy="52" r="2.6" fill="#D99B26" />
          <circle cx="58" cy="53" r="2.4" fill="#B87714" />
          <circle cx="60" cy="56" r="2.3" fill="#E5AE3A" />
        </g>

        {/* Back fronds */}
        <path
          d="M51 39 C38 25, 22 24, 15 35 C25 32, 38 33, 51 39 Z"
          fill="#2D6A4F"
        />
        <path
          d="M51 39 C64 25, 80 24, 87 35 C77 32, 64 33, 51 39 Z"
          fill="#2D6A4F"
        />

        {/* Lower drooping fronds */}
        <path
          d="M51 40 C36 36, 20 42, 16 54 C27 46, 39 43, 51 40 Z"
          fill="#1B4332"
        />
        <path
          d="M51 40 C66 36, 82 42, 86 54 C75 46, 63 43, 51 40 Z"
          fill="#1B4332"
        />

        {/* Upper bright fronds */}
        <path
          d="M51 38 C42 21, 30 16, 22 21 C32 22, 42 27, 51 38 Z"
          fill="#40916C"
        />
        <path
          d="M51 38 C60 21, 72 16, 80 21 C70 22, 60 27, 51 38 Z"
          fill="#40916C"
        />

        {/* Center crown frond */}
        <path
          d="M51 38 C48 22, 49 12, 51 9 C53 12, 54 22, 51 38 Z"
          fill="#52B788"
        />

        {/* Center crown knot */}
        <circle cx="51" cy="39" r="3.4" fill="#6F4827" />
      </g>

      <defs>
        <radialGradient id="palmBgGrad" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFF7E6" />
          <stop offset="100%" stopColor="#E6EFEA" />
        </radialGradient>
      </defs>
    </svg>
  );
}
