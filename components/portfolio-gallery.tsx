"use client";

import { GalleryItem } from "@/lib/gallery-data";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  Sofa,
  ChefHat,
  Bath,
  Bed,
  Puzzle,
  Layout,
  Building2,
  Presentation,
  PaintBucket,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sofa,
  ChefHat,
  Bath,
  Bed,
  Puzzle,
  Layout,
  Building2,
  Presentation,
  PaintBucket,
  Wrench,
};

export function PortfolioGallery({ items }: { items: GalleryItem[] }) {
  const [selected, setSelected] = useState<GalleryItem | null>(null);
  const [filter, setFilter] = useState("all");

  const filtered =
    filter === "all" ? items : items.filter((item) => item.category === filter);

  return (
    <>
      <div
        className="flex flex-wrap gap-2 justify-center mb-10"
        role="group"
        aria-label="Фильтр по категориям"
      >
        {["all", ...new Set(items.map((i) => i.category))].map((cat) => {
          const label =
            cat === "all"
              ? "Все"
              : cat === "apartment"
                ? "Квартиры"
                : cat === "furniture"
                  ? "Мебель"
                  : cat === "office"
                    ? "Офисы"
                    : cat === "after-renovation"
                      ? "После ремонта"
                      : cat;
          return (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              aria-pressed={filter === cat}
              className={cn(
                "rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                filter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              )}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => {
          const Icon = iconMap[item.icon] || Layout;
          return (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <button
                onClick={() => setSelected(item)}
                className="w-full text-left"
                aria-label={`${item.title} — открыть в увеличенном виде`}
              >
                <div
                  className="aspect-[4/3] flex flex-col items-center justify-center gap-3 p-6 transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: `linear-gradient(135deg, ${item.gradients[0]}, ${item.gradients[1]})`,
                  }}
                >
                  <Icon
                    className="h-10 w-10 text-foreground/60"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-center text-foreground/80 leading-snug">
                    {item.title}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/5" />
              </button>
            </article>
          );
        })}
      </div>

      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        {selected && (
          <DialogContent
            className="max-w-3xl p-0 overflow-hidden"
            showCloseButton={false}
          >
            <div
              className="aspect-[4/3] flex flex-col items-center justify-center gap-4 p-12"
              style={{
                background: `linear-gradient(135deg, ${selected.gradients[0]}, ${selected.gradients[1]})`,
              }}
            >
              {(() => {
                const Icon = iconMap[selected.icon] || Layout;
                return (
                  <Icon
                    className="h-20 w-20 text-foreground/40"
                    aria-hidden="true"
                  />
                );
              })()}
              <DialogTitle className="text-xl text-center text-foreground/80">
                {selected.title}
              </DialogTitle>
            </div>
            <button
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 rounded-full bg-background/80 p-1.5 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Закрыть"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}
