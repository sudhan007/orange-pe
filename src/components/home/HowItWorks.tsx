import { useEffect, useState } from 'react';
import { HOW_IT_WORKS_STEPS } from '../../data/homeData';
import { Icon } from '../common/Icon';

interface HowItWorksProps {
  onScrollTo: (targetId: string) => void;
}

export function HowItWorks({ onScrollTo }: HowItWorksProps) {
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    const delay = activeStep === 4 ? 1800 : 950;
    const timer = window.setTimeout(() => {
      setActiveStep((prev) => (prev >= 4 ? 1 : prev + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [activeStep]);

  const progressPercent = ((activeStep - 1) / 3) * 100;
  return (
    <section
      id="how"
      className="bg-night text-white relative overflow-hidden py-[80px] md:py-[110px] scroll-mt-20"
    >
      <div
        className="pointer-events-none absolute w-[620px] h-[620px] rounded-full blur-[90px] bg-purple/[0.55] opacity-55 -top-[220px] -left-[160px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full blur-[90px] bg-orange/[0.32] opacity-55 -bottom-[200px] -right-[120px]"
        aria-hidden="true"
      />

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-[2]">
        <div className="max-w-[700px] mb-14 mx-auto text-center rv">
          <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#8DB600] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#8DB600]">
            How Orange Pe Works
          </span>
          <h2 className="text-[clamp(32px,4vw,48px)] font-bold mt-3.5 mb-4">
            Simple Steps.{' '}
            <span className="text-orange">Smarter Payments.</span>
          </h2>
          <p className="text-[17.5px] text-white/65">
            Get from sign-in to settlement in four easy steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-[22px] gap-y-[44px] md:gap-[22px] relative rv">
          <div
            className="hidden md:block absolute top-[34px] left-[12.5%] right-[12.5%] h-[3px] rounded-full bg-purple/25 pointer-events-none overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#D93800] via-[#FF4500] to-[#FF8A65] shadow-[0_0_12px_rgba(255,69,0,0.85)] transition-[width] duration-700 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {HOW_IT_WORKS_STEPS.map((item) => {
            const isFilled = item.step <= activeStep;
            return (
              <div key={item.step} className="text-center relative">
                <div
                  className={`w-[68px] h-[68px] mx-auto mb-6 rounded-full border-2 flex items-center justify-center relative transition-all duration-500 ${isFilled
                      ? 'bg-[#FF4500] border-[#FF8A65] text-white shadow-[0_0_0_8px_#07060D,0_0_24px_rgba(255,69,0,0.65)] scale-105'
                      : 'bg-white/[0.06] border-white/[0.14] text-[#FF8A65] shadow-[0_0_0_8px_#07060D]'
                    }`}
                >
                  <Icon name={item.icon} className="w-6 h-6 stroke-[1.8]" />
                  <span className="absolute -top-1.5 -right-1.5 w-[26px] h-[26px] rounded-full bg-white text-purple text-[12px] font-extrabold flex items-center justify-center font-head shadow-sm">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-[16px] sm:text-[17px] lg:text-[18px] font-bold mb-2 whitespace-nowrap">
                  {item.title}
                </h3>
                <p className="text-white/[0.62] text-[15px] max-w-[250px] mx-auto">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-[52px] rv">
          <a
            href="#download"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('download');
            }}
            className="inline-flex items-center gap-2.5 font-bold text-[15px] px-6 py-3.5 rounded-[14px] bg-gradient-to-br from-purple-2 to-purple text-white shadow-[0_12px_30px_-10px_rgba(91,43,240,0.7)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Start Your Payment Journey
            <Icon name="arrow" className="w-5 h-5 stroke-[1.8]" />
          </a>
        </div>
      </div>
    </section>
  );
}
