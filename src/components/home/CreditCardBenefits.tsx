import orangePeMark from '../../assets/images/orange_pe_logo.png';
import { CREDIT_CARD_BENEFITS } from '../../data/homeData';
import { Icon } from '../common/Icon';

export function CreditCardBenefits() {
  return (
    <section className="bg-bg-soft py-[80px] md:py-[110px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-[0.9fr_1.1fr] gap-10 md:gap-[60px] items-center">
        <div className="rv">
          <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#4A6B02] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#4A6B02]">
            Credit Card Benefits
          </span>
          <div className="max-w-[700px] mb-0">
            <h2 className="text-[clamp(32px,4vw,48px)] font-bold mt-3.5 mb-4">
              Why Use Your Credit Card with{' '}
              <span className="text-[#FF4500]">Orange Pe?</span>
            </h2>
            <p className="text-[17.5px] text-muted">
              Paying rent and education fees with your credit card through Orange Pe
              gives you more time, more rewards and more control over your
              money.
            </p>
          </div>

          <div
            className="relative mt-11 max-w-[420px] pt-2.5 pb-[30px]"
            aria-hidden="true"
          >
            <div className="relative w-[280px] sm:w-[340px] max-w-full aspect-[1.586] rounded-[22px] px-6 py-[22px] text-white flex flex-col justify-between overflow-hidden bg-[linear-gradient(135deg,#4A6B02_0%,#344E01_45%,#1D2D01_100%)] shadow-[0_30px_60px_-24px_rgba(52,78,1,0.55)] -rotate-4">
              <div className="pointer-events-none absolute w-[240px] h-[240px] rounded-full bg-[radial-gradient(circle,rgba(141,182,0,0.35),transparent_65%)] -right-[90px] -top-[100px]" />
              <div className="pointer-events-none absolute w-[300px] h-[300px] rounded-full border border-white/[0.14] -left-[120px] -bottom-[190px]" />

              <div className="flex justify-between items-center relative z-[1]">
                <span className="w-[42px] h-8 rounded-[7px] bg-[linear-gradient(135deg,#FFD889,#E3A93C)] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.12)]" />
                <img
                  src={orangePeMark}
                  alt=""
                  className="w-16 h-auto brightness-110"
                />
              </div>

              <div className="font-head text-[19px] tracking-[0.12em] relative z-[1]">
                &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull;
                &bull;&bull;&bull;&bull; 4521
              </div>

              <div className="flex justify-between items-end relative z-[1]">
                <span className="font-head font-bold text-[18px]">Orange Pe</span>
                <small className="text-[11px] tracking-[0.14em] uppercase opacity-80">
                  Credit Card
                </small>
              </div>
            </div>

            <div className="absolute flex items-center gap-2 bg-[linear-gradient(135deg,#FF5722,#D93800)] border border-line rounded-[14px] px-[11px] py-2 sm:px-[14px] sm:py-2.5 text-[12.5px] sm:text-[13.5px] text-white shadow-card animate-bob whitespace-nowrap right-0 sm:right-2 md:-right-10 -top-3">
              <Icon
                name="clock"
                className="w-[20px] h-[20px] rounded-full bg-white p-[1px] hue-rotate-[75deg] saturate-125"
              />
              <span>
                <b className="font-head text-white">Up to 45 days</b> credit
              </span>
            </div>

            <div
              className="absolute flex items-center gap-2 bg-[linear-gradient(135deg,#FF9A3D,#F05A00)] border border-line rounded-[14px] px-[11px] py-2 sm:px-[14px] sm:py-2.5 text-[12.5px] sm:text-[13.5px] text-white shadow-card animate-bob whitespace-nowrap right-0 sm:right-2.5 bottom-0"
              style={{ animationDelay: '-2.5s' }}
            >
              <Icon
                name="star"
                className="w-[18px] h-[18px] hue-rotate-[75deg] saturate-125"
              />
              <span>
                <b className="font-head text-white">Reward points</b> on payments
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 rv">
          {CREDIT_CARD_BENEFITS.map((item, idx) => {
            const isOrange = idx % 2 === 1;
            return (
              <div
                key={item.num}
                className="bg-white border border-line rounded-[20px] px-[26px] py-[30px] transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-1.5 hover:shadow-card hover:border-purple-100 relative overflow-hidden"
              >
                <span className="font-head font-extrabold text-[56px] text-bg-soft leading-none absolute right-[18px] top-3 select-none">
                  {item.num}
                </span>
                <div
                  className={`w-[58px] h-[58px] rounded-[18px] flex items-center justify-center mb-[22px] relative z-[1] ${isOrange
                    ? 'bg-orange-50 text-orange'
                    : 'bg-purple-50 text-purple'
                    }`}
                >
                  <Icon
                    name={item.icon}
                    className="w-[27px] h-[27px] stroke-[1.8]"
                  />
                </div>
                <h3 className="text-[19px] font-bold mb-2.5 relative z-[1]">
                  {item.title}
                </h3>
                <p className="text-muted text-[15px] relative z-[1]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <p className="mt-[34px] text-[13px] text-muted text-center">
          *Credit period, reward points and offers depend on your card
          issuer&apos;s terms and eligibility. Pay your card bill on time to
          avoid interest and late charges.
        </p>
      </div>
    </section>
  );
}
