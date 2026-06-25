import Link from "next/link";
import {
  Leaf,
  Sparkles,
  ShieldCheck,
  Wind,
  ArrowRight,
  Home,
  Sofa,
  Hammer,
  RefreshCw,
} from "lucide-react";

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
    icon: Home,
    title: "Уборка квартир",
    description:
      "Генеральная, поддерживающая уборка и уборка после арендаторов. Полный спектр услуг для вашего комфорта.",
    price: "от 150 000 сум",
  },
  {
    icon: Sofa,
    title: "Химчистка мебели",
    description:
      "Профессиональная чистка диванов, кресел, матрасов и ковров. Удаляем пятна и запахи.",
    price: "от 80 000 сум",
  },
  {
    icon: Hammer,
    title: "Уборка после ремонта",
    description:
      "Удаление строительной пыли, очистка окон и поверхностей. Приводим квартиру в порядок после ремонта.",
    price: "от 250 000 сум",
  },
  {
    icon: RefreshCw,
    title: "Поддерживающая уборка",
    description:
      "Регулярная уборка для поддержания идеальной чистоты. Еженедельно или по вашему графику.",
    price: "от 100 000 сум",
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
                <div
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
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="services" className="container mx-auto px-4 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center space-y-3 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Наши услуги
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Профессиональная биоуборка для дома и офиса. Прозрачные цены без
              скрытых доплат.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="card-hover rounded-xl border bg-card p-6 flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 mb-4">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                    {service.description}
                  </p>
                  <div className="text-lg font-bold text-primary mb-4">
                    {service.price}
                  </div>
                  <Link
                    href="#"
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-all hover:bg-primary/90"
                  >
                    Заказать
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
