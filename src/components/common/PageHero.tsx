import type { ReactNode } from 'react';

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  paddingBottomClass?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  paddingBottomClass = 'pb-[80px] md:pb-[100px]',
  children,
}: PageHeroProps) {
  return (
    <div
      className={`bg-[linear-gradient(135deg,#0B1105_0%,#151F09_55%,#090A08_100%)] text-white relative overflow-hidden pt-[130px] md:pt-[160px] text-center ${paddingBottomClass}`}
    >
      <div
        aria-hidden="true"
        className="absolute rounded-full blur-[100px] pointer-events-none w-[620px] h-[620px] bg-[#FF4500]/22 -top-[220px] -left-[160px]"
      />
      <div
        aria-hidden="true"
        className="absolute rounded-full blur-[100px] pointer-events-none w-[480px] h-[480px] bg-[#8DB600]/20 -bottom-[200px] -right-[120px]"
      />
      <div aria-hidden="true" className="grid-bg absolute inset-0" />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-[2]">
        <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#8DB600] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#8DB600]">
          {eyebrow}
        </span>
        <h1 className="text-[clamp(34px,5.4vw,64px)] font-bold mx-auto mt-5 mb-5 max-w-[860px]">
          {title}
        </h1>
        <p className="text-[16px] sm:text-[18px] text-white/70 max-w-[680px] mx-auto">
          {description}
        </p>
        {children}
      </div>
    </div>
  );
}
