import type { ServiceType } from '../lib/validation';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  requestServiceType: ServiceType;
  details: string;
  highlights: string[];
  iconName: 'store' | 'fileText' | 'layoutGrid' | 'truck';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'online-pharmacy',
    number: '01',
    title: 'Online Pharmacy',
    shortDescription: 'Convenient pharmacy services and medicine ordering.',
    requestServiceType: 'Online Pharmacy Order',
    details:
      'Order prescribed medicines and everyday pharmacy essentials without waiting in queues. Our team coordinates directly with trusted pharmacy partners to verify availability and prepare your order carefully.',
    highlights: [
      'Genuine sourced medicines through trusted pharmacy partnerships',
      'Clear confirmation of availability before dispatch',
      'Support for recurring monthly family medicine lists',
    ],
    iconName: 'store',
  },
  {
    id: 'prescription-sharing',
    number: '02',
    title: 'Prescription Sharing',
    shortDescription: 'Share your prescription for assistance with your medicine requirements.',
    requestServiceType: 'Prescription Sharing',
    details:
      'Simply upload a clear photo or PDF of your doctor’s prescription through our secure request form. Our team reviews the required items, confirms details with you, and prepares everything accurately.',
    highlights: [
      'Accepts clear photos (JPG, PNG, WEBP) and PDF prescriptions',
      'Prompt follow-up to confirm availability and packaging preferences',
      'Handled confidentially for your privacy and peace of mind',
    ],
    iconName: 'fileText',
  },
  {
    id: 'daily-pill-box',
    number: '03',
    title: 'Daily Pill Box Organization',
    shortDescription: 'Organized medication support according to the supplied prescription.',
    requestServiceType: 'Daily Pill Box Organization',
    details:
      'Designed especially for patients taking multiple daily medicines or elderly family members. Medicines are neatly arranged into clearly labeled daily compartments strictly following your supplied prescription and professional guidance.',
    highlights: [
      '21-compartment weekly layout organized by day and time of day',
      'Strictly follows the customer’s supplied prescription schedule',
      'Reduces confusion and missed or duplicated doses at home',
    ],
    iconName: 'layoutGrid',
  },
  {
    id: 'medicine-delivery',
    number: '04',
    title: 'Medicine Delivery',
    shortDescription: 'Convenient delivery within supported service areas.',
    requestServiceType: 'Medicine Delivery',
    details:
      'Receive sealed, carefully handled medicine packages directly at your doorstep across supported sectors and neighbourhoods in Rawalpindi and Islamabad.',
    highlights: [
      'Covered across Rawalpindi and Islamabad service zones',
      'Tamper-evident, carefully packed medicine parcels',
      'Clear communication from order confirmation to arrival',
    ],
    iconName: 'truck',
  },
];

export interface PillSlotDay {
  day: string;
  short: string;
}

export const WEEK_DAYS: PillSlotDay[] = [
  { day: 'Monday', short: 'Mon' },
  { day: 'Tuesday', short: 'Tue' },
  { day: 'Wednesday', short: 'Wed' },
  { day: 'Thursday', short: 'Thu' },
  { day: 'Friday', short: 'Fri' },
  { day: 'Saturday', short: 'Sat' },
  { day: 'Sunday', short: 'Sun' },
];

export interface TimeWindow {
  id: 'morning' | 'noon' | 'evening';
  label: string;
  exampleTiming: string;
  guidanceNote: string;
}

export const TIME_WINDOWS: TimeWindow[] = [
  {
    id: 'morning',
    label: 'Morning',
    exampleTiming: 'Post-breakfast schedule',
    guidanceNote:
      'Arranged strictly per the morning instructions written on the supplied prescription.',
  },
  {
    id: 'noon',
    label: 'Afternoon',
    exampleTiming: 'Midday schedule',
    guidanceNote:
      'Separated clearly from morning and evening doses so midday tablets are never overlooked.',
  },
  {
    id: 'evening',
    label: 'Evening',
    exampleTiming: 'Dinner / bedtime schedule',
    guidanceNote:
      'Packed in the evening compartment exactly as specified on the customer’s supplied prescription.',
  },
];

export interface HowItWorksStep {
  number: string;
  title: string;
  description: string;
  iconName: 'upload' | 'checkCircle' | 'packageCheck' | 'mapPin';
}

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    number: '01',
    title: 'Share Your Prescription.',
    description:
      'Submit your prescription image or PDF along with your contact details and medicine notes.',
    iconName: 'upload',
  },
  {
    number: '02',
    title: 'Confirm Your Requirements.',
    description:
      'Our team reviews your request, confirms medicine availability, and clarifies any packaging preferences.',
    iconName: 'checkCircle',
  },
  {
    number: '03',
    title: 'Medicine Preparation.',
    description:
      'Medicines are prepared with care—including optional 21-compartment daily pill box organization per your prescription.',
    iconName: 'packageCheck',
  },
  {
    number: '04',
    title: 'Delivery.',
    description:
      'Your sealed order is delivered directly to your address within Rawalpindi and Islamabad.',
    iconName: 'mapPin',
  },
];

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName: 'fileCheck' | 'calendarCheck' | 'sparkles' | 'shieldCheck';
}

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    title: 'Convenient Prescription Sharing.',
    description:
      'Send your prescription directly through our online form without unnecessary trips or long pharmacy waits.',
    iconName: 'fileCheck',
  },
  {
    title: 'Organized Medication Support.',
    description:
      'Clear daily pill box sorting prepared strictly from your supplied prescription to support consistent routines.',
    iconName: 'calendarCheck',
  },
  {
    title: 'Simplified Medicine Ordering.',
    description:
      'Straightforward ordering designed for busy individuals, caregivers, and families managing ongoing care.',
    iconName: 'sparkles',
  },
  {
    title: 'Trusted Pharmacy Partnership.',
    description:
      'Medicines are fulfilled through dependable pharmacy partnerships with attentive care at every step.',
    iconName: 'shieldCheck',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'order-medicines',
    question: 'How can I order medicines?',
    answer:
      'Click "Order Medicines" or scroll to the request form below, enter your name, phone number, delivery area, and medicine details, and attach your prescription if applicable. Our team will reach out to confirm your requirements before dispatch.',
  },
  {
    id: 'share-prescription',
    question: 'How do I share my prescription?',
    answer:
      'You can attach a clear photo (JPG, PNG, or WEBP) or PDF copy of your doctor’s prescription directly in the Contact & Order form. All uploads are validated for file safety and reviewed confidentially by our team.',
  },
  {
    id: 'daily-pill-box',
    question: 'What is the daily pill box service?',
    answer:
      'Our daily pill box service organizes your medicines into a clearly labeled 21-compartment weekly organizer (Monday–Sunday, Morning, Afternoon, and Evening) strictly according to your supplied prescription and professional guidance. AmirMeds never changes dosages or alters a prescription.',
  },
  {
    id: 'elderly-family',
    question: 'Can I arrange medicines for elderly family members?',
    answer:
      'Yes. Many families use AmirMeds to coordinate prescriptions, weekly pill box organization, and doorstep delivery for parents or elderly relatives living in Rawalpindi and Islamabad.',
  },
  {
    id: 'service-areas',
    question: 'Which areas do you serve?',
    answer:
      'AmirMeds currently serves customers across Rawalpindi and Islamabad. You can use the Delivery Availability checker in the Service Areas section to verify your specific sector or neighbourhood.',
  },
  {
    id: 'contact-amirmeds',
    question: 'How can I contact AmirMeds?',
    answer:
      'You can submit a request anytime through the Contact & Order form on this website, or connect with our official Instagram page (@amirmeds20) for general updates and inquiries.',
  },
];
