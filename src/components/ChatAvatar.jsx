export default function ChatAvatar({ className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role="img"
      aria-label="Amara, FTM Elite Services virtual concierge"
    >
      <defs>
        <linearGradient id="chatAvatarBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f3f32" />
          <stop offset="100%" stopColor="#1a241d" />
        </linearGradient>
        <linearGradient id="chatAvatarSkin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e3b98a" />
          <stop offset="100%" stopColor="#c99361" />
        </linearGradient>
        <linearGradient id="chatAvatarHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2418" />
          <stop offset="100%" stopColor="#1f120b" />
        </linearGradient>
      </defs>

      <circle cx="32" cy="32" r="32" fill="url(#chatAvatarBg)" />
      <circle cx="32" cy="32" r="31" fill="none" stroke="#b6903f" strokeOpacity="0.4" strokeWidth="1" />

      {/* shoulders / blouse */}
      <path d="M10 62c1-12 9-19 22-19s21 7 22 19z" fill="#b6903f" fillOpacity="0.85" />

      {/* neck */}
      <rect x="27" y="36" width="10" height="10" rx="3" fill="url(#chatAvatarSkin)" />

      {/* face */}
      <ellipse cx="32" cy="27" rx="12.5" ry="14" fill="url(#chatAvatarSkin)" />

      {/* hair back */}
      <path
        d="M18 24c-1-9 6-16 14-16s15 7 14 16c0 4-1 8-2 11-1-6-2-9-5-9-1 3-3 4-5 4-3 0-4-2-5-4-2 3-4 3-6 1-2 4-4 3-5-1-1 3-1 5-2 9-1-3-2-7-2-11z"
        fill="url(#chatAvatarHair)"
      />

      {/* hair front strands */}
      <path
        d="M20 20c1-6 5-10 12-10s11 4 12 10c-2-2-4-3-6-2-1-2-3-3-6-3s-5 1-6 3c-2-1-4 0-6 2z"
        fill="url(#chatAvatarHair)"
      />

      {/* eyes */}
      <ellipse cx="27" cy="27" rx="1.3" ry="1.6" fill="#241a12" />
      <ellipse cx="37" cy="27" rx="1.3" ry="1.6" fill="#241a12" />

      {/* soft smile */}
      <path d="M27 33c2 1.6 8 1.6 10 0" stroke="#7a4a2e" strokeWidth="1.1" fill="none" strokeLinecap="round" />

      {/* earrings, subtle gold */}
      <circle cx="20.5" cy="32" r="1.1" fill="#f4e2b8" />
      <circle cx="43.5" cy="32" r="1.1" fill="#f4e2b8" />

      {/* online indicator */}
      <circle cx="50" cy="50" r="6" fill="#1a241d" />
      <circle cx="50" cy="50" r="4.2" fill="#5fbf7a" />
    </svg>
  );
}
