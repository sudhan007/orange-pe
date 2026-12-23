import { Link } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import {
  ACCEPTED_CARDS,
  CONTACT_INFO,
  FOOTER_LEGAL_LINKS,
  FOOTER_QUICK_LINKS,
  TRUST_BADGES,
} from '../../data/navigation';
import { Icon } from '../common/Icon';
import { StoreButtons } from '../common/StoreButtons';

interface FooterProps {
  onScrollTo: (targetId: string, pagePath?: string) => void;
}

export function Footer({ onScrollTo }: FooterProps) {
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <footer className="bg-night text-white/70 pt-[72px] sm:pt-[90px] relative overflow-hidden">
      <div
        className="pointer-events-none select-none whitespace-nowrap absolute left-1/2 -bottom-6 sm:-bottom-10 -translate-x-1/2 font-head font-extrabold text-[clamp(100px,22vw,320px)] tracking-[-0.04em] text-white/[0.025] leading-none"
        aria-hidden="true"
      >
        Orange Pe
      </div>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-[2]">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 sm:gap-10 lg:grid-cols-[1.5fr_1fr_1.3fr_1.3fr] lg:gap-[50px]">
          <div>
            <Link
              to="/"
              onClick={handleLinkClick}
              className="inline-flex items-center"
              aria-label="Orange Pe home"
            >
              <BrandLogo variant="light" />
            </Link>
            {/* <div className="text-white font-head font-semibold text-[17px] mt-5">
              Pay Smart. Stay Secure.{' '}
              <span className="text-orange">Earn More.</span>
            </div> */}
            <p className="text-[14.5px] mt-5 mb-[22px] max-w-[340px]">
              Orange Pe helps eligible users manage education fee and rent payments
              through supported credit card payment options, with access to
              payment status information, available settlement priorities, and
              eligible promotional offers.
            </p>
          </div>

          <div>
            <h4 className="text-white font-head text-[16px] font-bold mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3 text-[14.5px]">
              {FOOTER_QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  {link.scrollTarget ? (
                    <a
                      href={`#${link.scrollTarget}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onScrollTo(link.scrollTarget!, link.to);
                      }}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.to}
                      onClick={handleLinkClick}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-head text-[16px] font-bold mb-5">
              Legal
            </h4>
            <ul className="flex flex-col gap-3 text-[14.5px]">
              {FOOTER_LEGAL_LINKS.map((label) => (
                <li key={label}>
                  {label === 'Privacy Policy' ? (
                    <Link
                      to="/privacy-policy"
                      onClick={handleLinkClick}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  ) : label === 'Terms and Conditions' ? (
                    <Link
                      to="/terms-and-conditions"
                      onClick={handleLinkClick}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  ) : label === 'Refund and Cancellation Policy' ? (
                    <Link
                      to="/cancellation-and-refund-policy"
                      onClick={handleLinkClick}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  ) : label === 'Delete Your Account' ? (
                    <Link
                      to="/delete-account"
                      onClick={handleLinkClick}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </Link>
                  ) : (
                    <a
                      href="#legal"
                      onClick={(e) => e.preventDefault()}
                      className="hover:text-white transition-colors"
                    >
                      {label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div id="contact" className="scroll-mt-[100px]">
            <h4 className="text-white font-head text-[16px] font-bold mb-5">
              Support
            </h4>
            <p className="text-[14.5px] mb-[18px]">
              Need help with a payment or your account? Contact our support team
              through the official Orange Pe app or website.
            </p>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="flex items-center gap-2.5 mb-3 text-white font-semibold text-[15px] hover:text-orange-2 transition-colors"
            >
              <Icon
                name="mail"
                className="w-[18px] h-[18px] text-orange shrink-0 stroke-[1.8]"
              />
              {CONTACT_INFO.email}
            </a>
            <a
              href={CONTACT_INFO.phoneHref}
              className="flex items-center gap-2.5 mb-3 text-white font-semibold text-[15px] hover:text-orange-2 transition-colors"
            >
              <Icon
                name="phone"
                className="w-[18px] h-[18px] text-orange shrink-0 stroke-[1.8]"
              />
              {CONTACT_INFO.phoneDisplay}
            </a>
            <StoreButtons
              variant="outline"
              className="flex-col items-start mt-[22px]"
            />
          </div>
        </div>

        <div className="mt-[60px] pt-10 border-t border-night-line flex justify-between gap-8 sm:gap-10 flex-wrap">
          <div>
            <h5 className="font-head text-white text-[15px] font-bold mb-[18px]">
              Trusted &amp; Secure
            </h5>
            <div className="flex gap-3.5 flex-wrap">
              {TRUST_BADGES.map((badge) => (
                <figure
                  key={badge.alt}
                  className="m-0 flex flex-col items-center gap-2 group"
                >
                  <span className="h-[60px] sm:h-[68px] min-w-[84px] sm:min-w-[96px] px-3 sm:px-4 rounded-[14px] bg-white flex items-center justify-center transition-[transform,box-shadow] duration-200 group-hover:-translate-y-[3px] group-hover:shadow-[0_12px_24px_-12px_rgba(122,77,255,0.6)]">
                    <img
                      src={badge.src}
                      alt={badge.alt}
                      className={`${badge.imgHeightClass} w-auto max-w-[150px]`}
                    />
                  </span>
                </figure>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-head text-white text-[15px] font-bold mb-[18px]">
              Cards We Accept
            </h5>
            <div className="flex gap-3.5 flex-wrap">
              {ACCEPTED_CARDS.map((card) => (
                <figure
                  key={card.alt}
                  className="m-0 flex flex-col items-center gap-2 group"
                >
                  <span className="h-[60px] sm:h-[68px] min-w-[84px] sm:min-w-[96px] px-3 sm:px-4 rounded-[14px] bg-white flex items-center justify-center transition-[transform,box-shadow] duration-200 group-hover:-translate-y-[3px] group-hover:shadow-[0_12px_24px_-12px_rgba(122,77,255,0.6)]">
                    <img
                      src={card.src}
                      alt={card.alt}
                      className={`${card.imgHeightClass} w-auto max-w-[150px]`}
                    />
                  </span>
                </figure>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-9 py-[26px] border-t border-night-line text-[13px] leading-[1.7] text-white/50">
          All payment services, settlement options, cashback offers, and
          promotional benefits are subject to eligibility, availability, and
          applicable terms and conditions. Convenience fees and other charges
          may apply. Please review the applicable details before confirming a
          transaction.
        </div>

        <div className="flex justify-between py-[22px] pb-[30px] border-t border-night-line text-[13.5px] flex-wrap gap-2.5">
          <span>&copy; Orange Pe. All rights reserved.</span>
          <span>www.orangepe.in</span>
        </div>
      </div>
    </footer>
  );
}
