// Egyedi geometriai sportmárka-wordmark az APEX Combat Club számára.
export function ApexLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <polygon points="0,0 28,0 36,8 36,36 0,36" fill="#C6F432" />
        <path
          d="M8 27L16.5 9H21L28 27H23L21.2 22.2H15.1L13.2 27H8ZM16.4 18.6H20L18.2 13.5L16.4 18.6Z"
          fill="#101210"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-2xl font-extrabold tracking-tight text-[#F5F7F2]">
          APEX
        </span>
        {!compact && (
          <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#929991]">
            COMBAT CLUB
          </span>
        )}
      </span>
    </span>
  );
}
