import { POSSIBILITIES } from '../../data/homeData';
import { Icon } from '../common/Icon';

interface PossibilitiesBandProps {
  onScrollTo: (targetId: string) => void;
}

export function PossibilitiesBand({ onScrollTo }: PossibilitiesBandProps) {
  return (
    <section className="pb-[80px] md:pb-[110px] pt-0">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="rounded-[32px] bg-[linear-gradient(125deg,#0E0B1F_0%,#1C1410_55%,#2B180E_100%)] text-white p-[44px_28px] md:p-[60px_56px] relative overflow-hidden rv">
          <div
            className="pointer-events-none absolute w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,69,0,0.28),transparent_65%)] -right-[120px] -top-[140px]"
            aria-hidden="true"
          />

          <div className="flex justify-between items-end gap-[30px] mb-11 relative z-[1] flex-wrap">
            <h2 className="text-[clamp(28px,3.4vw,42px)] font-bold max-w-[560px]">
              Smart Payments.{' '}
              <em className="not-italic text-[#FFC38A]">More Possibilities</em>{' '}
              with Orange Pe.
            </h2>
            <a
              href="#download"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('download');
              }}
              className="inline-flex items-center gap-2.5 font-bold text-[15px] px-6 py-3.5 rounded-[14px] bg-white text-purple transition-transform duration-200 hover:-translate-y-0.5"
            >
              Get the App
              <Icon name="arrow" className="w-5 h-5 stroke-[1.8]" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-[1]">
            {POSSIBILITIES.map((item, idx) => (
              <div
                key={item.title}
                className="bg-white/10 border border-white/[0.16] rounded-[20px] p-6 backdrop-blur-[6px]"
              >
                <div
                  className={`w-[50px] h-[50px] rounded-[15px] bg-white flex items-center justify-center mb-[34px] ${idx % 2 === 1 ? 'text-orange' : 'text-purple'
                    }`}
                >
                  <Icon name={item.icon} className="w-6 h-6 stroke-[1.8]" />
                </div>
                <b className="font-head text-[17.5px] font-semibold leading-[1.3] block">
                  {item.title}
                </b>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
