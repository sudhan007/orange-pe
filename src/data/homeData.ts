import type {
  AppBenefitItem,
  FeatureCardItem,
  PhoneQuickAction,
  PhoneTransaction,
  PossibilityItem,
  StatItem,
  StepItem,
} from '../types';

export const HERO_STATS: StatItem[] = [
  { icon: 'users', value: '1M+', label: 'Trusted Users' },
  { icon: 'star', value: '4.8', starSuffix: true, label: 'App Rating', isOrange: true },
  { icon: 'wallet', value: '₹500 Cr+', label: 'Successful Settlements' },
  { icon: 'headphones', value: '24/7', label: 'Customer Support', isOrange: true },
];

export const PHONE_QUICK_ACTIONS: PhoneQuickAction[] = [
  {
    variant: 'edu',
    icon: 'cap',
    title: 'Education',
    subtitle: 'School & college fees',
  },
  {
    variant: 'rent',
    icon: 'home',
    title: 'Rent',
    subtitle: 'Pay your landlord',
  },
  {
    variant: 'rew',
    icon: 'gift',
    title: 'Rewards',
    subtitle: 'Cashback offers',
  },
];

export const PHONE_TRANSACTIONS: PhoneTransaction[] = [
  {
    icon: 'home',
    iconVariant: 'orange',
    title: 'House Rent',
    time: 'Today, 10:24 AM',
    amount: '₹22,000',
    status: 'Settled',
  },
  {
    icon: 'cap',
    iconVariant: 'purple',
    title: 'Semester Fees',
    time: 'Yesterday, 6:10 PM',
    amount: '₹35,400',
    status: 'Processing',
    isPending: true,
  },
  {
    icon: 'gift',
    iconVariant: 'gold',
    title: 'Cashback',
    time: 'On eligible payment',
    amount: '+₹250',
    status: 'Credited',
  },
];

export const WHY_XOPAY: FeatureCardItem[] = [
  {
    num: '01',
    icon: 'gift',
    title: 'Rewards That Excite',
    description:
      'Enjoy exciting cashback offers and rewarding benefits on eligible transactions. Keep an eye on the latest offers and make more of your payments.',
  },
  {
    num: '02',
    icon: 'file',
    title: 'Payments Made Easy to Track',
    description:
      'Stay informed about your transactions with accessible payment details and status updates, helping you keep track of your payment activity.',
    isOrange: true,
  },
  {
    num: '03',
    icon: 'clock',
    title: 'Settlements You Can Track',
    description:
      'Get updates on your payment settlement status and understand the applicable settlement timeline for your selected priority.',
  },
  {
    num: '04',
    icon: 'shield',
    title: 'Security You Can Trust',
    description:
      'Secure payment processes, responsible handling of information, and clear communication throughout your payment journey.',
    isOrange: true,
  },
];

export const POSSIBILITIES: PossibilityItem[] = [
  { icon: 'card', title: 'Easy Credit Card Payments' },
  { icon: 'sliders', title: 'Flexible Settlement Priorities', isOrange: true },
  { icon: 'lock', title: 'Safe and Secure Payments' },
  { icon: 'gift', title: 'Exciting Rewards and Cashback', isOrange: true },
];

export const CREDIT_CARD_BENEFITS: FeatureCardItem[] = [
  {
    num: '01',
    icon: 'clock',
    title: 'Up to 45 Days of Credit',
    description:
      "Pay your rent or fees today and repay later, with up to 45 days of credit depending on your card's billing cycle.",
  },
  {
    num: '02',
    icon: 'star',
    title: 'Earn Reward Points',
    description:
      "Turn big, regular payments into reward points or cashback, as per your card issuer's reward programme.",
    isOrange: true,
  },
  {
    num: '03',
    icon: 'activity',
    title: 'Build Your CIBIL Health',
    description:
      'Paying your card bill on time helps build a healthy credit history and supports your CIBIL score.',
  },
  {
    num: '04',
    icon: 'gift',
    title: 'Exclusive Offers',
    description:
      'Unlock exciting Orange Pe offers, including convenience fee discounts on eligible payments.',
    isOrange: true,
  },
];

export const HOW_IT_WORKS_STEPS: StepItem[] = [
  {
    step: 1,
    icon: 'login',
    title: 'Log In to Orange Pe',
    description: 'Open the Orange Pe app and log in to your account to get started.',
  },
  {
    step: 2,
    icon: 'usercheck',
    title: 'Complete Your KYC',
    description:
      'Complete the required KYC verification process to access the applicable services.',
  },
  {
    step: 3,
    icon: 'userplus',
    title: 'Add Your Institute Acconts',
    description:
      'Enter the required accounts details and ensure the information is accurate before proceeding.',
  },
  {
    step: 4,
    icon: 'send',
    title: 'Initiate Your Payment',
    description:
      'Enter payment details, review the convenience fee and settlement information, and confirm.',
  },
];

export const APP_BENEFITS_LEFT: AppBenefitItem[] = [
  {
    icon: 'card',
    title: 'Pay with Your Credit Card',
    description:
      'Use your credit card to pay eligible education fees and rent, all from one app.',
  },
  {
    icon: 'sliders',
    title: 'Flexible Settlement Priorities',
    description:
      'Choose the settlement priority that suits you, with clear timelines shown in the app.',
    isOrange: true,
  },
  {
    icon: 'activity',
    title: 'Easy Payment Tracking',
    description: 'Stay informed with status updates whenever you need them.',
  },
];

export const APP_BENEFITS_RIGHT: AppBenefitItem[] = [
  {
    icon: 'gift',
    title: 'Cashback & Rewards',
    description:
      'Unlock exciting cashback and promotional offers on eligible payments.',
    isOrange: true,
  },
  {
    icon: 'shield',
    title: 'Secure by Design',
    description:
      'Payments are verified under PCI-DSS and SSL technology to keep your information safe.',
  },
  {
    icon: 'headphones',
    title: '24/7 Access & Support',
    description: 'Use the app anytime, with our support team ready to help.',
    isOrange: true,
  },
];

export const ABOUT_MINI_CARDS = [
  {
    icon: 'cap' as const,
    title: 'Education Fees',
    subtitle: 'Pay eligible fees with your credit card',
    bgClass: 'bg-purple',
  },
  {
    icon: 'home' as const,
    title: 'Rent Payments',
    subtitle: 'Simple, trackable rent payments',
    bgClass: 'bg-orange',
  },
  {
    icon: 'activity' as const,
    title: 'Settlement Visibility',
    subtitle: 'Know where your payment stands',
    bgClass: 'bg-ink',
  },
];

export const ABOUT_MISSION_CHECKS = [
  'Eligible cashback and promotional rewards.',
  'Referral campaigns and leaderboard rewards.',
  'Customer support through available channels.',
];
