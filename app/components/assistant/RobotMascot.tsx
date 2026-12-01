/**
 * Inline version of /images/assistant/robot.svg.
 * Inlined because an SVG loaded via <img> cannot load its own external
 * <image href="/images/logo-icon.png">; inline SVG can.
 */
export default function RobotMascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 190 250" className={className} aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="dr-w" cx=".35" cy=".3" r=".9">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#eef0f2" />
          <stop offset="1" stopColor="#b9bec4" />
        </radialGradient>
        <radialGradient id="dr-v" cx=".4" cy=".3" r=".9">
          <stop offset="0" stopColor="#3b4450" />
          <stop offset="1" stopColor="#0f1419" />
        </radialGradient>
        <linearGradient id="dr-gold" x1="0" x2="1">
          <stop offset="0" stopColor="#E0A93A" />
          <stop offset="1" stopColor="#b47d14" />
        </linearGradient>
      </defs>
      <ellipse cx="95" cy="240" rx="48" ry="7" fill="rgba(0,0,0,.15)" />
      <line x1="52" y1="38" x2="44" y2="10" stroke="#c9cdd2" strokeWidth="4" strokeLinecap="round" />
      <line x1="138" y1="38" x2="146" y2="10" stroke="#c9cdd2" strokeWidth="4" strokeLinecap="round" />
      <circle cx="44" cy="9" r="6" fill="url(#dr-gold)" />
      <circle cx="146" cy="9" r="6" fill="url(#dr-gold)" />
      <rect x="30" y="28" width="130" height="92" rx="44" fill="url(#dr-w)" stroke="#d5d9de" strokeWidth="1.5" />
      <rect x="24" y="62" width="12" height="28" rx="6" fill="url(#dr-gold)" />
      <rect x="154" y="62" width="12" height="28" rx="6" fill="url(#dr-gold)" />
      <rect x="44" y="44" width="102" height="62" rx="30" fill="url(#dr-v)" />
      <path d="M56 56 q20 -8 44 -6" stroke="#fff" strokeOpacity=".18" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="74" cy="74" rx="8" ry="9" fill="#3BE37A" />
      <path d="M108 75 q8 -7 16 0" stroke="#3BE37A" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M80 90 q15 10 30 0" stroke="#3BE37A" strokeWidth="5" fill="none" strokeLinecap="round" />
      <rect x="80" y="118" width="30" height="10" rx="4" fill="#c9cdd2" />
      <path d="M52 140 q43 -22 86 0 l-6 70 q-37 22 -74 0 z" fill="url(#dr-w)" stroke="#d5d9de" strokeWidth="1.5" />
      <circle cx="95" cy="168" r="23" fill="#fff" stroke="url(#dr-gold)" strokeWidth="3" />
      <image href="/images/logo-icon-160.png" x="77" y="150" width="36" height="36" />
      <path d="M52 146 q-22 18 -20 52" stroke="url(#dr-w)" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M138 146 q24 -10 30 -44" stroke="url(#dr-w)" strokeWidth="15" fill="none" strokeLinecap="round" />
      <circle cx="32" cy="200" r="9" fill="#e6e9ec" stroke="#cfd3d8" />
      <circle cx="168" cy="100" r="9" fill="#e6e9ec" stroke="#cfd3d8" />
      <ellipse cx="95" cy="222" rx="30" ry="7" fill="url(#dr-gold)" opacity=".85" />
    </svg>
  );
}
