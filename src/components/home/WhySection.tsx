import { WHY_XOPAY } from '../../data/homeData';
import { Icon } from '../common/Icon';

export function WhySection() {
  return (
    <section className="py-[80px] md:py-[110px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-[700px] mb-14 mx-auto text-center rv">
          <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#4A6B02] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#4A6B02]">
            Why Orange Pe
          </span>
          <h2 className="text-[clamp(32px,4vw,48px)] font-bold mt-3.5 mb-4">
            Why <span className="text-orange">1M Users</span> Choose Orange Pe
          </h2>
          <p className="text-[17.5px] text-muted">
            Discover a smarter way to manage eligible payments with features
            designed around convenience, transparency, and rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_XOPAY.map((item, idx) => {
            const isOrange = idx % 2 === 1;
            return (
              <div
                key={item.title}
                className="bg-white border border-line rounded-[20px] px-[26px] py-[30px] transition-[transform,box-shadow,border-color] duration-250 hover:-translate-y-1.5 hover:shadow-card hover:border-purple-100 relative overflow-hidden rv"
              >
                <span className="font-head font-extrabold text-[56px] text-bg-soft leading-none absolute right-[18px] top-3 select-none">
                  0{idx + 1}
                </span>
                <div className="w-12 h-12 flex items-center justify-start mb-4 relative z-[1]">
                  <Icon
                    name={item.icon}
                    className="w-11 h-11 stroke-[1.8]"
                  />
                </div>
                <h3 className="text-[20px] font-bold mb-2.5 relative z-[1]">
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
    </section>
  );
}
