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
    gradients: ["#ecfdf5", "#bbf7d0"],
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
    gradients: ["#f0fdf4", "#86efac"],
    icon: "Bath",
  },
  {
    id: "g4",
    title: "Спальня — чистота и свежесть",
    category: "apartment",
    gradients: ["#ecfdf5", "#bbf7d0"],
    icon: "Bed",
  },
  {
    id: "g5",
    title: "Детская комната — безопасная чистота",
    category: "apartment",
    gradients: ["#f0fdf4", "#a7f3d0"],
    icon: "Puzzle",
  },
  {
    id: "g6",
    title: "Химчистка дивана — до и после",
    category: "furniture",
    gradients: ["#dcfce7", "#86efac"],
    icon: "Sofa",
  },
  {
    id: "g7",
    title: "Чистка ковра — выведены пятна",
    category: "furniture",
    gradients: ["#ecfdf5", "#bbf7d0"],
    icon: "Layout",
  },
  {
    id: "g8",
    title: "Химчистка матраса — гигиена и свежесть",
    category: "furniture",
    gradients: ["#f0fdf4", "#a7f3d0"],
    icon: "Bed",
  },
  {
    id: "g9",
    title: "Офисное помещение после уборки",
    category: "office",
    gradients: ["#dcfce7", "#6ee7b7"],
    icon: "Building2",
  },
  {
    id: "g10",
    title: "Переговорная — идеальный порядок",
    category: "office",
    gradients: ["#ecfdf5", "#a7f3d0"],
    icon: "Presentation",
  },
  {
    id: "g11",
    title: "Квартира после ремонта — убрана",
    category: "after-renovation",
    gradients: ["#f0fdf4", "#86efac"],
    icon: "PaintBucket",
  },
  {
    id: "g12",
    title: "Удаление строительной пыли",
    category: "after-renovation",
    gradients: ["#ecfdf5", "#bbf7d0"],
    icon: "Wrench",
  },
];
