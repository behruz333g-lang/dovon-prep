import type { Dictionary } from "./en";
import { authUz } from "./messages/auth.uz";
import { portalUz } from "./messages/portal.uz";
import { profileUz } from "./messages/profile.uz";

/**
 * O‘zbekcha (lotin yozuvi). Tutuq belgilari: o‘, g‘ uchun ‘ (U+2018), ’ (U+2019) uchun alohida belgi.
 */
export const uz: Dictionary = {
  meta: {
    description:
      "SAT® imtihoniga raqamli tayyorgarlik, repetitorlar uchun sinflar va jonli viktorina bellashuvlari — ingliz va o‘zbek tillarida.",
  },
  localeToggle: {
    label: "Til",
    changed: "Til o‘zbekchaga o‘zgartirildi",
  },
  home: {
    eyebrow: "SAT® imtihoniga raqamli tayyorgarlik",
    title: "Maqsadingizdagi ballga modulma-modul ko‘tariling.",
    lead: "Imtihon kunidagidek vaqtli mashqlar, xatolaringizni siz uchun eslab qoladigan xatolar daftari va repetitor keyingi darsda nimani o‘tishni aniq ko‘radigan sinflar.",
    pillars: {
      students: {
        title: "O‘quvchilar uchun",
        body: "400 dan 1600 gacha baholanadigan adaptiv sinov testlari, bo‘limlar bo‘yicha savollar banki va shaxsiy lug‘atingiz.",
      },
      teachers: {
        title: "Repetitorlar va o‘quv markazlari uchun",
        body: "Kod orqali qo‘shiladigan sinflar, bir necha daqiqada tuziladigan uy vazifalari va sinfingiz eng ko‘p xato qilgan beshta savol.",
      },
      live: {
        title: "Jonli bellashuvlar",
        body: "Viktorinani doskaga chiqaring — o‘quvchilar 6 xonali PIN bilan telefonidan javob beradi.",
      },
    },
    status: "Ro‘yxatdan o‘tish tez orada ochiladi.",
  },
  loading: {
    label: "Yuklanmoqda…",
  },
  error: {
    title: "Nimadir noto‘g‘ri ketdi",
    body: "Sahifa yuklanmadi. Qayta urinib ko‘ring; xato takrorlansa, birozdan keyin qaytib keling.",
    retry: "Qayta urinish",
    home: "Bosh sahifaga qaytish",
    reference: "Xato kodi: {digest}",
  },
  notFound: {
    title: "Bunday sahifa yo‘q",
    body: "Havola eskirgan yoki xato yozilgan bo‘lishi mumkin.",
    home: "Bosh sahifaga qaytish",
  },
  footer: {
    copyright: "© {year} {brand}",
    privacy: "Maxfiylik siyosati",
    terms: "Foydalanish shartlari",
  },
  auth: authUz,
  portal: portalUz,
  profile: profileUz,
};
