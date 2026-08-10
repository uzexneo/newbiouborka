import type { Locale } from "./config";

const ru = {
  "nav.home": "Главная",
  "nav.services": "Услуги",
  "nav.portfolio": "Портфолио",
  "nav.about": "О нас",
  "nav.contacts": "Контакты",
  "switch.label": "Язык",
  "footer.tagline": "Профессиональная биоуборка в Ташкенте.",
  "footer.subtagline": "Чистота без вреда для здоровья.",
  "footer.contacts": "Контакты",
  "footer.social": "Мы в соцсетях",
  "footer.rights": "Все права защищены.",
} as const;

const uzKrill = {
  "nav.home": "Бош саҳифа",
  "nav.services": "Хизматлар",
  "nav.portfolio": "Портфолио",
  "nav.about": "Биз ҳақимизда",
  "nav.contacts": "Алоқа",
  "switch.label": "Тил",
  "footer.tagline": "Тошкентда профессионал био тозалаш.",
  "footer.subtagline": "Соғлиққа зарарсиз тозалик.",
  "footer.contacts": "Алоқа",
  "footer.social": "Ижтимоий тармоқларда",
  "footer.rights": "Барча ҳуқуқлар ҳимояланган.",
} as const;

const uzLatin = {
  "nav.home": "Bosh sahifa",
  "nav.services": "Xizmatlar",
  "nav.portfolio": "Portfolio",
  "nav.about": "Biz haqimizda",
  "nav.contacts": "Aloqa",
  "switch.label": "Til",
  "footer.tagline": "Toshkentda professional bio tozalash.",
  "footer.subtagline": "Salomatlikka zararsiz tozalik.",
  "footer.contacts": "Aloqa",
  "footer.social": "Ijtimoiy tarmoqlarda",
  "footer.rights": "Barcha huquqlar himoyalangan.",
} as const;

export type TranslationKey = keyof typeof ru;

export const dictionaries: Record<Locale, Record<TranslationKey, string>> = {
  ru,
  uzKrill,
  uzLatin,
};

export type Messages = Record<TranslationKey, string>;
