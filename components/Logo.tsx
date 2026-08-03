interface LogoProps {
  size?: number;
  className?: string;
}

/**
 * Marca abstrata do Horus Leads: um losango partido ao meio por uma linha horizontal,
 * remetendo a "visão / foco" sem reproduzir nenhum símbolo real ou protegido.
 */
export function Logo({ size = 28, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M14 2L25 14L14 26L3 14L14 2Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="3" fill="currentColor" />
    </svg>
  );
}
