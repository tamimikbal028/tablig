import type { VarsityDirectoryGroup } from '../types/content';

export const VARSITY_DIRECTORY: VarsityDirectoryGroup[] = [
  {
    id: 'du',
    shortCode: 'DU',
    university: 'ঢাকা বিশ্ববিদ্যালয় (DU)',
    location: 'ঢাকা',
    contacts: [
      {
        id: 'du-1',
        name: 'আব্দুল্লাহ আল মামুন',
        department: 'ইসলামিক স্টাডিজ',
        phone: '01700-000101',
      },
      {
        id: 'du-2',
        name: 'তাওহীদুল ইসলাম',
        department: 'ফলিত রসায়ন',
        phone: '01700-000102',
      },
    ],
  },
  {
    id: 'buet',
    shortCode: 'BUET',
    university: 'বাংলাদেশ প্রকৌশল বিশ্ববিদ্যালয় (BUET)',
    location: 'ঢাকা',
    contacts: [
      {
        id: 'buet-1',
        name: 'মাহমুদুল হাসান',
        department: 'তড়িৎকৌশল (EEE)',
        phone: '01700-000201',
      },
      {
        id: 'buet-2',
        name: 'সাফওয়ান আহমেদ',
        department: 'পুরকৌশল (CE)',
        phone: '01700-000202',
      },
    ],
  },
  {
    id: 'ju',
    shortCode: 'JU',
    university: 'জাহাঙ্গীরনগর বিশ্ববিদ্যালয় (JU)',
    location: 'সাভার, ঢাকা',
    contacts: [
      {
        id: 'ju-1',
        name: 'রাশেদুল করিম',
        department: 'পদার্থবিজ্ঞান',
        phone: '01800-000301',
      },
      {
        id: 'ju-2',
        name: 'নাজমুস সাকিব',
        department: 'কম্পিউটার বিজ্ঞান',
        phone: '01800-000302',
      },
    ],
  },
  {
    id: 'ru',
    shortCode: 'RU',
    university: 'রাজশাহী বিশ্ববিদ্যালয় (RU)',
    location: 'রাজশাহী',
    contacts: [
      {
        id: 'ru-1',
        name: 'সাইফুল্লাহ বিন তারেক',
        department: 'অর্থনীতি',
        phone: '01800-000401',
      },
      {
        id: 'ru-2',
        name: 'ইব্রাহীম খলিল',
        department: 'গণিত',
        phone: '01800-000402',
      },
    ],
  },
  {
    id: 'cu',
    shortCode: 'CU',
    university: 'চট্টগ্রাম বিশ্ববিদ্যালয় (CU)',
    location: 'চট্টগ্রাম',
    contacts: [
      {
        id: 'cu-1',
        name: 'হামিদুর রহমান',
        department: 'আরবি সাহিত্য',
        phone: '01900-000501',
      },
      {
        id: 'cu-2',
        name: 'জোবায়ের হোসাইন',
        department: 'ব্যবস্থাপনা',
        phone: '01900-000502',
      },
    ],
  },
  {
    id: 'sust',
    shortCode: 'SUST',
    university: 'শাহজালাল বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (SUST)',
    location: 'সিলেট',
    contacts: [
      {
        id: 'sust-1',
        name: 'আশরাফুল আলম',
        department: 'যন্ত্রকৌশল (ME)',
        phone: '01900-000601',
      },
      {
        id: 'sust-2',
        name: 'মুহাইমিনুল ইসলাম',
        department: 'সফটওয়্যার ইঞ্জিনিয়ারিং',
        phone: '01900-000602',
      },
    ],
  },
];

export const CONTACTS_UI_COPY = {
  searchPlaceholder: 'ভার্সিটি, এলাকা বা সাথীর নাম দিয়ে খুঁজুন...',
  clearSearch: 'ক্লিয়ার করুন',
  callLabel: 'কল',
  copyLabel: 'কপি',
  copiedLabel: 'কপি হয়েছে',
  emptyTitle: 'কোনো মিল পাওয়া যায়নি',
  emptySubtitle: 'অন্য ভার্সিটির নাম বা সংক্ষিপ্ত নাম (যেমন DU, BUET, RU) দিয়ে খুঁজে দেখুন।',
  resetButton: 'সব দেখুন',
} as const;
