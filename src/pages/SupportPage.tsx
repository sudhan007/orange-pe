import { useState } from 'react';
import { FaqAccordion } from '../components/common/FaqAccordion';
import { Icon } from '../components/common/Icon';
import { PageHero } from '../components/common/PageHero';
import { FAQ_CATEGORIES, FAQ_DATA } from '../data/faqData';
import { CONTACT_INFO } from '../data/navigation';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { FaqCategory } from '../types';

export function SupportPage() {
  const [activeCategory, setActiveCategory] = useState<FaqCategory>('General');
  useScrollReveal(`support-${activeCategory}`);

  return (
    <div className="animate-fade">
      <PageHero
        eyebrow="Support"
        title={
          <>
            Have any questions?{' '}
            <span className="text-[#FF4500]">We&apos;re here to help!</span>
          </>
        }
        description="Browse answers by topic, or reach our support team through the official Orange Pe app or website."
      />

      <section className="pt-8 md:pt-10 pb-[60px] md:pb-[80px]">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6">
          <div className="max-w-[700px] mb-10 mx-auto text-center">
            <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#4A6B02] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#4A6B02]">
              FAQs
            </span>
            <h2 className="text-[clamp(32px,4vw,48px)] font-bold mt-3.5 mb-4">
              Frequently asked questions
            </h2>
          </div>

          <div className="flex gap-2 flex-wrap justify-center mb-7">
            {FAQ_CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-[18px] py-2.5 rounded-full border-[1.5px] font-semibold text-[14px] transition-colors duration-200 ${active
                    ? 'bg-ink border-ink text-white'
                    : 'bg-white border-line text-ink-2 hover:border-purple hover:text-purple'
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <FaqAccordion
            key={activeCategory}
            items={FAQ_DATA[activeCategory]}
          />
        </div>
      </section>

      <section className="pb-[80px] md:pb-[110px] pt-0">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="min-w-0 rounded-[22px] p-[2px] bg-[linear-gradient(135deg,#D93800,#FF784E,#FFB099)] shadow-card transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="bg-white rounded-[20px] p-5 sm:p-7 h-full flex gap-4 sm:gap-[18px] items-start">
                <div className="w-[52px] h-[52px] rounded-[16px] flex items-center justify-center bg-purple-50 text-purple shrink-0">
                  <Icon name="mail" className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div className="min-w-0 flex-1">
                  <small className="text-[13px] text-muted font-semibold">
                    Email us
                  </small>
                  <b className="block font-head text-[16px] sm:text-[18px] my-0.5 break-all sm:break-words">
                    {CONTACT_INFO.email}
                  </b>
                  <p className="text-[14px] text-muted">
                    Share your transaction details for faster help.
                  </p>
                </div>
              </div>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              className="min-w-0 rounded-[22px] p-[2px] bg-[linear-gradient(135deg,#D93800,#FF784E,#FFB099)] shadow-card transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="bg-white rounded-[20px] p-5 sm:p-7 h-full flex gap-4 sm:gap-[18px] items-start">
                <div className="w-[52px] h-[52px] rounded-[16px] flex items-center justify-center bg-orange-50 text-orange shrink-0">
                  <Icon name="phone" className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div className="min-w-0 flex-1">
                  <small className="text-[13px] text-muted font-semibold">
                    Call us
                  </small>
                  <b className="block font-head text-[16px] sm:text-[18px] my-0.5 break-words">
                    {CONTACT_INFO.phoneDisplay}
                  </b>
                  <p className="text-[14px] text-muted">
                    Talk to our customer support team.
                  </p>
                </div>
              </div>
            </a>

            <a
              href="mailto:contact@grievance.in"
              className="min-w-0 rounded-[22px] p-[2px] bg-[linear-gradient(135deg,#D93800,#FF784E,#FFB099)] shadow-card transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="bg-white rounded-[20px] p-5 sm:p-7 h-full flex gap-4 sm:gap-[18px] items-start">
                <div className="w-[52px] h-[52px] rounded-[16px] flex items-center justify-center bg-purple-50 text-purple shrink-0">
                  <Icon name="shield" className="w-6 h-6 stroke-[1.8]" />
                </div>
                <div className="min-w-0 flex-1">
                  <small className="text-[13px] text-muted font-semibold">
                    Grievance Officer
                  </small>
                  <b className="block font-head text-[16px] sm:text-[18px] my-0.5 break-all sm:break-words">
                    contact@grievance.in
                  </b>
                  <p className="text-[14px] text-muted">
                    If a complaint isn&apos;t resolved through support, write to
                    Romesh.
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
