import orangePeMark from '../../assets/images/orange_pe_logo.png';
import { APP_BENEFITS_LEFT, APP_BENEFITS_RIGHT } from '../../data/homeData';
import type { AppBenefitItem } from '../../types';
import { Icon } from '../common/Icon';

function BenefitCard({
  item,
  alignRightOnDesktop = false,
}: {
  item: AppBenefitItem;
  alignRightOnDesktop?: boolean;
}) {
  return (
    <div
      className={`flex gap-[18px] items-start bg-white border border-line rounded-[22px] p-[22px] shadow-[0_16px_34px_-26px_rgba(43,20,120,0.4)] transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-1 hover:shadow-card hover:border-purple-100 ${alignRightOnDesktop ? 'lg:flex-row-reverse lg:text-right' : ''
        }`}
    >
      <div
        className={`w-[52px] h-[52px] rounded-[16px] shrink-0 flex items-center justify-center ${item.isOrange
          ? 'bg-orange-50 text-orange'
          : 'bg-purple-50 text-purple'
          }`}
      >
        <Icon name={item.icon} className="w-6 h-6 stroke-[1.8]" />
      </div>
      <div>
        <h3 className="text-[18px] font-bold mb-1.5">{item.title}</h3>
        <p className="text-muted text-[14.5px]">{item.description}</p>
      </div>
    </div>
  );
}

export function AppBenefits() {
  return (
    <section className="benefits-bg py-[80px] md:py-[110px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[700px] mb-14 mx-auto text-center rv">
          <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#4A6B02] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#4A6B02]">
            App Benefits
          </span>
          <h2 className="text-[clamp(32px,4vw,48px)] font-bold mt-3.5 mb-4 text-ink">
            Why You&apos;ll Love the{' '}
            <span className="text-[#FF4500]">Orange Pe App</span>
          </h2>
          <p className="text-[17.5px] text-muted">
            Everything you need to pay eligible education fees and rent with
            your credit card, in one simple, secure and rewarding app.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_360px_1fr] gap-5 lg:gap-10 items-center rv">
          <div className="flex flex-col gap-5">
            {APP_BENEFITS_LEFT.map((item) => (
              <BenefitCard key={item.title} item={item} alignRightOnDesktop />
            ))}
          </div>

          <div className="col-span-full order-first mb-5 lg:col-span-1 lg:order-none lg:mb-0">
            <div
              className="relative w-full max-w-[250px] sm:max-w-[300px] lg:max-w-[360px] aspect-square mx-auto"
              aria-hidden="true"
            >
              <div className="absolute inset-0 rounded-full border-[1.5px] border-dashed border-orange/[0.22]" />
              <div className="absolute inset-[16%] rounded-full bg-[linear-gradient(160deg,#fff,#FFF0E8)] border border-orange-100 shadow-[0_30px_60px_-30px_rgba(255,69,0,0.35)]" />

              <div className="absolute inset-[30%] rounded-full bg-white z-[1] flex items-center justify-center shadow-[0_20px_40px_-18px_rgba(255,69,0,0.35)]">
                <img src={orangePeMark} alt="" className="w-[62%] h-auto" />
              </div>

              <span className="absolute z-[2] w-14 h-14 rounded-[18px] flex items-center justify-center text-purple bg-white border border-purple-100 shadow-[0_14px_26px_-12px_rgba(91,43,240,0.35)] animate-bob -top-[4%] left-1/2 -ml-7">
                <Icon name="card" className="w-8 h-8 stroke-[1.8]" />
              </span>
              <span
                className="absolute z-[2] w-14 h-14 rounded-[18px] flex items-center justify-center text-orange bg-white border border-orange-100 shadow-[0_14px_26px_-12px_rgba(255,122,0,0.35)] animate-bob -right-[4%] top-1/2 -mt-7"
                style={{ animationDelay: '-1.2s' }}
              >
                <Icon name="home" className="w-7 h-7 stroke-[1.8]" />
              </span>
              <span
                className="absolute z-[2] w-14 h-14 rounded-[18px] flex items-center justify-center text-purple bg-white border border-purple-100 shadow-[0_14px_26px_-12px_rgba(91,43,240,0.35)] animate-bob -bottom-[4%] left-1/2 -ml-7"
                style={{ animationDelay: '-2.4s' }}
              >
                <Icon name="shield" className="w-8 h-8 stroke-[1.8]" />
              </span>
              <span
                className="absolute z-[2] w-14 h-14 rounded-[18px] flex items-center justify-center text-orange bg-white border border-orange-100 shadow-[0_14px_26px_-12px_rgba(255,122,0,0.35)] animate-bob -left-[4%] top-1/2 -mt-7"
                style={{ animationDelay: '-3.6s' }}
              >
                <Icon name="cap" className="w-7 h-7 stroke-[1.8]" />
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            {APP_BENEFITS_RIGHT.map((item) => (
              <BenefitCard key={item.title} item={item} />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2.5 mx-auto mt-[34px] w-fit max-w-full px-5 py-3 rounded-[18px] sm:rounded-full bg-orange-50 border border-[#FFD9B5] text-ink-2 font-semibold text-[14.5px] text-center rv">
          <span>
            <b className="font-head text-orange text-[17px]">0%</b> convenience
            fee on your first eligible payment*
          </span>
        </div>
      </div>
    </section>
  );
}
