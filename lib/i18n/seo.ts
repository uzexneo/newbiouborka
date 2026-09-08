import type { Locale } from "./config";

export interface SeoMeta {
  htmlLang: string;
  ogLocale: string;
  title: string;
  description: string;
}

export const seoByLocale: Record<Locale, SeoMeta> = {
  ru: {
    htmlLang: "ru",
    ogLocale: "ru_RU",
    title:
      "Уборка квартир в Ташкенте — BIOUBORKA.UZ | Биоуборка и химчистка мебели",
    description:
      "Профессиональная биоуборка квартир и домов в Ташкенте. Химчистка мебели и ковров безопасными средствами. Телефон +998 93 375 27 02. Работаем по всему Ташкенту.",
  },
  uzKrill: {
    htmlLang: "uz",
    ogLocale: "uz_Cyrl",
    title:
      "Тошкентда квартира тозалаш — BIOUBORKA.UZ | Био тозалаш ва мебел кимёвий тозалаш",
    description:
      "Тошкентда квартира ва уйларни профессионал био тозалаш. Мебел ва гиламларни хавфсиз воситалар билан кимёвий тозалаш. Телефон +998 93 375 27 02. Бутун Тошкент бўйлаб ишлаймиз.",
  },
  uzLatin: {
    htmlLang: "uz-latn",
    ogLocale: "uz_Latn",
    title:
      "Toshkentda kvartira tozalash — BIOUBORKA.UZ | Bio tozalash va mebel kimyoviy tozalash",
    description:
      "Toshkentda kvartira va uylarni professional bio tozalash. Mebel va gilamlarni xavfsiz vositalar bilan kimyoviy tozalash. Telefon +998 93 375 27 02. Butun Toshkent bo'ylab ishlaymiz.",
  },
};
