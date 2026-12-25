import orangePeMark from '../../assets/images/orange_pe_logo.png';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={orangePeMark}
        alt=""
        aria-hidden="true"
        className="h-11 sm:h-14 w-auto object-contain shrink-0"
      />
      <span
        className={`font-body font-semibold text-[22px] sm:text-[26px] tracking-[-0.015em] leading-none whitespace-nowrap -ml-3 sm:-ml-4 mt-2 sm:mt-2.5 ${variant === 'light' ? 'text-white' : 'text-ink'
          }`}
      >
        <span className="text-[#FF4500]">Orange</span>{' '}Pe
      </span>
    </span>
  );
}
