export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Subtle emerald radial glow top-right */}
      <div
        className="absolute -top-32 -right-32 h-[520px] w-[520px] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(7,139,69,0.14) 0%, rgba(232,245,237,0.06) 50%, rgba(248,250,249,0) 75%)',
        }}
      />

      {/* Soft mint radial glow mid-left */}
      <div
        className="absolute top-[38%] -left-40 h-[460px] w-[460px] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(232,245,237,0.85) 0%, rgba(7,139,69,0.05) 55%, rgba(248,250,249,0) 75%)',
        }}
      />

      {/* Translucent medical cross top-left */}
      <svg
        className="ambient-float hidden xl:block absolute top-32 left-[3%] h-14 w-14 text-[#078B45]/[0.07]"
        viewBox="0 0 64 64"
        fill="currentColor"
      >
        <rect x="25" y="8" width="14" height="48" rx="4" />
        <rect x="8" y="25" width="48" height="14" rx="4" />
      </svg>

      {/* Subtle gold botanical arc top-right */}
      <svg
        className="ambient-float-alt hidden xl:block absolute top-52 right-[3%] h-24 w-24 text-[#C9A84C]/25"
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
        <circle cx="96" cy="30" r="3" fill="currentColor" />
      </svg>

      {/* Translucent floating capsule outline mid-right */}
      <svg
        className="ambient-float hidden xl:block absolute top-[62%] right-[3%] h-16 w-16 text-[#073763]/[0.06]"
        viewBox="0 0 64 64"
        fill="none"
      >
        <rect
          x="18"
          y="8"
          width="28"
          height="48"
          rx="14"
          transform="rotate(30 32 32)"
          stroke="currentColor"
          strokeWidth="2"
        />
        <line
          x1="20"
          y1="25"
          x2="44"
          y2="39"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </div>
  );
}
