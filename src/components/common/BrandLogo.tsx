import orangePeMark from '../../assets/images/orange-pe-mark.png';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function BrandLogo({ variant = 'dark', className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <img
        src={orangePeMark}
        alt=""
        aria-hidden="true"
        className="h-7 sm:h-9 w-auto object-contain shrink-0"
      />
      <span
        className={`font-head font-extrabold text-[20px] sm:text-[23px] tracking-[-0.02em] leading-none whitespace-nowrap ${
          variant === 'light' ? 'text-white' : 'text-ink'
        }`}
      >
        Orange{' '}
        <span className="text-[#FF6B00]">Pe</span>
      </span>
    </span>
  );
}
