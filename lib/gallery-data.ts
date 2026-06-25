export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  gradients: [string, string];
  icon: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Гостиная до/после генеральной уборки",
    category: "apartment",
    gradients: ["#e0f2fe", "#bae6fd"],
    icon: "Sofa",
  },
  {
    id: "g2",
    title: "Кухня после биоуборки",
    category: "apartment",
    gradients: ["#d1fae5", "#a7f3d0"],
    icon: "ChefHat",
  },
  {
    id: "g3",
    title: "Ванная комната — идеальный блеск",
    category: "apartment",
    gradients: ["#e0e7ff", "#c7d2fe"],
    icon: "Bath",
  },
  {
    id: "g4",
    title: "Спальня — чистота и свежесть",
    category: "apartment",
    gradients: ["#fce7f3", "#fbcfe8"],
    icon: "Bed",
  },
  {
    id: "g5",
    title: "Детская комната — безопасная чистота",
    category: "apartment",
    gradients: ["#dbeafe", "#bfdbfe"],
    icon: "Puzzle",
  },
  {
    id: "g6",
    title: "Химчистка дивана — до и после",
    category: "furniture",
    gradients: ["#fef3c7", "#fde68a"],
    icon: "Sofa",
  },
  {
    id: "g7",
    title: "Чистка ковра — выведены пятна",
    category: "furniture",
    gradients: ["#ede9fe", "#ddd6fe"],
    icon: "Layout",
  },
  {
    id: "g8",
    title: "Химчистка матраса — гигиена и свежесть",
    category: "furniture",
    gradients: ["#ffedd5", "#fed7aa"],
    icon: "Bed",
  },
  {
    id: "g9",
    title: "Офисное помещение после уборки",
    category: "office",
    gradients: ["#ecfdf5", "#a7f3d0"],
    icon: "Building2",
  },
  {
    id: "g10",
    title: "Переговорная — идеальный порядок",
    category: "office",
    gradients: ["#f0f9ff", "#bae6fd"],
    icon: "Presentation",
  },
  {
    id: "g11",
    title: "Квартира после ремонта — убрана",
    category: "after-renovation",
    gradients: ["#f5f3ff", "#c4b5fd"],
    icon: "PaintBucket",
  },
  {
    id: "g12",
    title: "Удаление строительной пыли",
    category: "after-renovation",
    gradients: ["#fef2f2", "#fecaca"],
    icon: "Wrench",
  },
];
