import { DownloadCta } from '../components/common/DownloadCta';
import { Icon } from '../components/common/Icon';
import { PageHero } from '../components/common/PageHero';
import { ABOUT_MINI_CARDS, ABOUT_MISSION_CHECKS } from '../data/homeData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface AboutPageProps {
  onScrollTo: (targetId: string) => void;
}

export function AboutPage({ onScrollTo }: AboutPageProps) {
  useScrollReveal('about');

  return (
    <div className="animate-fade">
      <PageHero
        eyebrow="About Orange Pe"
        title={
          <>
            Making Everyday Payments{' '}
            <span className="grad-text">Simpler</span>
          </>
        }
        description="At Orange Pe, we aim to make eligible education fee and rent payments more convenient through a straightforward digital payment experience."
      >
        <div className="mt-[34px] flex justify-center gap-3 flex-wrap relative z-[2]">
          <a
            href="#mission"
            onClick={(e) => {
              e.preventDefault();
              onScrollTo('mission');
            }}
            className="inline-flex items-center gap-2.5 font-bold text-[15px] px-6 py-3.5 rounded-[14px] bg-gradient-to-br from-orange-2 to-orange text-white shadow-[0_12px_30px_-10px_rgba(255,122,0,0.7)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            Explore Our Services
            <Icon name="arrow" className="w-5 h-5 stroke-[1.8]" />
          </a>
        </div>
      </PageHero>

      <section
        id="mission"
        className="py-[80px] md:py-[110px] scroll-mt-20"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[70px] items-center">
          <div className="relative rounded-[32px] bg-[linear-gradient(150deg,#FFF2ED,#fff_60%,#FFF3E8)] border border-line p-6 sm:p-10 min-h-[360px] sm:min-h-[440px] flex flex-col justify-center gap-4 rv">
            {ABOUT_MINI_CARDS.map((card, idx) => (
              <div
                key={card.title}
                className={`bg-white rounded-[20px] px-[22px] py-5 flex items-center gap-4 shadow-card border border-line ${idx === 1
                  ? 'ml-5 sm:ml-[50px]'
                  : idx === 2
                    ? 'mr-0 sm:mr-[30px]'
                    : ''
                  }`}
              >
                <div
                  className={`w-12 h-12 rounded-[14px] flex items-center justify-center text-white shrink-0 ${idx === 1
                    ? 'bg-orange'
                    : idx === 2
                      ? 'bg-ink'
                      : 'bg-purple'
                    }`}
                >
                  <Icon name={card.icon} className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div>
                  <b className="font-head text-[16px] block">{card.title}</b>
                  <small className="text-muted text-[13.5px]">
                    {card.subtitle}
                  </small>
                </div>
              </div>
            ))}
          </div>

          <div className="rv">
            <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#4A6B02] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#4A6B02]">
              Our Mission
            </span>
            <h2 className="text-[clamp(30px,3.6vw,44px)] font-bold mt-3.5 mb-5">
              Convenience, clarity and rewards &mdash;{' '}
              <span className="text-orange">together.</span>
            </h2>
            <p className="text-muted text-[17px] mb-4">
              We bring together payment convenience, settlement visibility, and
              promotional benefits to help users manage their payment journeys
              with greater clarity.
            </p>

            <ul className="mt-[26px] mb-8 flex flex-col gap-3.5">
              {ABOUT_MISSION_CHECKS.map((text) => (
                <li
                  key={text}
                  className="flex gap-3.5 items-center font-semibold text-[16px]"
                >
                  <span className="w-[30px] h-[30px] rounded-full bg-orange-50 text-orange flex items-center justify-center shrink-0">
                    <Icon name="check" className="w-4 h-4 stroke-[2.6]" />
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            <a
              href="#dl2"
              onClick={(e) => {
                e.preventDefault();
                onScrollTo('dl2');
              }}
              className="inline-flex items-center gap-2.5 font-bold text-[15px] px-6 py-3.5 rounded-[14px] bg-gradient-to-br from-purple-2 to-purple text-white shadow-[0_12px_30px_-10px_rgba(91,43,240,0.7)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Explore Our Services
              <Icon name="arrow" className="w-5 h-5 stroke-[1.8]" />
            </a>
          </div>
        </div>
      </section>

      <DownloadCta
        id="dl2"
        title={
          <>
            Ready to <span className="grad-text">pay smarter?</span>
          </>
        }
        description="Get Orange Pe on your phone and make your next eligible payment in minutes."
      />
    </div>
  );
}
