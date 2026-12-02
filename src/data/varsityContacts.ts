import type { VarsityDirectoryGroup } from '../types/content';

export const VARSITY_DIRECTORY: VarsityDirectoryGroup[] = [
  {
    id: 'du',
    shortCode: 'DU',
    university: {
      bn: 'ঢাকা বিশ্ববিদ্যালয় (DU)',
      en: 'University of Dhaka (DU)',
    },
    location: {
      bn: 'ঢাকা',
      en: 'Dhaka',
    },
    contacts: [
      {
        id: 'du-1',
        name: { bn: 'আব্দুল্লাহ আল মামুন', en: 'Abdullah Al Mamun' },
        department: { bn: 'ইসলামিক স্টাডিজ', en: 'Islamic Studies' },
        phone: '01700-000101',
      },
      {
        id: 'du-2',
        name: { bn: 'তাওহীদুল ইসলাম', en: 'Tawhidul Islam' },
        department: { bn: 'ফলিত রসায়ন', en: 'Applied Chemistry' },
        phone: '01700-000102',
      },
    ],
  },
  {
    id: 'buet',
    shortCode: 'BUET',
    university: {
      bn: 'বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (BUET)',
      en: 'Bangladesh University of Engineering & Technology (BUET)',
    },
    location: {
      bn: 'ঢাকা',
      en: 'Dhaka',
    },
    contacts: [
      {
        id: 'buet-1',
        name: { bn: 'মাহমুদুল হাসান', en: 'Mahmudul Hasan' },
        department: { bn: 'তড়িৎকৌশল (EEE)', en: 'Electrical & Electronic Engineering' },
        phone: '01700-000201',
      },
      {
        id: 'buet-2',
        name: { bn: 'সাফওয়ান আহমেদ', en: 'Safwan Ahmed' },
        department: { bn: 'পুরকৌশল (CE)', en: 'Civil Engineering' },
        phone: '01700-000202',
      },
    ],
  },
  {
    id: 'ju',
    shortCode: 'JU',
    university: {
      bn: 'জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU)',
      en: 'Jahangirnagar University (JU)',
    },
    location: {
      bn: 'সাভার, ঢাকা',
      en: 'Savar, Dhaka',
    },
    contacts: [
      {
        id: 'ju-1',
        name: { bn: 'রাশেদুল করিম', en: 'Rashedul Karim' },
        department: { bn: 'পদার্থবিজ্ঞান', en: 'Physics' },
        phone: '01800-000301',
      },
      {
        id: 'ju-2',
        name: { bn: 'নাজমুস সাকিব', en: 'Nazmus Sakib' },
        department: { bn: 'কম্পিউটার বিজ্ঞান', en: 'Computer Science' },
        phone: '01800-000302',
      },
    ],
  },
  {
    id: 'ru',
    shortCode: 'RU',
    university: {
      bn: 'রাজশাহী বিশ্ববিদ্যালয় (RU)',
      en: 'University of Rajshahi (RU)',
    },
    location: {
      bn: 'রাজশাহী',
      en: 'Rajshahi',
    },
    contacts: [
      {
        id: 'ru-1',
        name: { bn: 'সাইফুল্লাহ বিন তারেক', en: 'Saifullah Bin Tareq' },
        department: { bn: 'অর্থনীতি', en: 'Economics' },
        phone: '01800-000401',
      },
      {
        id: 'ru-2',
        name: { bn: 'ইব্রাহীম খলিল', en: 'Ibrahim Khalil' },
        department: { bn: 'গণিত', en: 'Mathematics' },
        phone: '01800-000402',
      },
    ],
  },
  {
    id: 'cu',
    shortCode: 'CU',
    university: {
      bn: 'চট্টগ্রাম বিশ্ববিদ্যালয় (CU)',
      en: 'University of Chittagong (CU)',
    },
    location: {
      bn: 'চট্টগ্রাম',
      en: 'Chattogram',
    },
    contacts: [
      {
        id: 'cu-1',
        name: { bn: 'হামিদুর রহমান', en: 'Hamidur Rahman' },
        department: { bn: 'আরবি সাহিত্য', en: 'Arabic Literature' },
        phone: '01900-000501',
      },
      {
        id: 'cu-2',
        name: { bn: 'জোবায়ের হোসাইন', en: 'Zobayer Hossain' },
        department: { bn: 'ব্যবস্থাপনা', en: 'Management' },
        phone: '01900-000502',
      },
    ],
  },
  {
    id: 'sust',
    shortCode: 'SUST',
    university: {
      bn: 'শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (SUST)',
      en: 'Shahjalal University of Science & Technology (SUST)',
    },
    location: {
      bn: 'সিলেট',
      en: 'Sylhet',
    },
    contacts: [
      {
        id: 'sust-1',
        name: { bn: 'আশরাফুল আলম', en: 'Ashraful Alam' },
        department: { bn: 'যন্ত্রকৌশল (ME)', en: 'Mechanical Engineering' },
        phone: '01900-000601',
      },
      {
        id: 'sust-2',
        name: { bn: 'মুহাইমিনুল ইসলাম', en: 'Muhaiminul Islam' },
        department: { bn: 'সফটওয়্যার ইঞ্জিনিয়ারিং', en: 'Software Engineering' },
        phone: '01900-000602',
      },
    ],
  },
];

export const CONTACTS_UI_COPY = {
  searchPlaceholder: {
    bn: 'ভার্সিটি, এলাকা বা সাথীর নাম দিয়ে খুঁজুন...',
    en: 'Search by university, city, or companion name...',
  },
  clearSearch: {
    bn: 'মুছুন',
    en: 'Clear',
  },
  callLabel: {
    bn: 'কল',
    en: 'Call',
  },
  copyLabel: {
    bn: 'কপি',
    en: 'Copy',
  },
  copiedLabel: {
    bn: 'কপি হয়েছে',
    en: 'Copied',
  },
  emptyTitle: {
    bn: 'কোনো মিল পাওয়া যায়নি',
    en: 'No matching campus found',
  },
  emptySubtitle: {
    bn: 'অন্য ভার্সিটির নাম বা ইংরেজি সংক্ষিপ্ত নাম (যেমন DU, BUET, RU) দিয়ে খুঁজে দেখুন।',
    en: 'Try searching with another university name, city, or short code (e.g. DU, BUET, RU).',
  },
  resetButton: {
    bn: 'সব দেখুন',
    en: 'Show all',
  },
} as const;
