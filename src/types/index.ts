export type IconName =
  | 'shield'
  | 'gift'
  | 'card'
  | 'activity'
  | 'clock'
  | 'file'
  | 'users'
  | 'star'
  | 'headphones'
  | 'login'
  | 'usercheck'
  | 'userplus'
  | 'send'
  | 'crown'
  | 'award'
  | 'percent'
  | 'cap'
  | 'home'
  | 'mail'
  | 'phone'
  | 'arrow'
  | 'chev'
  | 'lock'
  | 'sliders'
  | 'wallet'
  | 'check'
  | 'download'
  | 'menu'
  | 'bell';

export interface NavLinkItem {
  label: string;
  to: string;
  scrollTarget?: string;
}

export interface FooterLinkItem {
  label: string;
  to: string;
  scrollTarget?: string;
  external?: boolean;
}

export interface BadgeItem {
  alt: string;
  src: string;
  imgHeightClass: string;
}

export interface StatItem {
  icon: IconName;
  value: string;
  starSuffix?: boolean;
  label: string;
  isOrange?: boolean;
}

export interface FeatureCardItem {
  num: string;
  icon: IconName;
  title: string;
  description: string;
  isOrange?: boolean;
}

export interface PossibilityItem {
  icon: IconName;
  title: string;
  isOrange?: boolean;
}

export interface StepItem {
  step: number;
  icon: IconName;
  title: string;
  description: string;
}

export interface AppBenefitItem {
  icon: IconName;
  title: string;
  description: string;
  isOrange?: boolean;
}

export interface PhoneQuickAction {
  variant: 'edu' | 'rent' | 'rew';
  icon: IconName;
  title: string;
  subtitle: string;
}

export interface PhoneTransaction {
  icon: IconName;
  iconVariant: 'purple' | 'orange' | 'gold';
  title: string;
  time: string;
  amount: string;
  status: string;
  isPending?: boolean;
}

export interface FaqEntry {
  question: string;
  answer: string;
  linkText?: string;
  linkHref?: string;
  answerAfterLink?: string;
}

export type FaqCategory =
  | 'General'
  | 'Getting Started & KYC'
  | 'Payments & Settlement'
  | 'Security & Account'
  | 'Refund';

export type BlogCategory =
  | 'All'
  | 'Education Fee Payments'
  | 'Rent Payments'
  | 'Credit Card Tips'
  | 'Digital Payments'
  | 'Payment Security'
  | 'Rewards and Offers'
  | 'Orange Pe Updates';

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'ul'; items: { bold?: string; text: string }[] }
  | { type: 'ol'; items: string[] }
  | { type: 'callout'; before: string; bold: string; after: string };

export interface BlogPost {
  slug: string;
  cat: Exclude<BlogCategory, 'All'>;
  icon: IconName;
  gradient: 't1' | 't2' | 't3' | 't4';
  image?: string;
  read: string;
  title: string;
  desc: string;
  cta: string;
  blocks: ArticleBlock[];
}
