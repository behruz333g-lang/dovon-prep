import type { profileEn } from "./profile.en";

type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };

export const profileUz: Widen<typeof profileEn> = {
  title: "Profil",
  memberSince: "A’zo bo‘lgan sana",
  targetScore: "Maqsadli ball",
  xp: "Jami XP",
  streak: "Kunlik seriya",
  completedMocks: "Tugatilgan testlar",
  accuracy: "Aniqlik",
  badgesTitle: "Olingan nishonlar",
  noBadges: "Nishonlarni ochish uchun mashqlar va sinov testlarini bajaring.",
  editProfile: "Profilni tahrirlash",
  saveChanges: "O‘zgarishlarni saqlash",
  saving: "Saqlanmoqda…",
  saved: "Profil yangilandi.",
  uploadAvatar: "Rasm yuklash",
  uploadingAvatar: "Yuklanmoqda…",
  avatarHint: "2 MB gacha JPG, PNG yoki WebP.",
  avatarUpdated: "Profil rasmi yangilandi.",
  fullNameLabel: "To‘liq ism",
  countryLabel: "Mamlakat",
  targetScoreLabel: "Maqsadli ball",
  bioLabel: "Haqida",
  roleLabels: {
    student: "O‘quvchi",
    teacher: "Repetitor",
    admin: "Administrator",
  },
  badges: {
    firstSteps: { title: "Ilk qadamlar", desc: "Dastlabki 50 XP to‘plandi." },
    streak7: { title: "7 kunlik intizom", desc: "7 kun ketma-ket shug‘ullanildi." },
    scholar500: { title: "Tirishqoq o‘quvchi", desc: "500+ XP to‘plandi." },
    mockFinisher: { title: "Sinov yakunlovchi", desc: "To‘liq adaptiv raqamli test yakunlandi." },
    target1400: { title: "1400+ natija", desc: "Raqamli testda 1400 yoki undan yuqori ball olindi." },
  },
};
