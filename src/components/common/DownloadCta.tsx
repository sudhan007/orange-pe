import type { ReactNode } from 'react';
import orangePeMark from '../../assets/images/orange_pe_logo.png';
import { StoreButtons } from './StoreButtons';

interface DownloadCtaProps {
  id?: string;
  title: ReactNode;
  description: string;
}

export function DownloadCta({ id, title, description }: DownloadCtaProps) {
  return (
    <section id={id} className="pt-0 pb-[80px] md:pb-[110px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rv rounded-[28px] sm:rounded-[32px] p-7 sm:p-[44px_30px] md:p-16 grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-[30px] items-center bg-night text-white relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute rounded-full blur-[90px] pointer-events-none w-[420px] h-[420px] bg-purple/55 -top-[180px] -left-[120px]"
          />
          <div
            aria-hidden="true"
            className="absolute rounded-full blur-[90px] pointer-events-none w-[480px] h-[480px] bg-orange/32 -bottom-[200px] -right-[120px]"
          />
          <div className="relative z-[2]">
            <h2 className="text-[clamp(28px,3.6vw,46px)] font-bold mb-3.5">{title}</h2>
            <p className="text-white/68 text-[16px] sm:text-[17px] mb-[30px] max-w-[520px]">
              {description}
            </p>
            <StoreButtons variant="light" />
          </div>
          <div className="hidden md:block justify-self-end relative z-[2] opacity-95">
            <img
              src={orangePeMark}
              alt=""
              className="w-[230px] h-auto drop-shadow-[0_30px_50px_rgba(91,43,240,0.5)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
