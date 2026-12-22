import type { BadgeItem, FooterLinkItem, NavLinkItem } from '../types';

import madeInIndiaImg from '../assets/images/badges/made-in-india.png';
import pciDssImg from '../assets/images/badges/pci-dss.png';
import sslSecureImg from '../assets/images/badges/ssl-secure.png';

import visaImg from '../assets/images/cards/visa.png';
import mastercardImg from '../assets/images/cards/mastercard.png';
import rupayImg from '../assets/images/cards/rupay.png';
import amexImg from '../assets/images/cards/amex.png';
import dinersImg from '../assets/images/cards/diners.png';

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Support', to: '/support' },
  // { label: 'Blogs', to: '/blogs' },
];

export const FOOTER_QUICK_LINKS: FooterLinkItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Payments', to: '/', scrollTarget: 'how' },
  // { label: 'Blogs', to: '/blogs' },
  { label: 'Support', to: '/support' },
  { label: 'FAQs', to: '/support' },
];

export const FOOTER_LEGAL_LINKS: string[] = [
  'Privacy Policy',
  'Terms and Conditions',
  'Refund and Cancellation Policy',
  'Delete Your Account',
];

export const TRUST_BADGES: BadgeItem[] = [
  { alt: 'Made in India', src: madeInIndiaImg, imgHeightClass: 'h-[44px] sm:h-[52px]' },
  { alt: 'PCI-DSS Compliant', src: pciDssImg, imgHeightClass: 'h-[28px] sm:h-[32px]' },
  { alt: 'SSL Secure', src: sslSecureImg, imgHeightClass: 'h-[42px] sm:h-[50px]' },
];

export const ACCEPTED_CARDS: BadgeItem[] = [
  { alt: 'Visa', src: visaImg, imgHeightClass: 'h-[18px] sm:h-[20px]' },
  { alt: 'Mastercard', src: mastercardImg, imgHeightClass: 'h-[30px] sm:h-[34px]' },
  { alt: 'RuPay', src: rupayImg, imgHeightClass: 'h-[20px] sm:h-[22px]' },
  { alt: 'American Express', src: amexImg, imgHeightClass: 'h-[30px] sm:h-[34px]' },
  { alt: 'Diners Club International', src: dinersImg, imgHeightClass: 'h-[34px] sm:h-[40px]' },
];

export const CONTACT_INFO = {
  email: 'contact@grievance.in',
  phoneDisplay: '+91 7598210080',
  phoneHref: 'tel:+91 7598210080',
};