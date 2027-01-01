/** Subtle vector accents matching the reference template's visual signature. */

export function LoopSquiggle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 58"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-[#0b3338] dark:text-[#4cc7ce]/65 ${className}`}
    >
      <path
        d="M11 6C17 15 31 28 33 43C34.2 51.5 29 53.5 22.5 50.5C15 47 10 38 11.5 31C13 24 23 19.5 34 21C41.5 22 47 20 51 17"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 14C17.5 22 12 31 12 39"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CrosshatchAccent({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none text-[#0e747a]/18 dark:text-[#4cc7ce]/16 ${className}`}
    >
      <path
        d="M8 22L22 8M8 38L38 8M8 54L54 8M18 64L64 18M34 64L64 34M50 64L64 50"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M50 8L64 22M34 8L64 38M18 8L64 54M8 18L54 64M8 34L38 64M8 50L22 64"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}
