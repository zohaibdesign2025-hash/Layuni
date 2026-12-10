interface LayuniLogoProps {
  variant?: 'light' | 'dark';
  showMark?: boolean;
  className?: string;
}

export function LayuniLogo({
  variant = 'dark',
  showMark = true,
  className = '',
}: LayuniLogoProps) {
  const colorClass = variant === 'light' ? 'text-white' : 'text-[#1A1A1A]';

  return (
    <span className={`inline-flex items-center gap-2.5 ${colorClass} ${className}`}>
      {showMark && (
        <svg
          width="24"
          height="24"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M32 52C21 48 15 39 15 28C15 18 22 12 29 14C34 15.5 35.5 22 33 29C30.5 36 24 41 19 42C24 44 37 47 46 39C52 33.5 52 21 44 17C38 14 33 19 32 25"
            stroke="currentColor"
            strokeWidth="3.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      <span className="text-[19px] font-semibold tracking-[0.22em] uppercase leading-none whitespace-nowrap">
        LAYUNI
      </span>
    </span>
  );
}
