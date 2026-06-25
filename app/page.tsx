import type { Metadata } from "next";
import Link from "next/link";
import { ServiceCardsSection } from "@/components/service-cards-section";
import { ContactsSection } from "@/components/contacts-section";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { galleryItems } from "@/lib/gallery-data";
import {
  Leaf,
  Sparkles,
  ShieldCheck,
  Wind,
  ArrowRight,
  Star,
  Heart,
  Users,
  Award,
  Quote,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Профессиональная биоуборка в Ташкенте",
  description:
    "BIOUBORKA.UZ — экологичная уборка квартир и домов в Ташкенте. Безопасные био-средства, химчистка мебели, уборка после ремонта. Забота о вашем здоровье.",
  openGraph: {
    title: "BIOUBORKA.UZ — Профессиональная биоуборка в Ташкенте",
    description:
      "Экологичная уборка квартир и домов в Ташкенте. Безопасные био-средства, химчистка мебели, уборка после ремонта.",
  },
};

const benefits = [
  {
    icon: ShieldCheck,
    title: "Безопасные средства",
    description:
      "Только сертифицированные био-средства без хлора и агрессивной химии",
  },
  {
    icon: Wind,
    title: "Гипоаллергенно",
    description: "Уборка безопасна для детей, аллергиков и домашних животных",
  },
  {
    icon: Sparkles,
    title: "Глубокое очищение",
    description: "Профессиональный подход к чистоте каждого уголка вашего дома",
  },
];

const services = [
  {
    icon: "Home",
    title: "Уборка квартир",
    description:
      "Генеральная, поддерживающая уборка и уборка после арендаторов. Полный спектр услуг для вашего комфорта.",
    price: "от 150 000 сум",
  },
  {
    icon: "Sofa",
    title: "Химчистка мебели",
    description:
      "Профессиональная чистка диванов, кресел, матрасов и ковров. Удаляем пятна и запахи.",
    price: "от 80 000 сум",
  },
  {
    icon: "Hammer",
    title: "Уборка после ремонта",
    description:
      "Удаление строительной пыли, очистка окон и поверхностей. Приводим квартиру в порядок после ремонта.",
    price: "от 250 000 сум",
  },
  {
    icon: "RefreshCw",
    title: "Поддерживающая уборка",
    description:
      "Регулярная уборка для поддержания идеальной чистоты. Еженедельно или по вашему графику.",
    price: "от 100 000 сум",
  },
];

const values = [
  {
    icon: Heart,
    title: "Забота о здоровье",
    description:
      "Используем только био-средства, безопасные для людей, животных и окружающей среды.",
  },
  {
    icon: Users,
    title: "Профессиональная команда",
    description:
      "Все сотрудники проходят обучение и имеют опыт работы от 2 лет. Работаем аккуратно и ответственно.",
  },
  {
    icon: Award,
    title: "Гарантия качества",
    description:
      "Если вам что-то не понравится — переделаем бесплатно. Наша репутация — главный актив.",
  },
];

const testimonials = [
  {
    name: "Анна",
    location: "Чиланзарский район",
    text: "Заказала генеральную уборку после ремонта. Ребята приехали вовремя, всё сделали идеально. Даже окна помыли до блеска! Очень довольна, буду заказывать поддерживающую уборку регулярно.",
    rating: 5,
  },
  {
    name: "Сергей",
    location: "Мирабадский район",
    text: "Давно искал экологичную уборку в Ташкенте. BIOUBORKA.UZ приятно удивили — никакой химии, всё пахнет свежестью. У меня аллергия, и после уборки ни разу не чихнул. Рекомендую!",
    rating: 5,
  },
  {
    name: "Марина",
    location: "Юнусабадский район",
    text: "Заказывала химчистку дивана. Пятна от кофе и вина — всё вывели. Диван как новый! Цена адекватная, приехали прямо на дом. Очень удобно.",
    rating: 5,
  },
  {
    name: "Дмитрий",
    location: "Шайхантахурский район",
    text: "Пользуюсь услугами уже три месяца — поддерживающая уборка раз в неделю. Всегда чисто, аккуратно, без напоминаний. Отличный сервис за разумные деньги.",
    rating: 4,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="pattern-grid absolute inset-0 opacity-40" />
        <div className="gradient-hero-light absolute inset-0" />
        <div className="relative container mx-auto px-4 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl mx-auto text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
              <Leaf className="h-8 w-8 text-primary" />
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                Чистота, которая
                <br />
                <span className="text-primary">заботится о вас</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg mx-auto">
                BIOUBORKA.UZ — профессиональная экологичная уборка квартир и
                домов в Ташкенте. Безопасно для вас и природы.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="#services"
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-xs transition-all hover:bg-primary/90"
              >
                Наши услуги
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#contacts"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-6 py-2.5 text-sm font-medium transition-all hover:bg-muted"
              >
                Связаться с нами
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-3 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Почему биоуборка?
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Мы используем экологичные средства, которые эффективно очищают и
              полностью безопасны для здоровья.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <article
                  key={benefit.title}
                  className="card-hover rounded-xl border bg-card p-6 space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceCardsSection services={services} />

      <section id="about" className="container mx-auto px-4 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                О компании
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  BIOUBORKA.UZ — профессиональный сервис экологичной уборки в
                  Ташкенте. Мы объединили многолетний опыт клининга с
                  современными био-технологиями, чтобы предложить вам чистоту
                  без компромиссов для здоровья.
                </p>
                <p>
                  Все наши средства имеют сертификаты безопасности и полностью
                  биоразлагаемы. Мы принципиально не используем хлор,
                  агрессивные щёлочи и синтетические отдушки — только
                  эффективные ферментные и растительные составы.
                </p>
                <p>
                  Наша цель — сделать ваш дом не просто чистым, а по-настоящему
                  безопасным для вас, ваших детей и домашних питомцев.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {values.map((value, i) => {
                const Icon = value.icon;
                return (
                  <article
                    key={value.title}
                    className="card-hover rounded-xl border bg-card p-5 space-y-2 animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${i * 100}ms` }}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-4.5 w-4.5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm">{value.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-16 sm:py-20">
          <div className="max-w-5xl mx-auto">
            <div className="text-center space-y-3 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Отзывы клиентов
              </h2>
              <p className="text-muted-foreground max-w-md mx-auto">
                Более 500 довольных клиентов в Ташкенте. Вот что говорят о нас
                те, кто уже попробовал биоуборку.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {testimonials.map((review, i) => (
                <article
                  key={review.name}
                  className="card-hover rounded-xl border bg-card p-6 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div
                    className="flex gap-0.5 mb-3"
                    aria-label={`${review.rating} из 5`}
                  >
                    {Array.from({ length: 5 }, (_, j) => (
                      <Star
                        key={j}
                        className={`h-4 w-4 ${
                          j < review.rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="relative flex-1">
                    <Quote className="h-6 w-6 text-primary/20 absolute -top-1 -left-1" />
                    <p className="text-sm text-muted-foreground leading-relaxed pl-4 relative z-10">
                      {review.text}
                    </p>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-xs">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{review.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {review.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="container mx-auto px-4 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-3 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Наши работы
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Фотографии выполненных работ — убедитесь в качестве сами
            </p>
          </div>
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <PortfolioGallery items={galleryItems} />
          </div>
        </div>
      </section>

      <ContactsSection />
    </>
  );
}
