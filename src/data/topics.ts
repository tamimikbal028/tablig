import type { TopicData, TopicId, TopicSection } from '../types/content';

function createEmptySections(prefix: string, count: number): TopicSection[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `${prefix}-${idx + 1}`,
    number: idx + 1,
  }));
}

export const TOPICS: TopicData[] = [
  {
    id: 'six-sifat',
    order: 1,
    collapsibleCards: true,
    title: {
      bn: '৬ সিফাত',
      en: 'Six Sifat',
    },
    intro: [
      {
        bn: "নাহমাদুহু ওয়ানুসাল্লী আলা রাসুলিহিল কারীম। আম্মা বা'দ। আল্লাহ সুবহানাহু ওয়া তাআলার অশেষ মায়া, দয়া, ফযল, করম এবং এহসান যে আমরা আশরাফুল মাকলুকাত, দ্বীন ইসলামের অনুসারী এবং বিশ্বনবী হযরত মুহাম্মাদ (সাঃ) এর উম্মত। পৃথিবীর সর্বকালের সর্বশ্রেষ্ঠ মানব হযরত মুহাম্মদ (সাঃ) এর উপর শতকোটি দুরুদ ও সালাম। সাহাবা আজমাইন হুজুর পাক (সাঃ) এর সোহবতে থাকতে পেরে অসংখ্য গুণে গুণাণ্নিত ছিলেন। তার মধ্যে কয়েকটি গুণের উপর মেহনত করে আমল করতে পারলে দ্বীনের উপর চলা সহজ হয়।",
        en: "Nahmaduhu wa nusalli 'ala Rasulihil Karim. Amma ba'd. It is through the boundless mercy, compassion, grace, generosity, and favor of Allah Subhanahu wa Ta'ala that we are the noblest of creation (Ashraful Makhluqat), followers of the religion of Islam, and part of the Ummah of the Prophet of the worlds, Hazrat Muhammad (SAW). Countless blessings and salutations upon the greatest human being of all time, Hazrat Muhammad (SAW). Blessed with the companionship of the noble Prophet (SAW), the Sahaba (RA) were adorned with countless virtues. If we strive to practice and embody a few of these qualities, following the path of Deen becomes easy.",
      },
    ],
    sections: [
      {
        id: 'six-sifat-1',
        number: 1,
        heading: {
          bn: 'কালেমা',
          en: 'Kalimah',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'উদ্দেশ্য', en: 'Objective' },
                body: {
                  bn: '“লা ইলাহা ইল্লাল্লাহু মুহাম্মাদুর রসুলুল্লাহ” অর্থ— আল্লাহ ছাড়া কোন মা’বুদ নাই, হযরত মুহাম্মদ সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম আল্লাহর রাসূল। আমরা যা কিছু দেখি বা না দেখি, আল্লাহ ছাড়া সবকিছুই মাখলুক (সৃষ্ট)। মাখলুক কিছুই করতে পারেনা আল্লাহর হুকুম ছাড়া। আল্লাহ সবকিছু করতে পারেন মাখলুক ছাড়া। একমাত্র হুজুর সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম এর তরীকাতেই রয়েছে দুনিয়া ও আখিরাতের শান্তি ও কামিয়াবী (সফলতা)।',
                  en: '"La ilaha illallahu Muhammadur Rasulullah" means: There is none worthy of worship except Allah, and Hazrat Muhammad (SAW) is the Messenger of Allah. Everything we see or do not see, other than Allah, is creation (Makhluq). Creation can do nothing without the command of Allah, while Allah can do everything without creation. True peace and success in this world and the Hereafter lie solely in the way of the Prophet (SAW).',
                },
              },
              {
                label: { bn: 'ফায়দা', en: 'Virtues & Benefits' },
                items: [
                  {
                    bn: 'রসুল ﷺ নবুয়তের প্রথমদিকে এই বলে দাওয়াত দিতেন, তোমরা বলো, লা ইলাহা ইল্লাল্লাহ এবং সফলকাম হয়ে যাও।',
                    en: 'In the early days of Prophethood, the Messenger ﷺ called people saying: "Say La ilaha illallah and you will be successful."',
                  },
                  {
                    bn: 'যে ব্যক্তি ইয়াক্বিন ও এখলাসের সাথে এ কালেমা পাঠ করবে, আল্লাহ তার পূর্বের সমস্ত গুনাহ মাফ করে দিবেন।',
                    en: 'Whoever recites this Kalimah with conviction (Yaqin) and sincerity (Ikhlas), Allah will forgive all of their past sins.',
                  },
                  {
                    bn: 'যে ব্যক্তি এ কালেমা দৈনিক ১০০ বার পাঠ করবে, ক্বিয়ামতের দিন তার চেহারা পূর্ণিমার চাঁদের মতো উজ্জ্বল করে ওঠানো হবে।',
                    en: 'Whoever recites this Kalimah 100 times daily will be raised on the Day of Judgment with a face shining like the full moon.',
                  },
                  {
                    bn: 'ঈমানের ৭৭টি শাখার মধ্যে সর্বোচ্চ শাখা হলো কালেমা তাইয়্যেবা।',
                    en: 'Among the 77 branches of Iman, the highest branch is Kalimah Tayyibah.',
                  },
                  {
                    bn: 'আফদল যিকির হলো কালিমা তাইয়্যেবা।',
                    en: 'The best form of remembrance (Zikr) is Kalimah Tayyibah.',
                  },
                  {
                    bn: 'হুজুর সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেন, নুহ (আঃ) নিজের ছেলেকে এভাবে নসীহত করতেন, যদি সমগ্র আসমান যমীন এক পাল্লায় রাখা হয় আর "লা ইলাহা ইল্লাল্লাহ" অপর পাল্লায় রাখা হয়, তবে কালেমার পাল্লাই ভারী হবে।',
                    en: 'The Prophet (SAW) said that Nuh (AS) advised his son: "If all the heavens and the earth were placed on one side of a scale and \'La ilaha illallah\' on the other, the side of the Kalimah would outweigh them."',
                  },
                ],
              },
              {
                label: { bn: 'হাসিলের তরীকা', en: 'Way to Attain' },
                body: {
                  bn: 'এ কালেমা আমরা বেশী বেশী পাঠ করে দিলের মধ্যে ইয়াক্বীন পয়দা করি এবং লাভ জেনে অপর ভাইকে দাওয়াত দেই ও দোয়া করি। এই কালেমাকে পৃথিবীর বুকে বুলন্দ করার জন্য কালেমার দাওয়াত নিয়ে সারা বিশ্বে ছড়িয়ে পড়ি।',
                  en: 'Let us recite this Kalimah abundantly to build firm conviction in our hearts, learn its virtues, invite our fellow brothers to it, and make dua. Let us go forth across the world with the call of this Kalimah so that it is established upon the earth.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'six-sifat-2',
        number: 2,
        heading: {
          bn: 'নামায',
          en: 'Salah (Prayer)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'উদ্দেশ্য', en: 'Objective' },
                body: {
                  bn: 'আল্লাহ তাআলার গায়েবী খাজানা থেকে কোনোকিছু চেয়ে নেয়ার মাধ্যম হচ্ছে আমল। আর আমলের মধ্যে সবচেয়ে গুরুত্বপূর্ণ আমল হলো নামায। হুজুর পাক ﷺ যেভাবে নামায পড়তেন এবং সাহাবা আজমাঈনগনকে যেভাবে নামায শিক্ষা দিয়েছেন, সেভাবে নামায পড়ার যোগ্যতা অর্জন করার চেষ্টা করা।',
                  en: 'Righteous deeds (Amal) are the means of drawing from the unseen treasures of Allah Ta\'ala, and the most important of all deeds is Salah. Our objective is to strive to acquire the ability to offer Salah in the exact manner the Prophet ﷺ offered it and taught it to the Sahaba (RA).',
                },
              },
              {
                label: { bn: 'ফায়দা', en: 'Virtues & Benefits' },
                items: [
                  {
                    bn: '৫ ওয়াক্ত নামায পড়া ফরজ। জামাতে আদায় করা ওয়াজিব অথবা সুন্নতে মুআক্কাদা।',
                    en: 'Offering the five daily prayers is Fard (obligatory), and offering them in congregation is Wajib or Sunnah Mu\'akkadah.',
                  },
                  {
                    bn: 'আল্লাহ তাআলা বলছেন, নিশ্চয় আমি আপনার উম্মতের উপর ৫ ওয়াক্ত নামায ফরজ করেছি। আর আমি ওয়াদা করছি, যে প্রত্যেক নামাজকে ওয়াক্তমতো যত্নসহকারে আদায় করবে, আমি তাকে জান্নাতে প্রবেশ করাবো আর যে যত্নসহকারে আদায় করবে না, তার ব্যাপারে আল্লাহর কোনো ওয়াদা নেই। (সুনান আবু দাউদঃ ৪৩০)',
                    en: 'Allah Ta\'ala says: "Indeed, I have made five daily prayers obligatory upon your Ummah, and I have made a promise that whoever guards and performs them diligently at their appointed times, I will admit them into Paradise; and for the one who does not guard them, there is no promise from Allah." (Sunan Abu Dawud: 430)',
                  },
                  {
                    bn: 'ক্বেয়ামতের দিন সর্বপ্রথম নামাযের হিসাব নেওয়া হবে। যদি নামাযের হিসাব সঠিক থাকে তবে বাকী আমলও সঠিক বলে গণ্য হবে।',
                    en: 'On the Day of Judgment, the first deed to be accounted for will be Salah. If the account of Salah is sound, the rest of one\'s deeds will also be deemed sound.',
                  },
                  {
                    bn: 'যে ব্যক্তি ৪০ দিন জামাতে তাকবীরে উলার সাথে নামায পড়বে, সে দুটি পরোয়ানা লাভ করবেঃ (১) জাহান্নাম হতে রক্ষা এবং (২) মুনাফেকী হতে মুক্তি (তিরমিযি)।',
                    en: 'Whoever offers Salah in congregation for 40 days catching the opening Takbir (Takbir-e-Ula) will be granted two certificates of freedom: (1) protection from Hellfire, and (2) freedom from hypocrisy (Tirmidhi).',
                  },
                  {
                    bn: 'নামায হলো ঈমান ও কুফরের মধ্যে পার্থক্যকারী। একেবারেই নামায পরিত্যাগকারী কাফের।',
                    en: 'Salah is the distinction between Iman and Kufr; one who completely abandons Salah falls into disbelief.',
                  },
                ],
              },
              {
                label: { bn: 'হাসিলের তরীকা', en: 'Way to Attain' },
                body: {
                  bn: 'পাঁচ ওয়াক্ত নামায জামাতের সাথে আদায় করি। ওয়াজিব ও সুন্নতের এহতেমাম করি। উমুরী কাযা নামাযগুলো সময় সুযোগমত আদায় করি। নফল নামায বেশী বেশী পড়ি। নামাযের লাভ জেনে অপর ভাইকে দাওয়াত দেই এবং সমস্ত উম্মতে মুহাম্মদীর জন্য দোয়া করি।',
                  en: 'Let us perform all five daily prayers in congregation, observe Wajib and Sunnah prayers diligently, make up past missed prayers (Umri Qaza) as opportunity permits, and offer abundant Nafl prayers. Learning the virtues of Salah, let us invite our brothers to it and make dua for the entire Ummah of Muhammad (SAW).',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'six-sifat-3',
        number: 3,
        heading: {
          bn: 'ইলম ও যিকির',
          en: 'Ilm & Zikr (Knowledge & Remembrance)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'ইলমের উদ্দেশ্য', en: 'Objective of Ilm' },
                body: {
                  bn: 'আল্লাহ তায়ালা কখন কী আদেশ-নিষেধ করেছেন এবং হজুর পাক সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম এর তরীকা সম্পর্কে জেনে সে অনুযায়ী আমল করার চেষ্টা করা।',
                  en: 'To know what Allah Ta\'ala commands and prohibits in every situation and to learn the way of the Prophet (SAW), striving to act accordingly.',
                },
              },
              {
                label: { bn: 'ইলমের ফায়দা', en: 'Virtues of Ilm' },
                items: [
                  {
                    bn: 'কুরআন নাযিল শুরু হয়েছে "ইক্বরা" শব্দ দ্বারা, যার অর্থ পড়ো অর্থাৎ, ইল্ম অর্জন করো।',
                    en: 'The revelation of the Qur\'an began with the word "Iqra," meaning "Read"—that is, seek knowledge.',
                  },
                  {
                    bn: 'হাদিসে এসেছে, "প্রত্যেক মুসলিম নর-নারীর উপর দ্বীনী ইলম অর্জন করা ফরজ"',
                    en: 'It is stated in Hadith: "Seeking religious knowledge is obligatory upon every Muslim man and woman."',
                  },
                  {
                    bn: 'আল্লাহ তা\'আলা কুরআনে বলেছেন, "বলো, যে জানে আর যে জানে না তারা কি সমান?"',
                    en: 'Allah Ta\'ala says in the Qur\'an: "Say, are those who know equal to those who do not know?"',
                  },
                  {
                    bn: 'হুজুর পাক ﷺ এরশাদ করেন, যে ব্যক্তি ইলমে দ্বীন শিক্ষা করার জন্য কোনও পথ অবলম্বন করে, আল্লাহ তার জন্য বেহেশতের রাস্তাকে সহজ করে দেন। ফেরেস্তারা তার সম্মানে পাখা বিছিয়ে দেন। গর্তের পিঁপড়া থেকে শুরু করে সমুদ্রের মাছ পর্যন্ত তার জন্য মাগফেরাতের দুআ করতে থাকে। আর এ অবস্থায় মারা গেলে সে শহীদী মর্তবা লাভ করে।',
                    en: 'The Prophet ﷺ stated that whoever treads a path in search of religious knowledge, Allah makes the path to Paradise easy for them. The angels spread their wings in their honor, and everything from the ants in their holes to the fish in the sea prays for their forgiveness. If one passes away in this state, they attain the rank of a martyr.',
                  },
                  {
                    bn: 'ইলমের একটি অধ্যায় শিক্ষা করা, হাজার রাকাত নফল নামায পড়া হতেও উত্তম (ইবনে মাজাহ)।',
                    en: 'Learning a single chapter of knowledge is better than praying a thousand rak\'ahs of voluntary Salah (Ibn Majah).',
                  },
                ],
              },
              {
                label: { bn: 'হাসিল করার তরীকা', en: 'Way to Attain Ilm' },
                body: {
                  bn: 'ইলম আমরা দুভাবে শিখব। ফাজায়েলের ইলম ও মাসায়েলের ইলম। ফাজায়েলের ইলম আমরা তালিমের হালকা থেকে শিখব আর মাসায়েলের ইলম আমরা হক্কানী উলামাদের নিকট থেকে জানবো। ইলমের লাভ জেনে অপর ভাইকে দাওয়াত দিব এবং সমস্ত উম্মতে মুহাম্মদীর জন্য দোয়া করব।',
                  en: 'We shall learn knowledge in two ways: knowledge of virtues (Faza\'il) and knowledge of rulings (Masa\'il). We will learn Faza\'il from the gatherings of Ta\'lim, and Masa\'il from authentic righteous scholars (Haqqani Ulama). Learning the virtues of Ilm, let us invite our brothers and make dua for the entire Ummah of Muhammad (SAW).',
                },
              },
            ],
          },
          {
            parts: [
              {
                label: { bn: 'যিকিরের উদ্দেশ্য', en: 'Objective of Zikr' },
                body: {
                  bn: 'সর্বাবস্থায় আল্লাহর ধ্যান ও খেয়াল দিলের মধ্যে পয়দা রাখা।',
                  en: 'To maintain the awareness and remembrance of Allah in the heart at all times and in every condition.',
                },
              },
              {
                label: { bn: 'যিকিরের লাভ', en: 'Virtues of Zikr' },
                items: [
                  {
                    bn: 'আল্লাহ পাক কুরআনে কারীমে এরশাদ করেন “তোমরা আমাকে স্মরণ করো, আমিও তোমাদেরকে স্মরণ করবো (সূরা বাকারাহ-১৫২)।',
                    en: 'Allah Ta\'ala states in the Noble Qur\'an: "Remember Me, and I will remember you." (Surah Al-Baqarah: 152)',
                  },
                  {
                    bn: 'যে ব্যক্তি যিকির করতে করতে জিহবাকে তরতাজা রাখবে, কিয়ামতের দিন সে হাসতে হাসতে জান্নাতে প্রবেশ করবে।',
                    en: 'Whoever keeps their tongue moist with the remembrance of Allah will enter Paradise smiling on the Day of Judgment.',
                  },
                  {
                    bn: 'যে ব্যক্তি প্রতি নামাযের পর ‘সুবহানাল্লাহ’ ৩৩ বার, ‘আলহামদুলিল্লাহ’ ৩৩ বার, ‘আল্লাহু আকবার’ ৩৩ বার এবং ‘লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকালাহু লাহুল মুলকু, ওয়া লাহুল হামদু ওয়াহুওয়া আলা কুল্লি শাইয়িন কাদির’ একবার পড়বে, তার গুনাহসমূহ সমুদ্রের ফেনা সমতুল্য হলেও তা মাফ হয়ে যায় (মুসলিম)।',
                    en: 'Whoever recites "Subhanallah" 33 times, "Alhamdulillah" 33 times, "Allahu Akbar" 33 times, and "La ilaha illallahu wahdahu la sharika lahu, lahul mulku wa lahul hamdu wa huwa \'ala kulli shay\'in qadir" once after every prayer will have their sins forgiven even if they are like the foam of the sea (Muslim).',
                  },
                  {
                    bn: 'জান্নাতবাসীদের দুনিয়া নিয়ে কোনো আফসোস থাকবে না শুধুমাত্র ঐ সময়টুকু ব্যতীত যেটুকু তারা যিকির ব্যতীত কাটিয়েছে।',
                    en: 'The inhabitants of Paradise will have no regret over anything from the worldly life except for the moments they spent without the remembrance of Allah.',
                  },
                  {
                    bn: 'যে দিলে যিকির আছে সেই দিল জিন্দা, আর যে দিলে যিকির নাই সে দিল মুর্দা সমতুল্য।',
                    en: 'A heart filled with the remembrance of Allah is alive, whereas a heart devoid of Zikr is like the dead.',
                  },
                ],
              },
              {
                label: { bn: 'হাসীলের তরীকা', en: 'Way to Attain Zikr' },
                body: {
                  bn: 'শ্রেষ্ট যিকির লা-ইলাহা ইল্লাল্লাহ। উত্তম যিকির কুরআন তিলাওয়াত করা। সকাল বিকাল তিন তসবীহ আদায় করা। ‘সুবহানাল্লাহি ওয়াল হামদুলিল্লাহি ওয়ালা ইলাহা ইল্লাল্লাহু ওয়াল্লাহু আকবার’ (১০০ বার)। বেশি বেশি দরুদ পাঠ করা। যিকিরের লাভ জেনে সবাইকে দাওয়াত দেই ও দোয়া করি।',
                  en: 'The supreme Zikr is "La ilaha illallah," and the finest Zikr is reciting the Qur\'an. Let us observe the three morning and evening Tasbihs: "Subhanallahi wal-hamdulillahi wa la ilaha illallahu wallahu akbar" (100 times), and send abundant Durood upon the Prophet (SAW). Knowing the virtues of Zikr, let us invite everyone to it and make dua.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'six-sifat-4',
        number: 4,
        heading: {
          bn: 'ইকরামুল মুসলিমীন',
          en: 'Ikramul Muslimin (Honoring Muslims)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'উদ্দেশ্য', en: 'Objective' },
                body: {
                  bn: 'হর মাখলুকের উপর এহসান করা, প্রত্যেক মুসলমানের ক্বিমত বুঝে ক্বদর করা।',
                  en: 'To show kindness and excellence toward all creation, and to recognize the value and honor every Muslim accordingly.',
                },
              },
              {
                label: { bn: 'ফায়দা', en: 'Virtues & Benefits' },
                items: [
                  {
                    bn: 'মুমিনগণ পরস্পর ভাই ভাই। সুতরাং, তোমরা ভাইদের মধ্যে শান্তি স্থাপন করো, আর আল্লাহকে ভয় কর, যাতে তোমাদের প্রতি দয়া করা হয় (হুজুরাত-১০)।',
                    en: 'The believers are indeed brothers to one another; so make peace between your brothers and fear Allah, that you may receive mercy (Al-Hujurat: 10).',
                  },
                  {
                    bn: 'যদি কোনো মুসলমান ব্যক্তি অপর মুসলমান ভাইয়ের উপকার করার চেষ্টা করে, তবে আল্লাহ পাক তাকে দশ বছর ইতিকাফ করার সওয়াব দিবেন। (তাবারানী)',
                    en: 'If a Muslim strives to benefit a fellow Muslim brother, Allah Ta\'ala grants them the reward of ten years of I\'tikaf (Tabarani).',
                  },
                  {
                    bn: 'আল্লাহ ততক্ষন পর্যন্ত বান্দাকে সাহায্য করতে থাকবেন, যতক্ষন পর্যন্ত সে মুসলমান ভাইয়ের সাহায্য করতে থাকে (মুসলিম, আবু দাউদ)',
                    en: 'Allah continues to help a servant for as long as the servant continues to help their Muslim brother (Muslim, Abu Dawud).',
                  },
                  {
                    bn: 'তোমরা যমীনবাসীদের উপর দয়া করো, তাহলে আসমানবাসী অর্থাৎ, আল্লাহ তোমাদের উপর দয়া করবেন (আবু দাউদ)।',
                    en: 'Show mercy to those on the earth, and the One above the heavens—Allah—will show mercy to you (Abu Dawud).',
                  },
                  {
                    bn: 'নবী (সাঃ) বলেন, তোমাদের মধ্যে কেউ ঐ সময় পর্যন্ত ঈমানদার হতে পারবে না, যতক্ষন পর্যন্ত না সে আপন মুসলমান ভাইয়ের জন্য উহাই পছন্দ করে, যাহা সে নিজের জন্য পছন্দ করে (বুখারী)।',
                    en: 'The Prophet (SAW) said: "None of you truly believes until they love for their Muslim brother what they love for themselves." (Bukhari)',
                  },
                ],
              },
              {
                label: { bn: 'হাসিলের তরিকা', en: 'Way to Attain' },
                body: {
                  bn: 'আমরা আলেমদের তাজিম করবো, বড়দের শ্রদ্ধা করবো, ছোটদের স্নেহ করবো। এর ফজিলত ও হুকুম জেনে অপর ভাইকে দাওয়াত দেই এবং সবার জন্য দোয়া করতে থাকি।',
                  en: 'Let us honor the scholars (Ulama), respect our elders, and show affection to the young. Knowing its virtues and obligations, let us invite our fellow brothers to this quality and continue making dua for everyone.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'six-sifat-5',
        number: 5,
        heading: {
          bn: 'তাসহীহে নিয়ত',
          en: 'Tashih-e-Niyyat (Sincerity of Intention)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'উদ্দেশ্য', en: 'Objective' },
                body: {
                  bn: "আমরা যাকিছু আমল করি, তা যেন শুধুমাত্র আল্লাহ তা'আলার সন্তুষ্টির জন্যে হয়ে থাকে।",
                  en: 'That every good deed we perform is solely for the pleasure of Allah Ta\'ala.',
                },
              },
              {
                label: { bn: 'ফায়দা', en: 'Virtues & Benefits' },
                items: [
                  {
                    bn: 'নবী (সাঃ) বলেন, নিশ্চয় কর্মের ফলাফল নিয়তের উপর নির্ভরশীল (বুখারী)',
                    en: 'The Prophet (SAW) said: "Indeed, the outcomes of actions depend upon intentions." (Bukhari)',
                  },
                  {
                    bn: 'নবী (সাঃ) বলেন, সামান্য লোক দেখানো ইবাদতও শিরক (ইবনে মাজাহ)।',
                    en: 'The Prophet (SAW) said: "Even the slightest showing off in worship is a form of Shirk." (Ibn Majah)',
                  },
                  {
                    bn: 'জাহান্নামকে ৩ শ্রেণির মানুষ, যথা: মুজাহিদ, আলিম ও দানশীল ব্যক্তি দ্বারা উদ্বোধন করা হবে কারণ তাদের কারোরই নিয়ত সহীহ ছিল না।',
                    en: 'Hellfire will first be kindled with three types of people—a fighter, a scholar, and a charitable giver—because none of them had a sincere intention.',
                  },
                ],
              },
              {
                label: { bn: 'হাসিলের তরীকা', en: 'Way to Attain' },
                body: {
                  bn: 'প্রত্যেক কাজ করার পূর্বে লক্ষ করি যে, এতে আল্লাহ তায়ালার হুকুম ও নবী (সাঃ) এর তরীকা ঠিক আছে কিনা? আল্লাহকে রাজী খুশি করার জন্য করছি কিনা? কাজের মাঝে নিজের নিয়্যতকে যাচাই করি এবং কাজের শেষে তওবা ও ইস্তেগফার পড়ি এবং কবুলিয়্যাতের জন্য আল্লাহর কাছে দুআ করি।',
                  en: 'Before every action, let us check whether it aligns with the command of Allah Ta\'ala and the way of the Prophet (SAW), and whether we are doing it solely to please Allah. Let us inspect our intention during the deed, and upon completion seek Tawbah and Istighfar and make dua to Allah for its acceptance.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'six-sifat-6',
        number: 6,
        heading: {
          bn: 'দাওয়াত ও তাবলীগ',
          en: 'Dawah & Tabligh',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'উদ্দেশ্য', en: 'Objective' },
                body: {
                  bn: 'আল্লাহ সুবহানাহু ওয়াতায়ালার দেওয়া জান, মাল ও সময় নিয়ে আল্লাহর রাস্তায় বের হয়ে এর সহিহ ব্যবহার শিক্ষা করা। মানুষকে আল্লাহ তাআলার হুকুম ও রসুলের তরীকার দিকে ডাকা।',
                  en: 'To go out in the path of Allah with the life, wealth, and time bestowed by Allah Subhanahu wa Ta\'ala in order to learn their proper use, and to invite people toward the commands of Allah Ta\'ala and the way of His Messenger (SAW).',
                },
              },
              {
                label: { bn: 'ফায়দা', en: 'Virtues & Benefits' },
                items: [
                  {
                    bn: 'আল্লাহ পাক এরশাদ করেন, তোমাদের মধ্যে এমন একটা দল থাকুক, যারা (মানুষকে) কল্যাণের দিকে আহবান করে; সৎকাজের আদেশ করে ও অসৎকাজ করতে নিষেধ করে। আর এইরুপ দলই পূর্ন সফলকাম হবে (আলে-ইমরান-১০৪)।',
                    en: 'Allah Ta\'ala commands: "Let there arise out of you a group inviting to all that is good, enjoining what is right and forbidding what is wrong; and it is they who will attain complete success." (Al-Imran: 104)',
                  },
                  {
                    bn: 'তোমরাই সর্বশ্রেষ্ঠ উম্মত। তোমাদেরকে মানুষের (কল্যানের) জন্য বের করা হয়েছে, তোমরা সৎকাজের আদেশ কর এবং অসৎকাজের নিষেধ করো এবং আল্লাহর প্রতি ঈমান রাখ। (আল ইমরান-১১০)',
                    en: '"You are the best Ummah brought forth for the benefit of mankind: you enjoin what is right, forbid what is wrong, and believe in Allah." (Al-Imran: 110)',
                  },
                  {
                    bn: 'ঐ ব্যক্তির কথার চেয়ে কার কথা উত্তম হতে পারে যে (মানুষকে) আল্লাহর দিকে ডাকে এবং নিজেও নেক আমল করে এবং বলে, আমি মুসলমানদের মধ্য হতে একজন (হা-মীম সাজদাহ-৩৩)।',
                    en: '"Who is better in speech than one who invites to Allah, does righteous deeds, and says: Indeed, I am of the Muslims?" (Ha-Mim Sajdah: 33)',
                  },
                  {
                    bn: 'আল্লাহর রাস্তায় এক সকাল বা এক বিকাল, দুনিয়া ও দুনিয়ার ভিতর যা কিছু রয়েছে তা থেকে উত্তম (বুখারী)।',
                    en: 'A single morning or evening spent in the path of Allah is better than the entire world and everything within it (Bukhari).',
                  },
                  {
                    bn: 'হে লোকসকল! আল্লাহ পাক বলেন, তোমরা সৎকাজে আদেশ ও অসৎকাজে নিষেধ করতে থাক। হয়ত এমন সময় আসবে, যখন তোমরা প্রার্থনা করবে, কিন্তু কবুল হবেনা, তোমরা সওয়াল করবে কিন্তু তা পূর্ন হবেনা, আর তোমরা শত্রুর বিরুদ্ধে আমার নিকট সাহায্য চাইবে, কিন্ত আমি সাহায্য করিব না। (ইবনে মাযাহ)',
                    en: '"O people! Allah Ta\'ala says: Continue enjoining good and forbidding evil, lest a time come upon you when you pray and it will not be answered, you ask and it will not be granted, and you seek My help against your enemies and I will not help you." (Ibn Majah)',
                  },
                ],
              },
              {
                label: { bn: 'হাসিল করার তরীকা', en: 'Way to Attain' },
                body: {
                  bn: 'উলামারা এমনই একটা তরতীব শিখিয়ে দিয়েছেন যে, জীবনের প্রথম সুযোগে ৩ চিল্লা ৪ মাস আল্লাহর রাস্তায় লাগিয়ে এই কাজটিকে শিক্ষা করা। যে কোনও কাজে মহল্লার সাথী ভাইদের সাথে মাশোয়ারা করা। মওত পর্যন্ত এ কাজের সাথে লাগিয়া থাকা।',
                  en: 'The scholars have taught a structured approach: at the earliest opportunity in life, spend 3 Chillas (4 months) in the path of Allah to learn this work; consult (Mashwara) with the companions of one\'s local neighborhood in all matters; and remain attached to this noble work until death.',
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'gasht-etiquette',
    order: 2,
    title: {
      bn: 'গাশতের আদব',
      en: 'Gasht Etiquette',
    },
    sections: createEmptySections('gasht-etiquette', 3),
  },
  {
    id: 'muzakarah-topics',
    order: 3,
    title: {
      bn: 'মুজাকারার বিষয়',
      en: 'Muzakarah Topics',
    },
    sections: [
      { id: 'muzakarah-1', number: 1, heading: { bn: 'আমীর মানা', en: 'Obeying the Amir' } },
      { id: 'muzakarah-2', number: 2, heading: { bn: 'আপোষে জোড়েমিল', en: 'Mutual Unity & Harmony' } },
      { id: 'muzakarah-3', number: 3, heading: { bn: 'সফরের আদব', en: 'Etiquette of Travel' } },
      { id: 'muzakarah-4', number: 4, heading: { bn: 'মসজিদের আদব', en: 'Etiquette of the Mosque' } },
      { id: 'muzakarah-5', number: 5, heading: { bn: 'মনজিল', en: 'Manzil' } },
      { id: 'muzakarah-6', number: 6, heading: { bn: 'সময়ের হেফাজত', en: 'Guarding Time' } },
      { id: 'muzakarah-7', number: 7, heading: { bn: 'চার কাজ বেশী', en: 'Four Deeds to Increase' } },
      { id: 'muzakarah-8', number: 8, heading: { bn: 'চার কাজ কম', en: 'Four Deeds to Minimize' } },
      { id: 'muzakarah-9', number: 9, heading: { bn: 'চার কাজ নিষেধ', en: 'Four Prohibited Matters' } },
      { id: 'muzakarah-10', number: 10, heading: { bn: "এ'লান", en: "Announcement (E'lan)" } },
      { id: 'muzakarah-11', number: 11, heading: { bn: 'গাশতের আদব', en: 'Etiquette of Gasht' } },
      { id: 'muzakarah-12', number: 12, heading: { bn: 'উমুমি গাশত', en: 'General Gasht (Umumi)' } },
      { id: 'muzakarah-13', number: 13, heading: { bn: 'খুসুসি গাশত', en: 'Special Gasht (Khususi)' } },
      { id: 'muzakarah-14', number: 14, heading: { bn: 'তাশকীলী গাশত', en: 'Tashkili Gasht' } },
      { id: 'muzakarah-15', number: 15, heading: { bn: 'তালীমী গাশত', en: "Ta'limi Gasht" } },
      { id: 'muzakarah-16', number: 16, heading: { bn: 'উসূলি গাশত', en: 'Usuli Gasht' } },
      { id: 'muzakarah-17', number: 17, heading: { bn: 'ঘুমের আদব', en: 'Etiquette of Sleep' } },
      { id: 'muzakarah-18', number: 18, heading: { bn: 'খানার আদব', en: 'Etiquette of Eating' } },
      { id: 'muzakarah-19', number: 19, heading: { bn: 'ইস্তিঞ্জার আদব', en: 'Etiquette of Istinja' } },
      { id: 'muzakarah-20', number: 20, heading: { bn: 'ওজু', en: 'Wudu (Ablution)' } },
      { id: 'muzakarah-21', number: 21, heading: { bn: 'গোসল', en: 'Ghusl (Ritual Bath)' } },
      { id: 'muzakarah-22', number: 22, heading: { bn: 'তায়াম্মুম', en: 'Tayammum (Dry Ablution)' } },
      { id: 'muzakarah-23', number: 23, heading: { bn: 'কসরের নামায', en: 'Qasr Salah (Shortened Prayer)' } },
      { id: 'muzakarah-24', number: 24, heading: { bn: 'পর্দা', en: 'Purdah (Modesty)' } },
      { id: 'muzakarah-25', number: 25, heading: { bn: 'শবগুজারি', en: 'Shabguzari (Night Gathering)' } },
      { id: 'muzakarah-26', number: 26, heading: { bn: 'মার্কাজ', en: 'Markaz (Center)' } },
      { id: 'muzakarah-27', number: 27, heading: { bn: 'জোর', en: 'Jor (Regional Gathering)' } },
      { id: 'muzakarah-28', number: 28, heading: { bn: 'ইজতেমা', en: 'Ijtema (Congregation)' } },
      { id: 'muzakarah-29', number: 29, heading: { bn: 'মাস্তুরাত কাম', en: 'Masturat Work' } },
      { id: 'muzakarah-30', number: 30, heading: { bn: 'মুআমিলাত-মুআশারাত', en: "Mu'amalat & Mu'asharat" } },
      { id: 'muzakarah-31', number: 31, heading: { bn: 'মোয়ামালাত (কাজ করনের ব্যাখ্যা)', en: "Mu'amalat (Explanation of Conduct)" } },
      { id: 'muzakarah-32', number: 32, heading: { bn: 'ইনফিরাদি আমল', en: 'Individual Deeds (Infiradi Amal)' } },
      { id: 'muzakarah-33', number: 33, heading: { bn: 'হুকুকুল ইবাদ', en: 'Rights of Servants (Huququl Ibad)' } },
      { id: 'muzakarah-34', number: 34, heading: { bn: 'বিশ্ব মুরুব্বি', en: 'Global Elders (Bishwa Murubbi)' } },
      { id: 'muzakarah-35', number: 35, heading: { bn: 'দেশী মুরুব্বি', en: 'National Elders (Deshi Murubbi)' } },
      { id: 'muzakarah-36', number: 36, heading: { bn: 'জেলা মুরুব্বি', en: 'District Elders (Zila Murubbi)' } },
      { id: 'muzakarah-37', number: 37, heading: { bn: 'মসজিদ ওয়ারী কাজ', en: 'Mosque-wise Work' } },
      { id: 'muzakarah-38', number: 38, heading: { bn: 'ঘরের তালীম', en: "Home Ta'lim" } },
      { id: 'muzakarah-39', number: 39, heading: { bn: 'ইজতিমাঈ আমল', en: "Collective Deeds (Ijtima'i Amal)" } },
      { id: 'muzakarah-40', number: 40, heading: { bn: 'জামাতের নুসরত', en: 'Supporting the Jamaat (Nusrat)' } },
      { id: 'muzakarah-41', number: 41, heading: { bn: 'আমলি ফিকির', en: 'Practical Concern (Amali Fikr)' } },
      { id: 'muzakarah-42', number: 42, heading: { bn: 'ছাত্র নওজোয়ানের মেহনত', en: 'Effort Among Students & Youth' } },
      { id: 'muzakarah-43', number: 43, heading: { bn: 'তোলাবাদের মেহনত', en: 'Effort Among Madrasa Students (Talaba)' } },
      { id: 'muzakarah-44', number: 44, heading: { bn: 'মৌসুমি মেহনত', en: 'Seasonal Effort' } },
      { id: 'muzakarah-45', number: 45, heading: { bn: 'মসজিদের খেদমত ও মানা খেদমত', en: 'Mosque Service & Prohibited Services' } },
      { id: 'muzakarah-46', number: 46, heading: { bn: '৬ জিনিস - দাঈর পকেট', en: "Six Qualities (Da'i's Pocket)" } },
      {
        id: 'muzakarah-47',
        number: 47,
        heading: {
          bn: 'তাবলীগের ৬ ধাপ (তোরুক তাআল্লুক, তরগীব, তাশকীল, তরতীব, তরক্কী)',
          en: "Six Steps of Tabligh (Tark, Ta'alluq, Targhib, Tashkil, Tartib, Taraqqi)",
        },
      },
      { id: 'muzakarah-48', number: 48, heading: { bn: 'রাহবার ছাড়া গাশত', en: 'Gasht Without a Guide (Rahbar)' } },
      { id: 'muzakarah-49', number: 49, heading: { bn: 'নামাজের ১৩ ফরজ', en: 'Thirteen Fard of Salah' } },
      { id: 'muzakarah-50', number: 50, heading: { bn: 'কাকরাইলের নজমের ৩৫টি জামাত', en: "35 Jamaats of Kakrail's System" } },
      { id: 'muzakarah-51', number: 51, heading: { bn: 'তাবলীগের বিরক্তি', en: 'Causes of Discomfort in Tabligh' } },
      { id: 'muzakarah-52', number: 52, heading: { bn: 'নামাজের ওয়াজিব', en: 'Wajib Acts of Salah' } },
      { id: 'muzakarah-53', number: 53, heading: { bn: 'নামাজের ট্রেনিং', en: 'Training of Salah' } },
      { id: 'muzakarah-54', number: 54, heading: { bn: 'বিদায়ী কথা', en: 'Farewell Advice' } },
      { id: 'muzakarah-55', number: 55, heading: { bn: 'তাবলীগের ডিকশনারি', en: 'Dictionary of Tabligh Terms' } },
      { id: 'muzakarah-56', number: 56, heading: { bn: 'দ্বীনের পাঁচ শোভা', en: "Five Branches (Sho'ba) of Deen" } },
      { id: 'muzakarah-57', number: 57, heading: { bn: 'ঈমান', en: 'Iman (Faith)' } },
      { id: 'muzakarah-58', number: 58, heading: { bn: 'নামাজ', en: 'Salah (Prayer)' } },
      { id: 'muzakarah-59', number: 59, heading: { bn: 'এলেম', en: 'Ilm (Knowledge)' } },
      { id: 'muzakarah-60', number: 60, heading: { bn: 'জিকির', en: 'Zikr (Remembrance of Allah)' } },
      { id: 'muzakarah-61', number: 61, heading: { bn: 'ইকরাম', en: 'Ikram (Honoring Muslims)' } },
      { id: 'muzakarah-62', number: 62, heading: { bn: 'সহীহ নিয়ত', en: 'Sahih Niyyat (Sincere Intention)' } },
      { id: 'muzakarah-63', number: 63, heading: { bn: 'তাবলীগ', en: 'Tabligh (Conveying the Message)' } },
      { id: 'muzakarah-64', number: 64, heading: { bn: 'বক্তার গুণাবলি', en: 'Qualities of a Speaker' } },
      { id: 'muzakarah-65', number: 65, heading: { bn: 'মোবাইল ব্যবহার', en: 'Use of Mobile Phone' } },
      { id: 'muzakarah-66', number: 66, heading: { bn: 'কাজা নামাজ', en: 'Qaza Salah (Missed Prayers)' } },
      { id: 'muzakarah-67', number: 67, heading: { bn: 'বিতর নামাজ', en: 'Witr Salah' } },
      { id: 'muzakarah-68', number: 68, heading: { bn: 'কোরআন ও দোয়া মুখস্থ', en: "Memorizing Qur'an & Duas" } },
      { id: 'muzakarah-69', number: 69, heading: { bn: 'মাশোয়ারার আদব', en: 'Etiquette of Mashwara' } },
      { id: 'muzakarah-70', number: 70, heading: { bn: 'তালীমী আদব', en: "Etiquette of Ta'lim" } },
      { id: 'muzakarah-71', number: 71, heading: { bn: 'ইসলামিক পরিভাষা', en: 'Islamic Terminology' } },
    ],
  },
  {
    id: 'fajr-bayan',
    order: 4,
    title: {
      bn: 'ফজর বাদ বয়ান',
      en: 'Post-Fajr Bayan',
    },
    intro: [
      {
        bn: 'ফজর বাদ বয়ানে ৬ সিফাত হুবহু বলে দিলেই হয়ে যায়। এখানে আলাদা করে দীর্ঘ বা ভিন্ন কোনো আলোচনার প্রয়োজন হয় না; বরং নির্ধারিত ৬ সিফাতের উদ্দেশ্য, ফায়দা ও হাসিলের তরীকা সংক্ষেপে ও স্পষ্টভাবে হুবহু উপস্থাপন করাই যথেষ্ট।',
        en: 'In the Post-Fajr Bayan, presenting the Six Sifat verbatim as they are is sufficient. There is no need for a lengthy or separate discourse here; concisely and clearly presenting the established objectives, virtues, and ways to attain each of the Six Sifat just as they are is enough.',
      },
    ],
    actionLink: {
      targetTopicId: 'six-sifat',
      label: {
        bn: '৬ সিফাত পড়ুন',
        en: 'Read Six Sifat',
      },
    },
    sections: [],
  },
  {
    id: 'maghrib-bayan',
    order: 5,
    collapsibleCards: true,
    title: {
      bn: 'মাগরিব বাদ বয়ান',
      en: 'Post-Maghrib Bayan',
    },
    intro: [
      {
        bn: 'মাগরিব বাদ বয়ান কিছুটা দীর্ঘ হতে পারে, কিংবা কোনো একটি বা একাধিক সিফাত নিয়ে বিস্তারিত আলোচনা হতে পারে—তবে বয়ানের মূল কথা যেন অবশ্যই ৬ সিফাতের ভেতরেই থাকে। আর যে বিষয় নিয়েই আলোচনা করা হোক না কেন, বয়ানের শেষে যেন অবশ্যই দাওয়াত ও তাবলীগের কথার দিকে ফিরে আসা হয় এবং এই পয়েন্টের ওপর তাশকীল করেই বয়ান শেষ করা হয়। নিচে মাগরিব বাদ বয়ানের জন্য ৬ সিফাতের প্রতিটি দিককে আরেকটু বিস্তারিতভাবে তুলে ধরা হলো।',
        en: 'The Post-Maghrib Bayan may be somewhat longer, or one or more Sifat may be discussed in greater detail—however, the core message must strictly remain within the Six Sifat. Furthermore, whichever Sifat or topic is discussed, the bayan should always conclude by returning to Dawah & Tabligh and making Tashkil on that point. Below, each of the Six Sifat is presented in an extended format for the Maghrib bayan.',
      },
    ],
    sections: [
      {
        id: 'maghrib-bayan-1',
        number: 1,
        heading: {
          bn: 'কালেমা (বিস্তারিত বয়ান)',
          en: 'Kalimah (Extended Bayan)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'মূল কথা ও উদ্দেশ্য', en: 'Core Message & Objective' },
                body: {
                  bn: '“লা ইলাহা ইল্লাল্লাহু মুহাম্মাদুর রসুলুল্লাহ” — আল্লাহ ছাড়া কোনো মা’বুদ নাই, হযরত মুহাম্মদ (সাঃ) আল্লাহর রাসূল। আমরা যা কিছু দেখি বা না দেখি, আল্লাহ ছাড়া সবকিছুই মাখলুক। মাখলুক আল্লাহর হুকুম ছাড়া কিছুই করতে পারে না, আর আল্লাহ তাআলা মাখলুক ছাড়াই সবকিছু করতে সক্ষম। একমাত্র হুজুর (সাঃ) এর তরীকাতেই রয়েছে দুনিয়া ও আখিরাতের শান্তি ও কামিয়াবী।',
                  en: '"La ilaha illallahu Muhammadur Rasulullah" — There is none worthy of worship except Allah, and Hazrat Muhammad (SAW) is the Messenger of Allah. Everything we see or do not see, besides Allah, is creation (Makhluq). Creation can do nothing without Allah\'s command, whereas Allah can do everything without creation. Peace and success in both worlds lie solely in the way of the Prophet (SAW).',
                },
              },
              {
                label: { bn: 'বিস্তারিত আলোচনার দিক', en: 'Points for Elaboration in Bayan' },
                items: [
                  {
                    bn: 'তাওহীদের ইয়াক্বীন: আমাদের আসবাব, চাকরি, ব্যবসা, ক্ষমতা বা কোনো সৃষ্ট বস্তুর ওপর ভরসা না করে সরাসরি আল্লাহর কুদরত ও হুকুমের ওপর ভরসা করার মানসিকতা তৈরি করা; কারণ আগুন পোড়ানো, পানি তৃষ্ণা মেটানো কিংবা ওষুধ সুস্থতা দেওয়া—সবই কেবল আল্লাহর হুকুমেই হয়।',
                    en: 'Conviction in Tawhid: Building reliance directly on Allah\'s power and command rather than worldly means, wealth, or status—recognizing that fire burning, water quenching thirst, or medicine healing only occurs by Allah\'s permission.',
                  },
                  {
                    bn: 'রিসালাতের আনুগত্য: সফলতা অর্থ, খ্যাতি বা নিজের খেয়ালখুশি মতো চলায় নয়; বরং জন্ম থেকে মৃত্যু পর্যন্ত জীবনের প্রতিটি ক্ষেত্র—ইবাদত, মুয়ামালাত, মুয়াশারাত ও আখলাক—রাসূলুল্লাহ (সাঃ)-এর সুন্নাহ অনুযায়ী সাজানোর মধ্যেই দুনিয়া ও আখিরাতের প্রকৃত কামিয়াবী নিহিত।',
                    en: 'Obedience to Risalah: True success does not lie in wealth, fame, or personal whims; rather, aligning every aspect of life from birth to death—worship, dealings, social conduct, and character—with the Sunnah of the Prophet (SAW) brings real success in both worlds.',
                  },
                  {
                    bn: 'ফজিলতের স্মরণ: নবুয়তের প্রথম দাওয়াত “লা ইলাহা ইল্লাল্লাহ”, ইয়াক্বীন ও এখলাসের সাথে পাঠে পূর্বের গুনাহ মাফ, দৈনিক ১০০ বার পাঠে কিয়ামতে উজ্জ্বল চেহারা, ঈমানের ৭৭ শাখার সর্বোচ্চ শাখা এবং আসমান-যমীনের চেয়েও কালেমার পাল্লা ভারী হওয়ার হাদিস বিস্তারিতভাবে শোনানো।',
                    en: 'Highlighting the Virtues: Elaborating on the early prophetic call to "La ilaha illallah", forgiveness of past sins when recited with Yaqin and Ikhlas, a shining face on the Day of Judgment for 100 daily recitations, its rank as the highest of Iman\'s 77 branches, and its weight surpassing the heavens and the earth.',
                  },
                  {
                    bn: 'মেহনত ও দাওয়াত: বেশি বেশি কালেমা পাঠের মাধ্যমে দিলের ভেতর গায়রুল্লাহর মহব্বত দূর করে আল্লাহর ওপর ইয়াক্বীন পয়দা করা, অপর ভাইকে এই কালেমার দাওয়াত দেওয়া, দুআ করা এবং সারা বিশ্বে কালেমাকে বুলন্দ করার নিয়তে বের হওয়া।',
                    en: 'Striving & Dawah: Removing attachment to other-than-Allah through abundant recitation of the Kalimah, building conviction in the heart, inviting fellow brothers to it, making dua, and going forth to spread the Kalimah across the world.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'maghrib-bayan-2',
        number: 2,
        heading: {
          bn: 'নামায (বিস্তারিত বয়ান)',
          en: 'Salah (Extended Bayan)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'মূল কথা ও উদ্দেশ্য', en: 'Core Message & Objective' },
                body: {
                  bn: 'আল্লাহ তাআলার গায়েবী খাজানা থেকে সরাসরি কিছু চেয়ে নেওয়ার মাধ্যম হচ্ছে আমল, আর আমলের মধ্যে সবচেয়ে গুরুত্বপূর্ণ আমল হলো নামায। হুজুর পাক (সাঃ) যেভাবে নামায পড়েছেন এবং সাহাবায়ে কেরামকে শিক্ষা দিয়েছেন, খুশু-খুজু ও সুন্নত তরীকায় সেভাবে নামায আদায় করার যোগ্যতা অর্জন করা।',
                  en: 'Righteous deeds are the direct means to draw from the unseen treasures of Allah Ta\'ala, and the foremost of all deeds is Salah. Our aim is to cultivate the ability to pray with humility (Khushu and Khuzu) in the exact manner the Prophet (SAW) prayed and taught his Companions.',
                },
              },
              {
                label: { bn: 'বিস্তারিত আলোচনার দিক', en: 'Points for Elaboration in Bayan' },
                items: [
                  {
                    bn: 'সাহাবাদের নামাযের নমুনা: দুনিয়ার কোনো বিপদ, অভাব বা পেরেশানি এলে সাহাবা আজমাঈন (রাঃ) সরাসরি ওযু করে নামাযে দাঁড়িয়ে যেতেন এবং আল্লাহর গায়েবী মদদ লাভ করতেন—আমাদের জীবনেও নামাযকে সেই জীবন্ত সম্পর্ক ও আশ্রয়স্থল বানানো।',
                    en: 'The Example of the Sahaba: Whenever hardship, need, or distress befell the Companions (RA), they immediately made Wudu and stood in Salah to seek Allah\'s unseen help—we must make Salah that same living connection and refuge in our lives.',
                  },
                  {
                    bn: 'জামাত ও তাকবীরে উলার গুরুত্ব: ৫ ওয়াক্ত নামায ফরজ এবং জামাতে আদায় করা ওয়াজিব বা সুন্নতে মুআক্কাদা। আবু দাউদ (৪৩০)-এর হাদিসে ওয়াক্তমতো যত্নসহকারে নামায আদায়ে জান্নাতের ওয়াদা এবং তিরমিযির হাদিসে ৪০ দিন তাকবীরে উলার সাথে নামায পড়লে জাহান্নাম ও মুনাফেকী থেকে মুক্তির দুটি পরোয়ানার কথা তুলে ধরা।',
                    en: 'Congregation & Takbir-e-Ula: Emphasizing the obligation of the five daily prayers in congregation, Allah\'s promise of Paradise for guarding them on time (Abu Dawud 430), and the two certificates of safety from Hellfire and hypocrisy for 40 days of Takbir-e-Ula (Tirmidhi).',
                  },
                  {
                    bn: 'আখিরাতের প্রথম হিসাব: কিয়ামতের দিন সর্বপ্রথম নামাযের হিসাব হবে; নামায ঠিক থাকলে বাকি আমলও ঠিক গণ্য হবে। আর নামাযই ঈমান ও কুফরের মধ্যে পার্থক্যকারী—এজন্য নামাযের ক্ষেত্রে কোনো গাফলতি না করা।',
                    en: 'First Accountability: Reminding the gathering that Salah will be the first deed judged on the Day of Judgment, upon which the soundness of all other deeds depends, and that Salah is the boundary between Iman and Kufr.',
                  },
                  {
                    bn: 'ব্যবহারিক আমল: পাঁচ ওয়াক্ত নামায জামাতের সাথে পড়া, ওয়াজিব-সুন্নতের এহতেমাম করা, সময় সুযোগমতো উমুরী কাযা আদায় করা, নফল নামায বাড়ানো, অপর ভাইকে দাওয়াত দেওয়া এবং সমস্ত উম্মতের জন্য দুআ করা।',
                    en: 'Practical Commitment: Praying all five daily prayers in congregation, perfecting Wajib and Sunnah elements, making up missed prayers (Umri Qaza), increasing Nafl prayers, inviting others, and making dua for the entire Ummah.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'maghrib-bayan-3',
        number: 3,
        heading: {
          bn: 'ইলম ও যিকির (বিস্তারিত বয়ান)',
          en: 'Ilm & Zikr (Extended Bayan)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'মূল কথা ও উদ্দেশ্য', en: 'Core Message & Objective' },
                body: {
                  bn: 'প্রতিটি অবস্থায় আল্লাহ তাআলার কী আদেশ ও নিষেধ রয়েছে এবং রাসূল (সাঃ)-এর তরীকা কী—তা জেনে আমল করার নাম ইলম; আর সর্বাবস্থায় আল্লাহর ধ্যান, মহব্বত ও খেয়াল দিলের মধ্যে জাগ্রত রাখার নাম যিকির। ইলম ছাড়া যিকির পথভ্রষ্ট হতে পারে এবং যিকির ছাড়া ইলমে নূর ও রূহানিয়াত আসে না।',
                  en: 'Ilm is knowing Allah\'s commands and prohibitions and the Sunnah of the Prophet (SAW) in every situation so we can act upon them; Zikr is keeping the remembrance, awareness, and love of Allah alive in the heart at all times. Ilm without Zikr lacks spiritual light, while Zikr without Ilm risks going astray.',
                },
              },
              {
                label: { bn: 'ইলম সম্পর্কে বিস্তারিত আলোচনা', en: 'Elaboration on Ilm' },
                items: [
                  {
                    bn: 'ইলমের মর্যাদা: কুরআন নাযিল শুরু হয়েছে “ইক্বরা” দিয়ে; প্রত্যেক মুসলিম নর-নারীর ওপর দ্বীনী ইলম অর্জন করা ফরজ। আলেম ও জাহেল কখনো সমান নয়। ইলমের পথে বের হলে ফেরেশতারা পাখা বিছিয়ে দেন, পিঁপড়া ও মাছও মাগফেরাতের দুআ করে এবং এ অবস্থায় মৃত্যু হলে শহীদের মর্তবা মিলে। ইলমের একটি অধ্যায় শেখা হাজার রাকাত নফল নামাযের চেয়েও উত্তম।',
                    en: 'Honor of Knowledge: Revelation began with "Iqra"; seeking religious knowledge is obligatory on every Muslim man and woman. Angels spread their wings for seekers of knowledge, all creatures pray for their forgiveness, dying in that path grants martyrdom, and learning one chapter surpasses a thousand rak\'ahs of Nafl prayer.',
                  },
                  {
                    bn: 'দুই প্রকার ইলম: (১) ফাজায়েলের ইলম—যা আমলের আগ্রহ ও শওক তৈরি করে, এটি আমরা মসজিদ ও ঘরের তালীমের হালকা থেকে শিখব; এবং (২) মাসায়েলের ইলম—যা হালাল-হারাম ও ইবাদতের সহীহ নিয়ম শেখায়, এটি আমরা হক্কানী উলামায়ে কেরামের নিকট থেকে জেনে নেব।',
                    en: 'Two Branches of Ilm: (1) Knowledge of Virtues (Faza\'il), which inspires eagerness for good deeds and is learned in Ta\'lim gatherings; and (2) Knowledge of Rulings (Masa\'il), which teaches lawful/unlawful bounds and proper worship, learned directly from authentic scholars (Haqqani Ulama).',
                  },
                ],
              },
              {
                label: { bn: 'যিকির সম্পর্কে বিস্তারিত আলোচনা', en: 'Elaboration on Zikr' },
                items: [
                  {
                    bn: 'দিলের জিন্দেগি ও যিকিরের লাভ: “তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করবো” (বাকারাহ-১৫২)। যে দিলে যিকির আছে সেই দিল জিন্দা, আর যিকিরহীন দিল মুর্দা। জান্নাতবাসীদের একমাত্র আফসোস থাকবে যিকিরবিহীন কাটানো সময়টুকু নিয়ে।',
                    en: 'Life of the Heart: "Remember Me, and I will remember you" (Al-Baqarah 152). A heart with Zikr is alive while a heart without it is dead, and the people of Paradise will only regret moments passed without remembering Allah.',
                  },
                  {
                    bn: 'দৈনন্দিন আমল ও তাসবীহ: প্রতি ফরজ নামাযের পর তাসবীহে ফাতেমী (৩৩ বার সুবহানাল্লাহ, ৩৩ বার আলহামদুলিল্লাহ, ৩৩ বার আল্লাহু আকবার ও ১ বার নির্ধারিত দুআ) পাঠে সমুদ্রের ফেনা সমতুল্য গুনাহ মাফ হয়। এছাড়া কুরআন তিলাওয়াত, সকাল-বিকাল তিন তসবীহ (১০০ বার ৩য় কালেমা, ইস্তেগফার ও দরুদ) নিয়মিত আদায় করা।',
                    en: 'Daily Practice: Reciting Tasbih-e-Fatimi after every Fard prayer wipes away sins like sea foam. Alongside this, regularly reciting the Qur\'an and completing the three morning and evening Tasbihs (Kalimah Tamjid, Istighfar, and Durood—100 times each).',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'maghrib-bayan-4',
        number: 4,
        heading: {
          bn: 'ইকরামুল মুসলিমীন (বিস্তারিত বয়ান)',
          en: 'Ikramul Muslimin (Extended Bayan)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'মূল কথা ও উদ্দেশ্য', en: 'Core Message & Objective' },
                body: {
                  bn: 'সকল মাখলুকের ওপর দয়া ও এহসান করা এবং প্রত্যেক মুসলমানের ঈমানের ক্বিমত বুঝে তার যথাযথ ক্বদর ও সম্মান করা। নিজের অধিকার আদায়ের চেয়ে অপর মুসলিম ভাইয়ের অধিকার আদায়ে বেশি যত্নবান হওয়া।',
                  en: 'Showing kindness to all creation and recognizing the immense worth of every Muslim\'s Iman to honor and serve them—prioritizing fulfilling a brother\'s rights over demanding one\'s own.',
                },
              },
              {
                label: { bn: 'বিস্তারিত আলোচনার দিক', en: 'Points for Elaboration in Bayan' },
                items: [
                  {
                    bn: 'ঈমানী ভ্রাতৃত্ব ও আপোষ: “মুমিনগণ পরস্পর ভাই ভাই” (হুজুরাত-১০)—সমাজে ও জামাতের সাথীদের মাঝে কোনো মনোমালিন্য হলে তা মিটিয়ে দেওয়া, গীবত-শেকায়েত ও হিংসা-বিদ্বেষ থেকে বেঁচে থাকা এবং একে অপরের দোষ ঢেকে রাখা।',
                    en: 'Brotherhood & Reconciliation: "The believers are brothers" (Al-Hujurat 10)—resolving differences among brothers, avoiding backbiting, envy, and ill-will, and concealing each other\'s faults.',
                  },
                  {
                    bn: 'সেবা ও সাহায্যের অসামান্য ফজিলত: অপর মুসলিম ভাইয়ের উপকার করার চেষ্টায় ১০ বছর ইতিকাফের সওয়াব (তাবারানী), ভাইয়ের সাহায্যে থাকলে আল্লাহর সাহায্য অব্যাহত থাকা (মুসলিম, আবু দাউদ) এবং যমীনবাসীর ওপর দয়া করলে আসমানওয়ালার দয়া লাভের হাদিস শোনানো।',
                    en: 'Extraordinary Virtues of Service: Explaining that striving to help a Muslim brother earns the reward of ten years of I\'tikaf (Tabarani), brings Allah\'s continuous aid (Muslim, Abu Dawud), and draws the mercy of Allah when we show mercy to those on earth.',
                  },
                  {
                    bn: 'পূর্ণ ঈমানের মাপকাঠি ও আদব: নিজের জন্য যা পছন্দ করি, মুসলিম ভাইয়ের জন্যও তা পছন্দ না করা পর্যন্ত পূর্ণ ঈমানদার হওয়া যায় না (বুখারী)। বাস্তব জীবনে আলেমদের তাজিম, বড়দের শ্রদ্ধা, ছোটদের স্নেহ এবং মা-বাবা, পরিবার ও প্রতিবেশীর হক আদায় করা।',
                    en: 'Measure of Complete Iman: Loving for our brother what we love for ourselves (Bukhari), and practicing honor toward Ulama, respect toward elders, affection toward the young, and fulfilling the rights of parents, family, and neighbors.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'maghrib-bayan-5',
        number: 5,
        heading: {
          bn: 'তাসহীহে নিয়ত (বিস্তারিত বয়ান)',
          en: 'Tashih-e-Niyyat (Extended Bayan)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'মূল কথা ও উদ্দেশ্য', en: 'Core Message & Objective' },
                body: {
                  bn: 'আমরা ছোট বা বড় যা কিছু আমল, দাওয়াত বা খেদমত করি, তা যেন মানুষের প্রশংসা, সুনাম বা দুনিয়াবী কোনো স্বার্থে না হয়ে একমাত্র আল্লাহ তাআলার সন্তুষ্টির জন্যেই হয়।',
                  en: 'Ensuring that every act of worship, Dawah, or service—large or small—is performed exclusively for the pleasure of Allah Ta\'ala, free from seeking praise, reputation, or worldly gain.',
                },
              },
              {
                label: { bn: 'বিস্তারিত আলোচনার দিক', en: 'Points for Elaboration in Bayan' },
                items: [
                  {
                    bn: 'নিয়তের ওপরই সওয়াব ও কবুলিয়াত: “নিশ্চয় কর্মের ফলাফল নিয়তের ওপর নির্ভরশীল” (বুখারী)। খাঁটি নিয়তে সাধারণ দুনিয়াবী কাজও ইবাদতে পরিণত হয়, আর ভুল নিয়তে বড় বড় দ্বীনি মেহনতও নষ্ট হয়ে যায়।',
                    en: 'Acceptance Depends on Intention: "Actions are judged by intentions" (Bukhari). A sincere intention turns ordinary lawful deeds into worship, while a corrupt intention ruins even great religious efforts.',
                  },
                  {
                    bn: 'রিয়া বা লোক দেখানোর ভয়াবহতা: সামান্য লোক দেখানো ইবাদতও ছোট শিরক (ইবনে মাজাহ)। কিয়ামতের দিন ভুল নিয়তের কারণে মুজাহিদ, আলিম ও দানশীল—এই তিন শ্রেণির মানুষ দিয়েই সর্বপ্রথম জাহান্নাম উদ্বোধন করা হবে; এ হাদিস উল্লেখ করে দিলকে ভয় ও সতর্কতায় জাগ্রত করা।',
                    en: 'Danger of Showing Off (Riya): Even minor showing off in worship is Shirk (Ibn Majah). Reminding the audience of the warning that Hellfire will first be lit with a fighter, a scholar, and a philanthropist whose intentions were insincere.',
                  },
                  {
                    bn: 'তিন সময়ে নিয়ত যাচাই: (১) কাজের আগে—কাজটি আল্লাহর হুকুম ও সুন্নত মোতাবেক কিনা এবং কেবল আল্লাহকে খুশি করতে করছি কিনা; (২) কাজের মাঝে—মন প্রশংসার দিকে ঝুঁকছে কিনা তা খেয়াল রাখা; এবং (৩) কাজের শেষে—নিজের ত্রুটির জন্য তওবা-ইস্তেগফার করা ও কবুলের দুআ করা।',
                    en: 'Checking Intention at Three Stages: (1) Before the deed—verifying it aligns with Allah\'s command and the Sunnah solely for Him; (2) During the deed—guarding the heart from seeking applause; (3) After the deed—seeking Istighfar for shortcomings and praying for acceptance.',
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        id: 'maghrib-bayan-6',
        number: 6,
        heading: {
          bn: 'দাওয়াত ও তাবলীগ (বিস্তারিত বয়ান)',
          en: 'Dawah & Tabligh (Extended Bayan)',
        },
        groups: [
          {
            parts: [
              {
                label: { bn: 'মূল কথা ও উদ্দেশ্য', en: 'Core Message & Objective' },
                body: {
                  bn: 'আল্লাহ সুবহানাহু ওয়াতাআলার দেওয়া জান, মাল ও সময় নিয়ে তাঁর রাস্তায় বের হয়ে এর সহীহ ব্যবহার শিক্ষা করা এবং নিজে দ্বীনের ওপর চলার পাশাপাশি সমস্ত মানুষকে আল্লাহর হুকুম ও রাসূলুল্লাহ (সাঃ)-এর তরীকার দিকে ডাকা।',
                  en: 'Going out in the path of Allah with the life, wealth, and time granted by Allah Subhanahu wa Ta\'ala to learn their rightful use, and calling all people toward Allah\'s commands and the Sunnah while striving to live by Deen oneself.',
                },
              },
              {
                label: { bn: 'বিস্তারিত আলোচনার দিক', en: 'Points for Elaboration in Bayan' },
                items: [
                  {
                    bn: 'উম্মতে মুহাম্মদীর আসল দায়িত্ব: সূরা আলে ইমরানের ১০৪ ও ১১০ নম্বর আয়াতে এই উম্মতকে “খায়রা উম্মাহ” বলা হয়েছে সৎকাজের আদেশ ও অসৎকাজে নিষেধের কারণেই। আর আল্লাহর দিকে আহ্বানকারীর কথাকেই কুরআনে সর্বোত্তম কথা বলা হয়েছে (হা-মীম সাজদাহ-৩৩)।',
                    en: 'Core Duty of the Ummah: Al-Imran (104, 110) defines this Ummah as the best nation because it enjoins good, forbids evil, and believes in Allah; and Ha-Mim Sajdah (33) declares that no speech is better than calling to Allah while doing righteous deeds.',
                  },
                  {
                    bn: 'দাওয়াতের ফজিলত ও সতর্কবার্তা: আল্লাহর রাস্তায় এক সকাল বা এক বিকাল দুনিয়া ও তার ভেতরের সবকিছু থেকে উত্তম (বুখারী)। অন্যদিকে আমর বিল মারুফ ও নাহি আনিল মুনকার ছেড়ে দিলে দুআ কবুল না হওয়ার কঠিন সতর্কবাণী রয়েছে (ইবনে মাজাহ)।',
                    en: 'Virtue & Warning: Spending a single morning or evening in Allah\'s path outweighs the entire world (Bukhari), whereas abandoning enjoining good and forbidding evil carries the grave warning of unanswered prayers (Ibn Majah).',
                  },
                  {
                    bn: 'জামাতে বের হওয়া ও মহল্লার আমল: উলামায়ে কেরামের দেখানো তরতীব অনুযায়ী জীবনের প্রথম সুযোগে ৩ চিল্লা (৪ মাস) এবং প্রতি বছর অন্তত এক চিল্লা ও প্রতি মাসে ৩ দিন আল্লাহর রাস্তায় লাগানো; নিজ মহল্লার সাথী ভাইদের সাথে মাশওয়ারা করে ৫ আমল (সাপ্তাহিক ২ গাশত, দৈনিক মসজিদ ও ঘরের তালীম, মাশওয়ারা ও ৩ দিন) জিন্দা রাখা এবং মওত পর্যন্ত এ কাজের সাথে জুড়ে থাকা।',
                    en: 'Striving in the Path & Local Efforts: Following the scholars\' framework—spending 3 Chillas (4 months) at the first opportunity, 1 Chilla yearly, and 3 days monthly; consulting with neighborhood companions to sustain the local mosque efforts and remaining steadfast in this work until death.',
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];

export const TOPIC_MAP: Record<TopicId, TopicData> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<TopicId, TopicData>
);

export const UI_COPY = {
  brandTitle: {
    bn: 'তাবলীগ',
    en: 'Tablig',
  },
  brandSubtitle: 'tablig.online',
  verification: {
    heading: {
      bn: 'তথ্যসূত্র ও তত্ত্বাবধান',
      en: 'Verified Source',
    },
    bnBefore: 'এখানে সংকলিত প্রতিটি বিষয় ব্যক্তিগত কোনো মতামত নয়; বরং ',
    bnHighlight: 'কাকরাইল মাদ্রাসার সম্মানিত হুজুর আবু যর সাহেবের',
    bnAfter: ' নিকট থেকে যাচাইকৃত ও সংকলিত।',
    enBefore: 'The topics compiled here are not personal opinions; rather, they are verified and compiled with ',
    enHighlight: 'respected Huzoor Abu Jor Saheb of Kakrail Madrasa',
    enAfter: '.',
  },
  language: {
    bnLabel: 'বাংলা',
    enLabel: 'English',
    ariaLabel: {
      bn: 'ভাষা পরিবর্তন করুন',
      en: 'Switch language',
    },
  },
  navigation: {
    openMenu: {
      bn: 'মেনু খুলুন',
      en: 'Open menu',
    },
    closeMenu: {
      bn: 'মেনু বন্ধ করুন',
      en: 'Close menu',
    },
    sidebarLabel: {
      bn: 'বিষয়সমূহ',
      en: 'Topics navigation',
    },
    backToOverview: {
      bn: 'সকল বিষয়',
      en: 'All Topics',
    },
    previous: {
      bn: 'পূর্ববর্তী',
      en: 'Previous',
    },
    next: {
      bn: 'পরবর্তী',
      en: 'Next',
    },
    expandAll: {
      bn: 'সব খুলুন',
      en: 'Expand all',
    },
    collapseAll: {
      bn: 'সব বন্ধ করুন',
      en: 'Collapse all',
    },
  },
  fontSize: {
    label: {
      bn: 'লেখার সাইজ',
      en: 'Text size',
    },
    decrease: {
      bn: 'অ-',
      en: 'A-',
    },
    increase: {
      bn: 'অ+',
      en: 'A+',
    },
    decreaseAria: {
      bn: 'লেখা ছোট করুন',
      en: 'Decrease text size',
    },
    increaseAria: {
      bn: 'লেখা বড় করুন',
      en: 'Increase text size',
    },
    options: {
      sm: { bn: 'ছোট', en: 'Small' },
      md: { bn: 'স্বাভাবিক', en: 'Normal' },
      lg: { bn: 'বড়', en: 'Large' },
      xl: { bn: 'অতি বড়', en: 'XL' },
    },
  },
} as const;
