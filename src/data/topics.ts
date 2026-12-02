import type { TopicData, TopicId, TopicSection } from "../types/content";

function createEmptySections(prefix: string, count: number): TopicSection[] {
  return Array.from({ length: count }, (_, idx) => ({
    id: `${prefix}-${idx + 1}`,
    number: idx + 1,
  }));
}

export const TOPICS: TopicData[] = [
  {
    id: "six-sifat",
    order: 1,
    collapsibleCards: true,
    title: {
      bn: "৬ সিফাত",
      en: "Six Sifat",
    },
    intro: [
      {
        bn: "নাহমাদুহু ওয়ানুসাল্লী আলা রাসুলিহিল কারীম। আম্মা বা'দ। আল্লাহ সুবহানাহু ওয়া তাআলার অশেষ মায়া, দয়া, ফযল, করম এবং এহসান যে আমরা আশরাফুল মাকলুকাত, দ্বীন ইসলামের অনুসারী এবং বিশ্বনবী হযরত মুহাম্মাদ (সাঃ) এর উম্মত। পৃথিবীর সর্বকালের সর্বশ্রেষ্ঠ মানব হযরত মুহাম্মদ (সাঃ) এর উপর শতকোটি দুরুদ ও সালাম। সাহাবা আজমাইন হুজুর পাক (সাঃ) এর সোহবতে থাকতে পেরে অসংখ্য গুণে গুণাণ্নিত ছিলেন। তার মধ্যে কয়েকটি গুণের উপর মেহনত করে আমল করতে পারলে দ্বীনের উপর চলা সহজ হয়।",
        en: "Nahmaduhu wa nusalli 'ala Rasulihil Karim. Amma ba'd. It is through the boundless mercy, compassion, grace, generosity, and favor of Allah Subhanahu wa Ta'ala that we are the noblest of creation (Ashraful Makhluqat), followers of the religion of Islam, and part of the Ummah of the Prophet of the worlds, Hazrat Muhammad (SAW). Countless blessings and salutations upon the greatest human being of all time, Hazrat Muhammad (SAW). Blessed with the companionship of the noble Prophet (SAW), the Sahaba (RA) were adorned with countless virtues. If we strive to practice and embody a few of these qualities, following the path of Deen becomes easy.",
      },
    ],
    sections: [
      {
        id: "six-sifat-1",
        number: 1,
        heading: {
          bn: "কালেমা",
          en: "Kalimah",
        },
        groups: [
          {
            parts: [
              {
                label: { bn: "উদ্দেশ্য", en: "Objective" },
                body: {
                  bn: "“লা ইলাহা ইল্লাল্লাহু মুহাম্মাদুর রসুলুল্লাহ” অর্থ— আল্লাহ ছাড়া কোন মা’বুদ নাই, হযরত মুহাম্মদ সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম আল্লাহর রাসূল। আমরা যা কিছু দেখি বা না দেখি, আল্লাহ ছাড়া সবকিছুই মাখলুক (সৃষ্ট)। মাখলুক কিছুই করতে পারেনা আল্লাহর হুকুম ছাড়া। আল্লাহ সবকিছু করতে পারেন মাখলুক ছাড়া। একমাত্র হুজুর সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম এর তরীকাতেই রয়েছে দুনিয়া ও আখিরাতের শান্তি ও কামিয়াবী (সফলতা)।",
                  en: '"La ilaha illallahu Muhammadur Rasulullah" means: There is none worthy of worship except Allah, and Hazrat Muhammad (SAW) is the Messenger of Allah. Everything we see or do not see, other than Allah, is creation (Makhluq). Creation can do nothing without the command of Allah, while Allah can do everything without creation. True peace and success in this world and the Hereafter lie solely in the way of the Prophet (SAW).',
                },
              },
              {
                label: { bn: "ফায়দা", en: "Virtues & Benefits" },
                items: [
                  {
                    bn: "রসুল ﷺ নবুয়তের প্রথমদিকে এই বলে দাওয়াত দিতেন, তোমরা বলো, লা ইলাহা ইল্লাল্লাহ এবং সফলকাম হয়ে যাও।",
                    en: 'In the early days of Prophethood, the Messenger ﷺ called people saying: "Say La ilaha illallah and you will be successful."',
                  },
                  {
                    bn: "যে ব্যক্তি ইয়াক্বিন ও এখলাসের সাথে এ কালেমা পাঠ করবে, আল্লাহ তার পূর্বের সমস্ত গুনাহ মাফ করে দিবেন।",
                    en: "Whoever recites this Kalimah with conviction (Yaqin) and sincerity (Ikhlas), Allah will forgive all of their past sins.",
                  },
                  {
                    bn: "যে ব্যক্তি এ কালেমা দৈনিক ১০০ বার পাঠ করবে, ক্বিয়ামতের দিন তার চেহারা পূর্ণিমার চাঁদের মতো উজ্জ্বল করে ওঠানো হবে।",
                    en: "Whoever recites this Kalimah 100 times daily will be raised on the Day of Judgment with a face shining like the full moon.",
                  },
                  {
                    bn: "ঈমানের ৭৭টি শাখার মধ্যে সর্বোচ্চ শাখা হলো কালেমা তাইয়্যেবা।",
                    en: "Among the 77 branches of Iman, the highest branch is Kalimah Tayyibah.",
                  },
                  {
                    bn: "আফদল যিকির হলো কালিমা তাইয়্যেবা।",
                    en: "The best form of remembrance (Zikr) is Kalimah Tayyibah.",
                  },
                  {
                    bn: 'হুজুর সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম বলেন, নুহ (আঃ) নিজের ছেলেকে এভাবে নসীহত করতেন, যদি সমগ্র আসমান যমীন এক পাল্লায় রাখা হয় আর "লা ইলাহা ইল্লাল্লাহ" অপর পাল্লায় রাখা হয়, তবে কালেমার পাল্লাই ভারী হবে।',
                    en: "The Prophet (SAW) said that Nuh (AS) advised his son: \"If all the heavens and the earth were placed on one side of a scale and 'La ilaha illallah' on the other, the side of the Kalimah would outweigh them.\"",
                  },
                ],
              },
              {
                label: { bn: "হাসিলের তরীকা", en: "Way to Attain" },
                body: {
                  bn: "এ কালেমা আমরা বেশী বেশী পাঠ করে দিলের মধ্যে ইয়াক্বীন পয়দা করি এবং লাভ জেনে অপর ভাইকে দাওয়াত দেই ও দোয়া করি। এই কালেমাকে পৃথিবীর বুকে বুলন্দ করার জন্য কালেমার দাওয়াত নিয়ে সারা বিশ্বে ছড়িয়ে পড়ি।",
                  en: "Let us recite this Kalimah abundantly to build firm conviction in our hearts, learn its virtues, invite our fellow brothers to it, and make dua. Let us go forth across the world with the call of this Kalimah so that it is established upon the earth.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "six-sifat-2",
        number: 2,
        heading: {
          bn: "নামায",
          en: "Salah (Prayer)",
        },
        groups: [
          {
            parts: [
              {
                label: { bn: "উদ্দেশ্য", en: "Objective" },
                body: {
                  bn: "আল্লাহ তাআলার গায়েবী খাজানা থেকে কোনোকিছু চেয়ে নেয়ার মাধ্যম হচ্ছে আমল। আর আমলের মধ্যে সবচেয়ে গুরুত্বপূর্ণ আমল হলো নামায। হুজুর পাক ﷺ যেভাবে নামায পড়তেন এবং সাহাবা আজমাঈনগনকে যেভাবে নামায শিক্ষা দিয়েছেন, সেভাবে নামায পড়ার যোগ্যতা অর্জন করার চেষ্টা করা।",
                  en: "Righteous deeds (Amal) are the means of drawing from the unseen treasures of Allah Ta'ala, and the most important of all deeds is Salah. Our objective is to strive to acquire the ability to offer Salah in the exact manner the Prophet ﷺ offered it and taught it to the Sahaba (RA).",
                },
              },
              {
                label: { bn: "ফায়দা", en: "Virtues & Benefits" },
                items: [
                  {
                    bn: "৫ ওয়াক্ত নামায পড়া ফরজ। জামাতে আদায় করা ওয়াজিব অথবা সুন্নতে মুআক্কাদা।",
                    en: "Offering the five daily prayers is Fard (obligatory), and offering them in congregation is Wajib or Sunnah Mu'akkadah.",
                  },
                  {
                    bn: "আল্লাহ তাআলা বলছেন, নিশ্চয় আমি আপনার উম্মতের উপর ৫ ওয়াক্ত নামায ফরজ করেছি। আর আমি ওয়াদা করছি, যে প্রত্যেক নামাজকে ওয়াক্তমতো যত্নসহকারে আদায় করবে, আমি তাকে জান্নাতে প্রবেশ করাবো আর যে যত্নসহকারে আদায় করবে না, তার ব্যাপারে আল্লাহর কোনো ওয়াদা নেই। (সুনান আবু দাউদঃ ৪৩০)",
                    en: 'Allah Ta\'ala says: "Indeed, I have made five daily prayers obligatory upon your Ummah, and I have made a promise that whoever guards and performs them diligently at their appointed times, I will admit them into Paradise; and for the one who does not guard them, there is no promise from Allah." (Sunan Abu Dawud: 430)',
                  },
                  {
                    bn: "ক্বেয়ামতের দিন সর্বপ্রথম নামাযের হিসাব নেওয়া হবে। যদি নামাযের হিসাব সঠিক থাকে তবে বাকী আমলও সঠিক বলে গণ্য হবে।",
                    en: "On the Day of Judgment, the first deed to be accounted for will be Salah. If the account of Salah is sound, the rest of one's deeds will also be deemed sound.",
                  },
                  {
                    bn: "যে ব্যক্তি ৪০ দিন জামাতে তাকবীরে উলার সাথে নামায পড়বে, সে দুটি পরোয়ানা লাভ করবেঃ (১) জাহান্নাম হতে রক্ষা এবং (২) মুনাফেকী হতে মুক্তি (তিরমিযি)।",
                    en: "Whoever offers Salah in congregation for 40 days catching the opening Takbir (Takbir-e-Ula) will be granted two certificates of freedom: (1) protection from Hellfire, and (2) freedom from hypocrisy (Tirmidhi).",
                  },
                  {
                    bn: "নামায হলো ঈমান ও কুফরের মধ্যে পার্থক্যকারী। একেবারেই নামায পরিত্যাগকারী কাফের।",
                    en: "Salah is the distinction between Iman and Kufr; one who completely abandons Salah falls into disbelief.",
                  },
                ],
              },
              {
                label: { bn: "হাসিলের তরীকা", en: "Way to Attain" },
                body: {
                  bn: "পাঁচ ওয়াক্ত নামায জামাতের সাথে আদায় করি। ওয়াজিব ও সুন্নতের এহতেমাম করি। উমুরী কাযা নামাযগুলো সময় সুযোগমত আদায় করি। নফল নামায বেশী বেশী পড়ি। নামাযের লাভ জেনে অপর ভাইকে দাওয়াত দেই এবং সমস্ত উম্মতে মুহাম্মদীর জন্য দোয়া করি।",
                  en: "Let us perform all five daily prayers in congregation, observe Wajib and Sunnah prayers diligently, make up past missed prayers (Umri Qaza) as opportunity permits, and offer abundant Nafl prayers. Learning the virtues of Salah, let us invite our brothers to it and make dua for the entire Ummah of Muhammad (SAW).",
                },
              },
            ],
          },
        ],
      },
      {
        id: "six-sifat-3",
        number: 3,
        heading: {
          bn: "ইলম ও যিকির",
          en: "Ilm & Zikr (Knowledge & Remembrance)",
        },
        groups: [
          {
            parts: [
              {
                label: { bn: "ইলমের উদ্দেশ্য", en: "Objective of Ilm" },
                body: {
                  bn: "আল্লাহ তায়ালা কখন কী আদেশ-নিষেধ করেছেন এবং হজুর পাক সাল্লাল্লাহু আলাইহি ওয়াসাল্লাম এর তরীকা সম্পর্কে জেনে সে অনুযায়ী আমল করার চেষ্টা করা।",
                  en: "To know what Allah Ta'ala commands and prohibits in every situation and to learn the way of the Prophet (SAW), striving to act accordingly.",
                },
              },
              {
                label: { bn: "ইলমের ফায়দা", en: "Virtues of Ilm" },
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
                    en: "Allah Ta'ala says in the Qur'an: \"Say, are those who know equal to those who do not know?\"",
                  },
                  {
                    bn: "হুজুর পাক ﷺ এরশাদ করেন, যে ব্যক্তি ইলমে দ্বীন শিক্ষা করার জন্য কোনও পথ অবলম্বন করে, আল্লাহ তার জন্য বেহেশতের রাস্তাকে সহজ করে দেন। ফেরেস্তারা তার সম্মানে পাখা বিছিয়ে দেন। গর্তের পিঁপড়া থেকে শুরু করে সমুদ্রের মাছ পর্যন্ত তার জন্য মাগফেরাতের দুআ করতে থাকে। আর এ অবস্থায় মারা গেলে সে শহীদী মর্তবা লাভ করে।",
                    en: "The Prophet ﷺ stated that whoever treads a path in search of religious knowledge, Allah makes the path to Paradise easy for them. The angels spread their wings in their honor, and everything from the ants in their holes to the fish in the sea prays for their forgiveness. If one passes away in this state, they attain the rank of a martyr.",
                  },
                  {
                    bn: "ইলমের একটি অধ্যায় শিক্ষা করা, হাজার রাকাত নফল নামায পড়া হতেও উত্তম (ইবনে মাজাহ)।",
                    en: "Learning a single chapter of knowledge is better than praying a thousand rak'ahs of voluntary Salah (Ibn Majah).",
                  },
                ],
              },
              {
                label: { bn: "হাসিল করার তরীকা", en: "Way to Attain Ilm" },
                body: {
                  bn: "ইলম আমরা দুভাবে শিখব। ফাজায়েলের ইলম ও মাসায়েলের ইলম। ফাজায়েলের ইলম আমরা তালিমের হালকা থেকে শিখব আর মাসায়েলের ইলম আমরা হক্কানী উলামাদের নিকট থেকে জানবো। ইলমের লাভ জেনে অপর ভাইকে দাওয়াত দিব এবং সমস্ত উম্মতে মুহাম্মদীর জন্য দোয়া করব।",
                  en: "We shall learn knowledge in two ways: knowledge of virtues (Faza'il) and knowledge of rulings (Masa'il). We will learn Faza'il from the gatherings of Ta'lim, and Masa'il from authentic righteous scholars (Haqqani Ulama). Learning the virtues of Ilm, let us invite our brothers and make dua for the entire Ummah of Muhammad (SAW).",
                },
              },
            ],
          },
          {
            parts: [
              {
                label: { bn: "যিকিরের উদ্দেশ্য", en: "Objective of Zikr" },
                body: {
                  bn: "সর্বাবস্থায় আল্লাহর ধ্যান ও খেয়াল দিলের মধ্যে পয়দা রাখা।",
                  en: "To maintain the awareness and remembrance of Allah in the heart at all times and in every condition.",
                },
              },
              {
                label: { bn: "যিকিরের লাভ", en: "Virtues of Zikr" },
                items: [
                  {
                    bn: "আল্লাহ পাক কুরআনে কারীমে এরশাদ করেন “তোমরা আমাকে স্মরণ করো, আমিও তোমাদেরকে স্মরণ করবো (সূরা বাকারাহ-১৫২)।",
                    en: "Allah Ta'ala states in the Noble Qur'an: \"Remember Me, and I will remember you.\" (Surah Al-Baqarah: 152)",
                  },
                  {
                    bn: "যে ব্যক্তি যিকির করতে করতে জিহবাকে তরতাজা রাখবে, কিয়ামতের দিন সে হাসতে হাসতে জান্নাতে প্রবেশ করবে।",
                    en: "Whoever keeps their tongue moist with the remembrance of Allah will enter Paradise smiling on the Day of Judgment.",
                  },
                  {
                    bn: "যে ব্যক্তি প্রতি নামাযের পর ‘সুবহানাল্লাহ’ ৩৩ বার, ‘আলহামদুলিল্লাহ’ ৩৩ বার, ‘আল্লাহু আকবার’ ৩৩ বার এবং ‘লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকালাহু লাহুল মুলকু, ওয়া লাহুল হামদু ওয়াহুওয়া আলা কুল্লি শাইয়িন কাদির’ একবার পড়বে, তার গুনাহসমূহ সমুদ্রের ফেনা সমতুল্য হলেও তা মাফ হয়ে যায় (মুসলিম)।",
                    en: 'Whoever recites "Subhanallah" 33 times, "Alhamdulillah" 33 times, "Allahu Akbar" 33 times, and "La ilaha illallahu wahdahu la sharika lahu, lahul mulku wa lahul hamdu wa huwa \'ala kulli shay\'in qadir" once after every prayer will have their sins forgiven even if they are like the foam of the sea (Muslim).',
                  },
                  {
                    bn: "জান্নাতবাসীদের দুনিয়া নিয়ে কোনো আফসোস থাকবে না শুধুমাত্র ঐ সময়টুকু ব্যতীত যেটুকু তারা যিকির ব্যতীত কাটিয়েছে।",
                    en: "The inhabitants of Paradise will have no regret over anything from the worldly life except for the moments they spent without the remembrance of Allah.",
                  },
                  {
                    bn: "যে দিলে যিকির আছে সেই দিল জিন্দা, আর যে দিলে যিকির নাই সে দিল মুর্দা সমতুল্য।",
                    en: "A heart filled with the remembrance of Allah is alive, whereas a heart devoid of Zikr is like the dead.",
                  },
                ],
              },
              {
                label: { bn: "হাসীলের তরীকা", en: "Way to Attain Zikr" },
                body: {
                  bn: "শ্রেষ্ট যিকির লা-ইলাহা ইল্লাল্লাহ। উত্তম যিকির কুরআন তিলাওয়াত করা। সকাল বিকাল তিন তসবীহ আদায় করা। ‘সুবহানাল্লাহি ওয়াল হামদুলিল্লাহি ওয়ালা ইলাহা ইল্লাল্লাহু ওয়াল্লাহু আকবার’ (১০০ বার)। বেশি বেশি দরুদ পাঠ করা। যিকিরের লাভ জেনে সবাইকে দাওয়াত দেই ও দোয়া করি।",
                  en: 'The supreme Zikr is "La ilaha illallah," and the finest Zikr is reciting the Qur\'an. Let us observe the three morning and evening Tasbihs: "Subhanallahi wal-hamdulillahi wa la ilaha illallahu wallahu akbar" (100 times), and send abundant Durood upon the Prophet (SAW). Knowing the virtues of Zikr, let us invite everyone to it and make dua.',
                },
              },
            ],
          },
        ],
      },
      {
        id: "six-sifat-4",
        number: 4,
        heading: {
          bn: "ইকরামুল মুসলিমীন",
          en: "Ikramul Muslimin (Honoring Muslims)",
        },
        groups: [
          {
            parts: [
              {
                label: { bn: "উদ্দেশ্য", en: "Objective" },
                body: {
                  bn: "হর মাখলুকের উপর এহসান করা, প্রত্যেক মুসলমানের ক্বিমত বুঝে ক্বদর করা।",
                  en: "To show kindness and excellence toward all creation, and to recognize the value and honor every Muslim accordingly.",
                },
              },
              {
                label: { bn: "ফায়দা", en: "Virtues & Benefits" },
                items: [
                  {
                    bn: "মুমিনগণ পরস্পর ভাই ভাই। সুতরাং, তোমরা ভাইদের মধ্যে শান্তি স্থাপন করো, আর আল্লাহকে ভয় কর, যাতে তোমাদের প্রতি দয়া করা হয় (হুজুরাত-১০)।",
                    en: "The believers are indeed brothers to one another; so make peace between your brothers and fear Allah, that you may receive mercy (Al-Hujurat: 10).",
                  },
                  {
                    bn: "যদি কোনো মুসলমান ব্যক্তি অপর মুসলমান ভাইয়ের উপকার করার চেষ্টা করে, তবে আল্লাহ পাক তাকে দশ বছর ইতিকাফ করার সওয়াব দিবেন। (তাবারানী)",
                    en: "If a Muslim strives to benefit a fellow Muslim brother, Allah Ta'ala grants them the reward of ten years of I'tikaf (Tabarani).",
                  },
                  {
                    bn: "আল্লাহ ততক্ষন পর্যন্ত বান্দাকে সাহায্য করতে থাকবেন, যতক্ষন পর্যন্ত সে মুসলমান ভাইয়ের সাহায্য করতে থাকে (মুসলিম, আবু দাউদ)",
                    en: "Allah continues to help a servant for as long as the servant continues to help their Muslim brother (Muslim, Abu Dawud).",
                  },
                  {
                    bn: "তোমরা যমীনবাসীদের উপর দয়া করো, তাহলে আসমানবাসী অর্থাৎ, আল্লাহ তোমাদের উপর দয়া করবেন (আবু দাউদ)।",
                    en: "Show mercy to those on the earth, and the One above the heavens—Allah—will show mercy to you (Abu Dawud).",
                  },
                  {
                    bn: "নবী (সাঃ) বলেন, তোমাদের মধ্যে কেউ ঐ সময় পর্যন্ত ঈমানদার হতে পারবে না, যতক্ষন পর্যন্ত না সে আপন মুসলমান ভাইয়ের জন্য উহাই পছন্দ করে, যাহা সে নিজের জন্য পছন্দ করে (বুখারী)।",
                    en: 'The Prophet (SAW) said: "None of you truly believes until they love for their Muslim brother what they love for themselves." (Bukhari)',
                  },
                ],
              },
              {
                label: { bn: "হাসিলের তরিকা", en: "Way to Attain" },
                body: {
                  bn: "আমরা আলেমদের তাজিম করবো, বড়দের শ্রদ্ধা করবো, ছোটদের স্নেহ করবো। এর ফজিলত ও হুকুম জেনে অপর ভাইকে দাওয়াত দেই এবং সবার জন্য দোয়া করতে থাকি।",
                  en: "Let us honor the scholars (Ulama), respect our elders, and show affection to the young. Knowing its virtues and obligations, let us invite our fellow brothers to this quality and continue making dua for everyone.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "six-sifat-5",
        number: 5,
        heading: {
          bn: "তাসহীহে নিয়ত",
          en: "Tashih-e-Niyyat (Sincerity of Intention)",
        },
        groups: [
          {
            parts: [
              {
                label: { bn: "উদ্দেশ্য", en: "Objective" },
                body: {
                  bn: "আমরা যাকিছু আমল করি, তা যেন শুধুমাত্র আল্লাহ তা'আলার সন্তুষ্টির জন্যে হয়ে থাকে।",
                  en: "That every good deed we perform is solely for the pleasure of Allah Ta'ala.",
                },
              },
              {
                label: { bn: "ফায়দা", en: "Virtues & Benefits" },
                items: [
                  {
                    bn: "নবী (সাঃ) বলেন, নিশ্চয় কর্মের ফলাফল নিয়তের উপর নির্ভরশীল (বুখারী)",
                    en: 'The Prophet (SAW) said: "Indeed, the outcomes of actions depend upon intentions." (Bukhari)',
                  },
                  {
                    bn: "নবী (সাঃ) বলেন, সামান্য লোক দেখানো ইবাদতও শিরক (ইবনে মাজাহ)।",
                    en: 'The Prophet (SAW) said: "Even the slightest showing off in worship is a form of Shirk." (Ibn Majah)',
                  },
                  {
                    bn: "জাহান্নামকে ৩ শ্রেণির মানুষ, যথা: মুজাহিদ, আলিম ও দানশীল ব্যক্তি দ্বারা উদ্বোধন করা হবে কারণ তাদের কারোরই নিয়ত সহীহ ছিল না।",
                    en: "Hellfire will first be kindled with three types of people—a fighter, a scholar, and a charitable giver—because none of them had a sincere intention.",
                  },
                ],
              },
              {
                label: { bn: "হাসিলের তরীকা", en: "Way to Attain" },
                body: {
                  bn: "প্রত্যেক কাজ করার পূর্বে লক্ষ করি যে, এতে আল্লাহ তায়ালার হুকুম ও নবী (সাঃ) এর তরীকা ঠিক আছে কিনা? আল্লাহকে রাজী খুশি করার জন্য করছি কিনা? কাজের মাঝে নিজের নিয়্যতকে যাচাই করি এবং কাজের শেষে তওবা ও ইস্তেগফার পড়ি এবং কবুলিয়্যাতের জন্য আল্লাহর কাছে দুআ করি।",
                  en: "Before every action, let us check whether it aligns with the command of Allah Ta'ala and the way of the Prophet (SAW), and whether we are doing it solely to please Allah. Let us inspect our intention during the deed, and upon completion seek Tawbah and Istighfar and make dua to Allah for its acceptance.",
                },
              },
            ],
          },
        ],
      },
      {
        id: "six-sifat-6",
        number: 6,
        heading: {
          bn: "দাওয়াত ও তাবলীগ",
          en: "Dawah & Tabligh",
        },
        groups: [
          {
            parts: [
              {
                label: { bn: "উদ্দেশ্য", en: "Objective" },
                body: {
                  bn: "আল্লাহ সুবহানাহু ওয়াতায়ালার দেওয়া জান, মাল ও সময় নিয়ে আল্লাহর রাস্তায় বের হয়ে এর সহিহ ব্যবহার শিক্ষা করা। মানুষকে আল্লাহ তাআলার হুকুম ও রসুলের তরীকার দিকে ডাকা।",
                  en: "To go out in the path of Allah with the life, wealth, and time bestowed by Allah Subhanahu wa Ta'ala in order to learn their proper use, and to invite people toward the commands of Allah Ta'ala and the way of His Messenger (SAW).",
                },
              },
              {
                label: { bn: "ফায়দা", en: "Virtues & Benefits" },
                items: [
                  {
                    bn: "আল্লাহ পাক এরশাদ করেন, তোমাদের মধ্যে এমন একটা দল থাকুক, যারা (মানুষকে) কল্যাণের দিকে আহবান করে; সৎকাজের আদেশ করে ও অসৎকাজ করতে নিষেধ করে। আর এইরুপ দলই পূর্ন সফলকাম হবে (আলে-ইমরান-১০৪)।",
                    en: 'Allah Ta\'ala commands: "Let there arise out of you a group inviting to all that is good, enjoining what is right and forbidding what is wrong; and it is they who will attain complete success." (Al-Imran: 104)',
                  },
                  {
                    bn: "তোমরাই সর্বশ্রেষ্ঠ উম্মত। তোমাদেরকে মানুষের (কল্যানের) জন্য বের করা হয়েছে, তোমরা সৎকাজের আদেশ কর এবং অসৎকাজের নিষেধ করো এবং আল্লাহর প্রতি ঈমান রাখ। (আল ইমরান-১১০)",
                    en: '"You are the best Ummah brought forth for the benefit of mankind: you enjoin what is right, forbid what is wrong, and believe in Allah." (Al-Imran: 110)',
                  },
                  {
                    bn: "ঐ ব্যক্তির কথার চেয়ে কার কথা উত্তম হতে পারে যে (মানুষকে) আল্লাহর দিকে ডাকে এবং নিজেও নেক আমল করে এবং বলে, আমি মুসলমানদের মধ্য হতে একজন (হা-মীম সাজদাহ-৩৩)।",
                    en: '"Who is better in speech than one who invites to Allah, does righteous deeds, and says: Indeed, I am of the Muslims?" (Ha-Mim Sajdah: 33)',
                  },
                  {
                    bn: "আল্লাহর রাস্তায় এক সকাল বা এক বিকাল, দুনিয়া ও দুনিয়ার ভিতর যা কিছু রয়েছে তা থেকে উত্তম (বুখারী)।",
                    en: "A single morning or evening spent in the path of Allah is better than the entire world and everything within it (Bukhari).",
                  },
                  {
                    bn: "হে লোকসকল! আল্লাহ পাক বলেন, তোমরা সৎকাজে আদেশ ও অসৎকাজে নিষেধ করতে থাক। হয়ত এমন সময় আসবে, যখন তোমরা প্রার্থনা করবে, কিন্তু কবুল হবেনা, তোমরা সওয়াল করবে কিন্তু তা পূর্ন হবেনা, আর তোমরা শত্রুর বিরুদ্ধে আমার নিকট সাহায্য চাইবে, কিন্ত আমি সাহায্য করিব না। (ইবনে মাযাহ)",
                    en: '"O people! Allah Ta\'ala says: Continue enjoining good and forbidding evil, lest a time come upon you when you pray and it will not be answered, you ask and it will not be granted, and you seek My help against your enemies and I will not help you." (Ibn Majah)',
                  },
                ],
              },
              {
                label: { bn: "হাসিল করার তরীকা", en: "Way to Attain" },
                body: {
                  bn: "উলামারা এমনই একটা তরতীব শিখিয়ে দিয়েছেন যে, জীবনের প্রথম সুযোগে ৩ চিল্লা ৪ মাস আল্লাহর রাস্তায় লাগিয়ে এই কাজটিকে শিক্ষা করা। যে কোনও কাজে মহল্লার সাথী ভাইদের সাথে মাশোয়ারা করা। মওত পর্যন্ত এ কাজের সাথে লাগিয়া থাকা।",
                  en: "The scholars have taught a structured approach: at the earliest opportunity in life, spend 3 Chillas (4 months) in the path of Allah to learn this work; consult (Mashwara) with the companions of one's local neighborhood in all matters; and remain attached to this noble work until death.",
                },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "gasht-etiquette",
    order: 2,
    title: {
      bn: "গাশতের আদব",
      en: "Gasht Etiquette",
    },
    sections: createEmptySections("gasht-etiquette", 3),
  },
  {
    id: "muzakarah-topics",
    order: 3,
    title: {
      bn: "মুজাকারার বিষয়",
      en: "Muzakarah Topics",
    },
    sections: [
      {
        id: "muzakarah-1",
        number: 1,
        heading: { bn: "আমীর মানা", en: "Obeying the Amir" },
      },
      {
        id: "muzakarah-2",
        number: 2,
        heading: { bn: "আপোষে জোড়েমিল", en: "Mutual Unity & Harmony" },
      },
      {
        id: "muzakarah-3",
        number: 3,
        heading: { bn: "সফরের আদব", en: "Etiquette of Travel" },
      },
      {
        id: "muzakarah-4",
        number: 4,
        heading: { bn: "মসজিদের আদব", en: "Etiquette of the Mosque" },
      },
      { id: "muzakarah-5", number: 5, heading: { bn: "মনজিল", en: "Manzil" } },
      {
        id: "muzakarah-6",
        number: 6,
        heading: { bn: "সময়ের হেফাজত", en: "Guarding Time" },
      },
      {
        id: "muzakarah-7",
        number: 7,
        heading: { bn: "চার কাজ বেশী", en: "Four Deeds to Increase" },
      },
      {
        id: "muzakarah-8",
        number: 8,
        heading: { bn: "চার কাজ কম", en: "Four Deeds to Minimize" },
      },
      {
        id: "muzakarah-9",
        number: 9,
        heading: { bn: "চার কাজ নিষেধ", en: "Four Prohibited Matters" },
      },
      {
        id: "muzakarah-10",
        number: 10,
        heading: { bn: "এ'লান", en: "Announcement (E'lan)" },
      },
      {
        id: "muzakarah-11",
        number: 11,
        heading: { bn: "গাশতের আদব", en: "Etiquette of Gasht" },
      },
      {
        id: "muzakarah-12",
        number: 12,
        heading: { bn: "উমুমি গাশত", en: "General Gasht (Umumi)" },
      },
      {
        id: "muzakarah-13",
        number: 13,
        heading: { bn: "খুসুসি গাশত", en: "Special Gasht (Khususi)" },
      },
      {
        id: "muzakarah-14",
        number: 14,
        heading: { bn: "তাশকীলী গাশত", en: "Tashkili Gasht" },
      },
      {
        id: "muzakarah-15",
        number: 15,
        heading: { bn: "তালীমী গাশত", en: "Ta'limi Gasht" },
      },
      {
        id: "muzakarah-16",
        number: 16,
        heading: { bn: "উসূলি গাশত", en: "Usuli Gasht" },
      },
      {
        id: "muzakarah-17",
        number: 17,
        heading: { bn: "ঘুমের আদব", en: "Etiquette of Sleep" },
      },
      {
        id: "muzakarah-18",
        number: 18,
        heading: { bn: "খানার আদব", en: "Etiquette of Eating" },
      },
      {
        id: "muzakarah-19",
        number: 19,
        heading: { bn: "ইস্তিঞ্জার আদব", en: "Etiquette of Istinja" },
      },
      {
        id: "muzakarah-20",
        number: 20,
        heading: { bn: "ওজু", en: "Wudu (Ablution)" },
      },
      {
        id: "muzakarah-21",
        number: 21,
        heading: { bn: "গোসল", en: "Ghusl (Ritual Bath)" },
      },
      {
        id: "muzakarah-22",
        number: 22,
        heading: { bn: "তায়াম্মুম", en: "Tayammum (Dry Ablution)" },
      },
      {
        id: "muzakarah-23",
        number: 23,
        heading: { bn: "কসরের নামায", en: "Qasr Salah (Shortened Prayer)" },
      },
      {
        id: "muzakarah-24",
        number: 24,
        heading: { bn: "পর্দা", en: "Purdah (Modesty)" },
      },
      {
        id: "muzakarah-25",
        number: 25,
        heading: { bn: "শবগুজারি", en: "Shabguzari (Night Gathering)" },
      },
      {
        id: "muzakarah-26",
        number: 26,
        heading: { bn: "মার্কাজ", en: "Markaz (Center)" },
      },
      {
        id: "muzakarah-27",
        number: 27,
        heading: { bn: "জোর", en: "Jor (Regional Gathering)" },
      },
      {
        id: "muzakarah-28",
        number: 28,
        heading: { bn: "ইজতেমা", en: "Ijtema (Congregation)" },
      },
      {
        id: "muzakarah-29",
        number: 29,
        heading: { bn: "মাস্তুরাত কাম", en: "Masturat Work" },
      },
      {
        id: "muzakarah-30",
        number: 30,
        heading: { bn: "মুআমিলাত-মুআশারাত", en: "Mu'amalat & Mu'asharat" },
      },
      {
        id: "muzakarah-31",
        number: 31,
        heading: {
          bn: "মোয়ামালাত (কাজ করনের ব্যাখ্যা)",
          en: "Mu'amalat (Explanation of Conduct)",
        },
      },
      {
        id: "muzakarah-32",
        number: 32,
        heading: { bn: "ইনফিরাদি আমল", en: "Individual Deeds (Infiradi Amal)" },
      },
      {
        id: "muzakarah-33",
        number: 33,
        heading: {
          bn: "হুকুকুল ইবাদ",
          en: "Rights of Servants (Huququl Ibad)",
        },
      },
      {
        id: "muzakarah-34",
        number: 34,
        heading: { bn: "বিশ্ব মুরুব্বি", en: "Global Elders (Bishwa Murubbi)" },
      },
      {
        id: "muzakarah-35",
        number: 35,
        heading: { bn: "দেশী মুরুব্বি", en: "National Elders (Deshi Murubbi)" },
      },
      {
        id: "muzakarah-36",
        number: 36,
        heading: { bn: "জেলা মুরুব্বি", en: "District Elders (Zila Murubbi)" },
      },
      {
        id: "muzakarah-37",
        number: 37,
        heading: { bn: "মসজিদ ওয়ারী কাজ", en: "Mosque-wise Work" },
      },
      {
        id: "muzakarah-38",
        number: 38,
        heading: { bn: "ঘরের তালীম", en: "Home Ta'lim" },
      },
      {
        id: "muzakarah-39",
        number: 39,
        heading: { bn: "ইজতিমাঈ আমল", en: "Collective Deeds (Ijtima'i Amal)" },
      },
      {
        id: "muzakarah-40",
        number: 40,
        heading: { bn: "জামাতের নুসরত", en: "Supporting the Jamaat (Nusrat)" },
      },
      {
        id: "muzakarah-41",
        number: 41,
        heading: { bn: "আমলি ফিকির", en: "Practical Concern (Amali Fikr)" },
      },
      {
        id: "muzakarah-42",
        number: 42,
        heading: {
          bn: "ছাত্র নওজোয়ানের মেহনত",
          en: "Effort Among Students & Youth",
        },
      },
      {
        id: "muzakarah-43",
        number: 43,
        heading: {
          bn: "তোলাবাদের মেহনত",
          en: "Effort Among Madrasa Students (Talaba)",
        },
      },
      {
        id: "muzakarah-44",
        number: 44,
        heading: { bn: "মৌসুমি মেহনত", en: "Seasonal Effort" },
      },
      {
        id: "muzakarah-45",
        number: 45,
        heading: {
          bn: "মসজিদের খেদমত ও মানা খেদমত",
          en: "Mosque Service & Prohibited Services",
        },
      },
      {
        id: "muzakarah-46",
        number: 46,
        heading: {
          bn: "৬ জিনিস - দাঈর পকেট",
          en: "Six Qualities (Da'i's Pocket)",
        },
      },
      {
        id: "muzakarah-47",
        number: 47,
        heading: {
          bn: "তাবলীগের ৬ ধাপ (তোরুক তাআল্লুক, তরগীব, তাশকীল, তরতীব, তরক্কী)",
          en: "Six Steps of Tabligh (Tark, Ta'alluq, Targhib, Tashkil, Tartib, Taraqqi)",
        },
      },
      {
        id: "muzakarah-48",
        number: 48,
        heading: {
          bn: "রাহবার ছাড়া গাশত",
          en: "Gasht Without a Guide (Rahbar)",
        },
      },
      {
        id: "muzakarah-49",
        number: 49,
        heading: { bn: "নামাজের ১৩ ফরজ", en: "Thirteen Fard of Salah" },
      },
      {
        id: "muzakarah-50",
        number: 50,
        heading: {
          bn: "কাকরাইলের নজমের ৩৫টি জামাত",
          en: "35 Jamaats of Kakrail's System",
        },
      },
      {
        id: "muzakarah-51",
        number: 51,
        heading: {
          bn: "তাবলীগের বিরক্তি",
          en: "Causes of Discomfort in Tabligh",
        },
      },
      {
        id: "muzakarah-52",
        number: 52,
        heading: { bn: "নামাজের ওয়াজিব", en: "Wajib Acts of Salah" },
      },
      {
        id: "muzakarah-53",
        number: 53,
        heading: { bn: "নামাজের ট্রেনিং", en: "Training of Salah" },
      },
      {
        id: "muzakarah-54",
        number: 54,
        heading: { bn: "বিদায়ী কথা", en: "Farewell Advice" },
      },
      {
        id: "muzakarah-55",
        number: 55,
        heading: { bn: "তাবলীগের ডিকশনারি", en: "Dictionary of Tabligh Terms" },
      },
      {
        id: "muzakarah-56",
        number: 56,
        heading: {
          bn: "দ্বীনের পাঁচ শোভা",
          en: "Five Branches (Sho'ba) of Deen",
        },
      },
      {
        id: "muzakarah-57",
        number: 57,
        heading: { bn: "ঈমান", en: "Iman (Faith)" },
      },
      {
        id: "muzakarah-58",
        number: 58,
        heading: { bn: "নামাজ", en: "Salah (Prayer)" },
      },
      {
        id: "muzakarah-59",
        number: 59,
        heading: { bn: "এলেম", en: "Ilm (Knowledge)" },
      },
      {
        id: "muzakarah-60",
        number: 60,
        heading: { bn: "জিকির", en: "Zikr (Remembrance of Allah)" },
      },
      {
        id: "muzakarah-61",
        number: 61,
        heading: { bn: "ইকরাম", en: "Ikram (Honoring Muslims)" },
      },
      {
        id: "muzakarah-62",
        number: 62,
        heading: { bn: "সহীহ নিয়ত", en: "Sahih Niyyat (Sincere Intention)" },
      },
      {
        id: "muzakarah-63",
        number: 63,
        heading: { bn: "তাবলীগ", en: "Tabligh (Conveying the Message)" },
      },
      {
        id: "muzakarah-64",
        number: 64,
        heading: { bn: "বক্তার গুণাবলি", en: "Qualities of a Speaker" },
      },
      {
        id: "muzakarah-65",
        number: 65,
        heading: { bn: "মোবাইল ব্যবহার", en: "Use of Mobile Phone" },
      },
      {
        id: "muzakarah-66",
        number: 66,
        heading: { bn: "কাজা নামাজ", en: "Qaza Salah (Missed Prayers)" },
      },
      {
        id: "muzakarah-67",
        number: 67,
        heading: { bn: "বিতর নামাজ", en: "Witr Salah" },
      },
      {
        id: "muzakarah-68",
        number: 68,
        heading: { bn: "কোরআন ও দোয়া মুখস্থ", en: "Memorizing Qur'an & Duas" },
      },
      {
        id: "muzakarah-69",
        number: 69,
        heading: { bn: "মাশোয়ারার আদব", en: "Etiquette of Mashwara" },
      },
      {
        id: "muzakarah-70",
        number: 70,
        heading: { bn: "তালীমী আদব", en: "Etiquette of Ta'lim" },
      },
      {
        id: "muzakarah-71",
        number: 71,
        heading: { bn: "ইসলামিক পরিভাষা", en: "Islamic Terminology" },
      },
    ],
  },
  {
    id: "fajr-bayan",
    order: 4,
    title: {
      bn: "ফজর বাদ বয়ান",
      en: "Post-Fajr Bayan",
    },
    intro: [
      {
        bn: "ফজর বাদ বয়ানে ৬ সিফাত হুবহু বলে দিলেই হয়ে যায়। এখানে আলাদা করে দীর্ঘ বা ভিন্ন কোনো আলোচনার প্রয়োজন হয় না; বরং নির্ধারিত ৬ সিফাতের উদ্দেশ্য, ফায়দা ও হাসিলের তরীকা সংক্ষেপে ও স্পষ্টভাবে হুবহু উপস্থাপন করাই যথেষ্ট।",
        en: "In the Post-Fajr Bayan, presenting the Six Sifat verbatim as they are is sufficient. There is no need for a lengthy or separate discourse here; concisely and clearly presenting the established objectives, virtues, and ways to attain each of the Six Sifat just as they are is enough.",
      },
    ],
    actionLink: {
      targetTopicId: "six-sifat",
      label: {
        bn: "৬ সিফাত পড়ুন",
        en: "Read Six Sifat",
      },
    },
    sections: [],
  },
  {
    id: "maghrib-bayan",
    order: 5,
    title: {
      bn: "মাগরিব বাদ বয়ান",
      en: "Post-Maghrib Bayan",
    },
    intro: [
      {
        bn: "মাগরিব বাদ বয়ান কিছুটা দীর্ঘ হতে পারে, কিংবা কোনো একটি বা একাধিক সিফাত নিয়ে বিস্তারিত আলোচনা হতে পারে—তবে বয়ানের মূল কথা যেন অবশ্যই ৬ সিফাতের ভেতরেই থাকে। আর যে বিষয় নিয়েই আলোচনা করা হোক না কেন, বয়ানের শেষে যেন অবশ্যই দাওয়াত ও তাবলীগের কথার দিকে ফিরে আসা হয় এবং এই পয়েন্টের ওপর তাশকীল করেই বয়ান শেষ করা হয়।",
        en: "The Post-Maghrib Bayan may be somewhat longer, or one or more Sifat may be discussed in greater detail—however, the core message must strictly remain within the Six Sifat. Furthermore, whichever Sifat or topic is discussed, the bayan should always conclude by returning to Dawah & Tabligh and making Tashkil on that point.",
      },
    ],
    sections: [],
  },
  {
    id: "varsity-contacts",
    order: 6,
    hidden: true,
    title: {
      bn: "ভার্সিটি যোগাযোগ",
      en: "Varsity Contacts",
    },
    sections: [],
  },
];

export const VISIBLE_TOPICS: TopicData[] = TOPICS.filter((topic) => !topic.hidden);

export const TOPIC_MAP: Record<TopicId, TopicData> = TOPICS.reduce(
  (acc, topic) => {
    acc[topic.id] = topic;
    return acc;
  },
  {} as Record<TopicId, TopicData>,
);

export const UI_COPY = {
  brandTitle: {
    bn: "তাবলীগ",
    en: "Tablig",
  },
  brandSubtitle: "tablig.pages.dev",
  verification: {
    heading: {
      bn: "তথ্যসূত্র ও তত্ত্বাবধান",
      en: "Verified Source",
    },
    bnBefore: "এখানে সংকলিত প্রতিটি বিষয় ব্যক্তিগত কোনো মতামত নয়; বরং ",
    bnHighlight: "কাকরাইল মাদ্রাসার সম্মানিত হুজুর আবু যর সাহেবের",
    bnAfter: " নিকট থেকে যাচাইকৃত ও সংকলিত।",
    enBefore:
      "The topics compiled here are not personal opinions; rather, they are verified and compiled with ",
    enHighlight: "respected Huzoor Abu Jor Saheb of Kakrail Madrasa",
    enAfter: ".",
  },
  language: {
    bnLabel: "বাংলা",
    enLabel: "English",
    ariaLabel: {
      bn: "ভাষা পরিবর্তন করুন",
      en: "Switch language",
    },
  },
  navigation: {
    openMenu: {
      bn: "মেনু খুলুন",
      en: "Open menu",
    },
    closeMenu: {
      bn: "মেনু বন্ধ করুন",
      en: "Close menu",
    },
    sidebarLabel: {
      bn: "বিষয়সমূহ",
      en: "Topics navigation",
    },
    backToOverview: {
      bn: "সকল বিষয়",
      en: "All Topics",
    },
    previous: {
      bn: "পূর্ববর্তী",
      en: "Previous",
    },
    next: {
      bn: "পরবর্তী",
      en: "Next",
    },
    expandAll: {
      bn: "সব খুলুন",
      en: "Expand all",
    },
    collapseAll: {
      bn: "সব বন্ধ করুন",
      en: "Collapse all",
    },
  },
  fontSize: {
    label: {
      bn: "লেখার সাইজ",
      en: "Text size",
    },
    decrease: {
      bn: "অ-",
      en: "A-",
    },
    increase: {
      bn: "অ+",
      en: "A+",
    },
    decreaseAria: {
      bn: "লেখা ছোট করুন",
      en: "Decrease text size",
    },
    increaseAria: {
      bn: "লেখা বড় করুন",
      en: "Increase text size",
    },
    options: {
      sm: { bn: "ছোট", en: "Small" },
      md: { bn: "স্বাভাবিক", en: "Normal" },
      lg: { bn: "বড়", en: "Large" },
      xl: { bn: "অতি বড়", en: "XL" },
    },
  },
} as const;
