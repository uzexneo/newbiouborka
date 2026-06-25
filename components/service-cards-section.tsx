"use client";

import { useState } from "react";
import { OrderFormModal } from "@/components/order-form-modal";
import { Home, Sofa, Hammer, RefreshCw } from "lucide-react";

const iconMap: Record<
  string,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  Home,
  Sofa,
  Hammer,
  RefreshCw,
};

interface Service {
  icon: string;
  title: string;
  description: string;
  price: string;
}

interface ServiceCardsSectionProps {
  services: Service[];
}

export function ServiceCardsSection({ services }: ServiceCardsSectionProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  const handleOrderClick = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    setModalOpen(true);
  };

  return (
    <>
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
              const Icon = iconMap[service.icon];
              return (
                <article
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
                  <button
                    type="button"
                    onClick={() => handleOrderClick(service.title)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-xs transition-all hover:bg-primary/90"
                  >
                    Заказать
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <OrderFormModal
        open={modalOpen}
        onOpenChange={setModalOpen}
        preselectedService={selectedService}
      />
    </>
  );
}
