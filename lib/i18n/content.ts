import type { LucideIcon } from "lucide-react";
import { ShieldCheck, Wind, Sparkles, Heart, Users, Award } from "lucide-react";
import type { TranslationKey } from "./translations";

export interface ServiceMeta {
  id: string;
  icon: string;
  titleKey: TranslationKey;
  descKey: TranslationKey;
  priceKey: TranslationKey;
}

export const SERVICES: ServiceMeta[] = [
  {
    id: "apartment",
    icon: "Home",
    titleKey: "services.0.title",
    descKey: "services.0.desc",
    priceKey: "services.0.price",
  },
  {
    id: "furniture",
    icon: "Sofa",
    titleKey: "services.1.title",
    descKey: "services.1.desc",
    priceKey: "services.1.price",
  },
  {
    id: "renovation",
    icon: "Hammer",
    titleKey: "services.2.title",
    descKey: "services.2.desc",
    priceKey: "services.2.price",
  },
  {
    id: "maintenance",
    icon: "RefreshCw",
    titleKey: "services.3.title",
    descKey: "services.3.desc",
    priceKey: "services.3.price",
  },
];

export interface TextCardMeta {
  icon: LucideIcon;
  titleKey: TranslationKey;
  descKey: TranslationKey;
}

export const BENEFITS: TextCardMeta[] = [
  {
    icon: ShieldCheck,
    titleKey: "benefits.0.title",
    descKey: "benefits.0.desc",
  },
  { icon: Wind, titleKey: "benefits.1.title", descKey: "benefits.1.desc" },
  {
    icon: Sparkles,
    titleKey: "benefits.2.title",
    descKey: "benefits.2.desc",
  },
];

export const VALUES: TextCardMeta[] = [
  { icon: Heart, titleKey: "values.0.title", descKey: "values.0.desc" },
  { icon: Users, titleKey: "values.1.title", descKey: "values.1.desc" },
  { icon: Award, titleKey: "values.2.title", descKey: "values.2.desc" },
];

export interface TestimonialMeta {
  nameKey: TranslationKey;
  locationKey: TranslationKey;
  textKey: TranslationKey;
  rating: number;
}

export const TESTIMONIALS: TestimonialMeta[] = [
  {
    nameKey: "testimonials.0.name",
    locationKey: "testimonials.0.location",
    textKey: "testimonials.0.text",
    rating: 5,
  },
  {
    nameKey: "testimonials.1.name",
    locationKey: "testimonials.1.location",
    textKey: "testimonials.1.text",
    rating: 5,
  },
  {
    nameKey: "testimonials.2.name",
    locationKey: "testimonials.2.location",
    textKey: "testimonials.2.text",
    rating: 5,
  },
  {
    nameKey: "testimonials.3.name",
    locationKey: "testimonials.3.location",
    textKey: "testimonials.3.text",
    rating: 4,
  },
];

export function categoryKey(category: string): TranslationKey {
  switch (category) {
    case "apartment":
      return "gallery.apartment";
    case "furniture":
      return "gallery.furniture";
    case "office":
      return "gallery.office";
    case "after-renovation":
      return "gallery.after-renovation";
    default:
      return "gallery.all";
  }
}

export function galleryTitleKey(id: string): TranslationKey {
  return `gallery.${id}` as TranslationKey;
}
