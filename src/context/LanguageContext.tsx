import React, { createContext, useContext, ReactNode } from 'react';

export type Language = 'uz';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<string, string> = {
  // Nav
  'nav.home': 'Asosiy',
  'nav.nav_chart': 'NAV Grafik',
  'nav.cabinet': 'Kabinet',
  'nav.prop': 'Prop Imtihon',
  'nav.leaderboard': 'Reyting',
  'nav.oferta': 'Oferta',
  'nav.login': 'Kirish',
  'nav.register': "Ro'yxatdan o'tish",
  'nav.logout': 'Chiqish',

  // Hero
  'hero.badge': 'SUN\'IY INTELLEKT ASOSIDA',
  'hero.title_start': 'Forex savdolarini AI bilan',
  'hero.title_accent': 'soddalashtiring va avtomatlashtiring',
  'hero.desc': "Sun'iy intellekt asosida professional Forex savdolari, shaffof 50/50 daromad taqsimoti hamda 100 000 so'mlik signallar va video ta'lim obunasi.",
  'hero.start_investing': 'Sarmoya kiritish',
  'hero.take_exam': 'Signallar & Ta\'lim',
  'hero.view_stats': 'Statistika',

  // Stats
  'stats.total_equity': 'Boshqaruvdagi summa',
  'stats.current_nav': 'Bugungi daromad',
  'stats.investors_count': 'Faol investorlar',
  'stats.split_ratio': 'Umumiy savdolar',
  'stats.split_val': '50% XF / 50% Sizga',

  // Common buttons
  'btn.deposit': 'Sarmoya kiritish',
  'btn.withdraw': 'Mablag‘ yechish',
  'btn.apply_exam': 'Signallar obunasi (100 000 UZS)',
  'btn.close': 'Yopish',
  'btn.cancel': 'Bekor qilish',
  'btn.save': 'Saqlash',
  'btn.loading': 'Yuklanmoqda...',

  // User Profile Dropdown
  'user.cabinet': 'Shaxsiy Kabinet',
  'user.deposit': 'Depozit qilish',
  'user.withdraw': 'Mablag‘ yechish',
  'user.prop': 'Prop Imtihon',
  'user.portfolio': 'Portfel qiymati',
  'user.points': 'XP Ballar',
  'user.role_admin': 'Admin',
  'user.role_investor': 'Investor',
  'user.role_trader': 'Treyder',
  'user.referral_code': 'Referal kodi',
  'user.copied': 'Nusxalandi!',
};

const LanguageContext = createContext<LanguageContextType>({
  lang: 'uz',
  setLang: () => {},
  t: (key) => translations[key] || key,
});

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const lang: Language = 'uz';
  const setLang = (_newLang: Language) => {};

  const t = (key: string): string => {
    return translations[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useTranslation = () => useContext(LanguageContext);
