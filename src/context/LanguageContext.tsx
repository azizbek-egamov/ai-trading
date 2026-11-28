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
  'hero.badge': 'SHAFFOF VA ISHONCHLI COPYTRADE',
  'hero.title_start': 'Professional Forex Treyding —',
  'hero.title_accent': 'Adolatli Taqsimot',
  'hero.desc': "Master Account orqali professional savdolar, dinamik NAV va Investment Units asosidagi shaffof 50/50 daromad taqsimoti hamda 100 000 so'mlik saralash imtihoni.",
  'hero.start_investing': 'Investitsiya qilish',
  'hero.take_exam': 'Prop Imtihon topshirish',
  'hero.view_stats': 'Jonli Statistikani ko‘rish',

  // Stats
  'stats.total_equity': 'G‘azna Kapitali',
  'stats.current_nav': 'Joriy NAV Qiymati',
  'stats.investors_count': 'Faol Investorlar',
  'stats.split_ratio': 'Foyda Taqsimoti',
  'stats.split_val': '50% XF / 50% Sizga',

  // Common buttons
  'btn.deposit': 'Depozit kiritish',
  'btn.withdraw': 'Mablag‘ yechish',
  'btn.apply_exam': '100 000 so‘mlik Imtihon',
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
