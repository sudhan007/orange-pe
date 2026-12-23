import { Link } from 'react-router-dom';
import { HOME_FAQS } from '../../data/faqData';
import { FaqAccordion } from '../common/FaqAccordion';
import { Icon } from '../common/Icon';

export function HomeFaqSection() {
  return (
    <section className="py-[80px] md:py-[110px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-[60px] items-start">
        <div className="rv">
          <span className="inline-flex items-center gap-2 font-bold text-[13px] tracking-[0.12em] uppercase text-[#4A6B02] before:content-[''] before:w-[22px] before:h-[3px] before:rounded-[3px] before:bg-[#4A6B02]">
            FAQ
          </span>
          <div className="max-w-[700px] mb-0">
            <h2 className="text-[clamp(32px,4vw,48px)] font-bold mt-3.5 mb-4">
              Have any questions?{' '}
              <span className="text-orange">We&apos;re here to help!</span>
            </h2>
            <p className="text-[17.5px] text-muted">
              Quick answers to the questions we hear most often.
            </p>
          </div>
          <Link
            to="/support"
            className="inline-flex items-center gap-2.5 font-bold text-[15px] px-6 py-3.5 rounded-[14px] border-[1.5px] border-line text-ink hover:border-purple hover:text-purple transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 mt-7"
          >
            View all FAQs
            <Icon name="arrow" className="w-5 h-5 stroke-[1.8]" />
          </Link>
        </div>

        <FaqAccordion items={HOME_FAQS} className="rv" />
      </div>
    </section>
  );
}
