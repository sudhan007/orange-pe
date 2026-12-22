const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.xopayindia';
const APP_STORE_URL =
  'https://apps.apple.com/in/app/xopay-credit-card-payments/id6502760356';

interface StoreButtonsProps {
  variant?: 'light' | 'outline' | 'dark';
  heroRing?: boolean;
  className?: string;
}

export function StoreButtons({
  variant = 'light',
  heroRing = false,
  className = '',
}: StoreButtonsProps) {
  const baseClass =
    'inline-flex items-center gap-3 py-2.5 pr-5 pl-4 rounded-[14px] transition-all duration-200 border border-transparent hover:-translate-y-0.5 active:translate-y-0';

  const variantClass =
    variant === 'outline'
      ? 'bg-transparent text-white border-white/25 hover:border-white/50'
      : variant === 'dark'
        ? 'bg-ink text-white'
        : 'bg-white text-ink';

  const heroClass = heroRing
    ? '!border-2 !border-ink shadow-[0_0_0_4px_rgba(91,43,240,0.12),0_10px_24px_-12px_rgba(40,15,120,0.45)] hover:!border-orange hover:shadow-[0_0_0_4px_rgba(255,122,0,0.22),0_14px_28px_-12px_rgba(40,15,120,0.5)] active:scale-[0.98]'
    : '';

  return (
    <div className={`flex gap-3.5 flex-wrap ${className}`}>
      {/* <a
        className={`${baseClass} ${variantClass} ${heroClass}`}
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
      >
        <svg className="w-[26px] h-[26px]" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 2.6 13.6 12 4 21.4a1.6 1.6 0 0 1-.6-1.3V3.9c0-.5.2-1 .6-1.3z" fill="#00D7FE" />
          <path d="m16.8 8.8-3.2 3.2L4 2.6c.3-.2.8-.2 1.2 0z" fill="#00F076" />
          <path d="m16.8 15.2-11.6 6.2c-.4.2-.9.2-1.2 0l9.6-9.4z" fill="#FF3A44" />
          <path d="M20.4 10.8c.8.5.8 1.9 0 2.4l-3.6 2L13.6 12l3.2-3.2z" fill="#FFD400" />
        </svg>
        <span>
          <small className="block text-[10.5px] font-semibold opacity-70 leading-[1.1] tracking-[0.02em]">
            GET IT ON
          </small>
          <b className="block font-[family-name:var(--font-head)] text-[16px] font-semibold leading-[1.2]">
            Google Play
          </b>
        </span>
      </a>

      <a
        className={`${baseClass} ${variantClass} ${heroClass}`}
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
      >
        <svg className="w-[26px] h-[26px]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M16.37 12.6c-.02-2.3 1.88-3.4 1.97-3.46-1.07-1.57-2.74-1.78-3.33-1.8-1.42-.14-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79-1.55.02-2.98.9-3.78 2.29-1.61 2.8-.41 6.94 1.16 9.21.77 1.11 1.68 2.36 2.88 2.31 1.16-.05 1.59-.75 2.99-.75 1.4 0 1.79.75 3.01.72 1.24-.02 2.03-1.13 2.79-2.25.88-1.29 1.24-2.54 1.26-2.6-.03-.01-2.42-.93-2.45-3.71zM14.08 5.85c.64-.77 1.07-1.85.95-2.92-.92.04-2.03.61-2.69 1.38-.59.68-1.11 1.78-.97 2.83 1.03.08 2.07-.52 2.71-1.29z" />
        </svg>
        <span>
          <small className="block text-[10.5px] font-semibold opacity-70 leading-[1.1] tracking-[0.02em]">
            Download on the
          </small>
          <b className="block font-[family-name:var(--font-head)] text-[16px] font-semibold leading-[1.2]">
            App Store
          </b>
        </span>
      </a> */}
    </div>
  );
}
