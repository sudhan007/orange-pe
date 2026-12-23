import { HERO_STATS } from '../../data/homeData';
import { Icon } from '../common/Icon';
import { StoreButtons } from '../common/StoreButtons';
import { PhoneMockup } from './PhoneMockup';

export function HeroSection() {
  const getStatBorderClasses = (idx: number) => {
    const classes: string[] = [];
    // Mobile (<561px): 1 col -> divider between rows
    if (idx > 0) classes.push('border-t border-purple/[0.12]');
    // Small tablet (561px..1080px): 2 cols -> col 2 gets left border, rows >= 2 keep top border
    if (idx % 2 === 1) classes.push('sm:border-l');
    if (idx < 2) classes.push('sm:border-t-0');
    // Desktop (>=1081px): 4 cols -> single row, left border on items 1..3
    classes.push('lg:border-t-0');
    if (idx > 0) classes.push('lg:border-l');
    return classes.join(' ');
  };

  return (
    <div className="hero-lavender text-ink relative overflow-hidden pt-[110px] sm:pt-[120px] md:pt-[150px] pb-0">
      <div
        className="pointer-events-none absolute w-[620px] h-[620px] rounded-full blur-[110px] bg-[rgba(255,99,51,0.28)] -top-[220px] -left-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full blur-[90px] bg-[rgba(255,160,70,0.28)] -bottom-[200px] -right-[120px]"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-10 items-center relative z-[2]">
        <div>
          <span className="inline-flex items-center py-[7px] px-[14px] rounded-full bg-white/75 border border-purple/[0.18] text-[13.5px] font-semibold text-ink-2 shadow-[0_8px_20px_-12px_rgba(255,69,0,0.35)]">
            Pay Smart. Stay Secure.
            <span className="text-[#FF4500] ml-1">Earn More</span>
          </span>

          <h1 className="font-head text-[clamp(36px,5.2vw,64px)] font-bold my-[22px] mb-5">
            Your Trusted Partner for{' '}
            <span className="text-purple">Smarter Payments</span>
          </h1>

          <p className="text-[clamp(17px,1.6vw,20px)] text-ink-2 max-w-[520px] mb-[34px]">
            Power your credit card payments with your Orange Pe wallet.
          </p>

          <StoreButtons variant="light" heroRing />

          <div className="flex gap-[22px] flex-wrap mt-7 text-[14px] text-muted">
            <span className="flex items-center gap-2">
              <Icon
                name="shield"
                className="w-[18px] h-[18px] text-orange stroke-[1.8]"
              />
              PCI-DSS &amp; SSL secured
            </span>
            <span className="flex items-center gap-2">
              <Icon
                name="percent"
                className="w-[18px] h-[18px] text-orange stroke-[1.8]"
              />
              0% fee on first payment*
            </span>
          </div>
        </div>

        <PhoneMockup />
      </div>

      <div className="relative z-[2] mt-[70px] border-t border-white/70 bg-white/55 backdrop-blur-[10px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`py-[26px] sm:py-[34px] px-4 sm:px-6 flex gap-4 items-center ${getStatBorderClasses(idx)}`}
            >
              <div
                className={`w-[52px] h-[52px] rounded-[16px] flex items-center justify-center shrink-0 ${stat.isOrange
                  ? 'bg-orange-50 text-orange'
                  : 'bg-purple-50 text-purple'
                  }`}
              >
                <Icon name={stat.icon} className="w-6 h-6 stroke-[1.8]" />
              </div>
              <div>
                <b className="font-head text-[28px] sm:text-[30px] font-bold block leading-[1.1]">
                  {stat.value}
                  {stat.starSuffix && (
                    <small className="text-[18px] text-[#FFB547]">
                      {' '}
                      &#9733;
                    </small>
                  )}
                </b>
                <span className="text-[14px] text-muted">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
