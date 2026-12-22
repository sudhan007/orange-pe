import type { FaqCategory, FaqEntry } from '../types';

export const FAQ_DATA: Record<FaqCategory, FaqEntry[]> = {
  General: [
    {
      question: 'What is Orange Pe?',
      answer:
        'Orange Pe is a digital payments platform designed to help users make supported payments, including education fees and rent, through the options available in the app. Services and eligibility may depend on the transaction and applicable terms.',
    },
    {
      question: 'What payments can I make using Orange Pe?',
      answer:
        'Orange Pe supports eligible Education payment and Rent payments, along with other payment services shown in the app.',
    },
    {
      question: 'Is Orange Pe available 24/7?',
      answer:
        'Yes, you can access the Orange Pe app anytime. Our customer support team is available to assist you with your queries.',
    },
  ],
  'Getting Started & KYC': [
    {
      question: 'How do I get started with Orange Pe?',
      answer:
        'Download Orange Pe from the official App Store/Play Store and register using your mobile number. Complete your KYC verification securely using your Aadhaar and PAN details, followed by video verification. For a step-by-step guide, watch our ',
      linkText: 'KYC Process Video',
      linkHref: 'https://youtube.com/shorts/vIycLi9gGbE?feature=share',
      answerAfterLink: '.',
    },
    {
      question: 'Why does Orange Pe ask for KYC or identity details?',
      answer:
        'KYC helps Orange Pe verify your identity, support secure transactions, and meet applicable compliance requirements. Please provide valid details and complete the verification process to access eligible services.',
    },
    {
      question: 'What should I do if my KYC verification is pending or unsuccessful?',
      answer:
        'Check your verification status in the Orange Pe app. If the issue persists, please contact our customer support team through the official support channel for assistance.',
    },
    {
      question: 'Can I use every feature before completing KYC?',
      answer:
        'No, you must complete KYC verification before initiating a payment on Orange Pe. Follow the instructions in the app to complete your verification.',
    },
  ],
  'Payments & Settlement': [
    {
      question: 'Can I pay Education fees using a credit card?',
      answer:
        'Yes, Orange Pe allows you to pay eligible education fees using a credit card. Simply add your institute details in the app and follow the payment instructions to complete your transaction.',
    },
    {
      question: 'Can I pay Rent using a credit card?',
      answer:
        "Yes, Orange Pe allows you to make eligible rent payments using a credit card. Simply add your landlord's details in the app and follow the payment instructions to complete your transaction.",
    },
    {
      question: 'What fees will I be charged?',
      answer:
        'Any applicable convenience fee and other charges should be displayed before you confirm a payment. Review the final amount and fee details in the app before proceeding.',
    },
    {
      question: 'How long does settlement take?',
      answer:
        'Settlement time depends on the priority selected at the time of payment. Each priority has a different settlement timeline, which is displayed in the Orange Pe app. Please check your selected priority for the expected settlement time.',
    },
    {
      question: 'How can I track my payment?',
      answer:
        'Please check the Transaction History section in the Orange Pe app to view your latest transaction status and details.',
    },
    {
      question: 'My payment is pending or failed. What should I do?',
      answer:
        'Check your transaction status in the Orange Pe app before making another payment to avoid duplicate transactions. If the issue persists, contact Orange Pe support with your transaction details for assistance.',
    },
  ],
  'Security & Account': [
    {
      question: 'Is my information safe with Orange Pe?',
      answer:
        'Yes, Orange Pe is completely secure as all financial transactions are verified under PCI-DSS and SSL technology.',
    },
    {
      question: 'How can I protect my Orange Pe account?',
      answer:
        'Keep login credentials and verification codes private, use a secure device, and never share sensitive account details with anyone claiming to be support. Contact Orange Pe if you notice activity you do not recognise.',
    },
    {
      question: 'What should I do if I cannot access my account?',
      answer:
        'Follow the account-recovery instructions in the app. If you still cannot sign in, contact Orange Pe support using the official contact details.',
    },
    {
      question: 'Can I update my registered details?',
      answer:
        'Currently, Orange Pe does not support updating registered details directly through the app. Please contact Orange Pe customer support for assistance with any changes.',
    },
  ],
  Refund: [
    {
      question: 'Can I cancel a payment after it is completed?',
      answer:
        'Yes, you can request a cancellation for a completed payment. An additional 1% cancellation fee will be deducted from the settlement amount. The refund will be credited to your original payment source within 5–7 bank working days.',
    },
    {
      question: 'What happens if a payment fails but the amount is debited?',
      answer:
        'Check the transaction status first. If the amount was debited and the transaction remains unresolved, contact Orange Pe support with the transaction reference and relevant details. Reversals or refunds are handled according to the applicable policy and payment-partner process.',
    },
    {
      question: 'How long does a refund take?',
      answer:
        'Refunds are usually credited to your original payment source within 5–7 bank working days. The actual time may vary depending on your bank or payment provider.',
    },
  ],
};

export const FAQ_CATEGORIES = Object.keys(FAQ_DATA) as FaqCategory[];

export const HOME_FAQS: FaqEntry[] = [
  FAQ_DATA.General[0],
  FAQ_DATA['Payments & Settlement'][0],
  FAQ_DATA['Payments & Settlement'][1],
  FAQ_DATA['Payments & Settlement'][3],
  FAQ_DATA['Security & Account'][0],
];
