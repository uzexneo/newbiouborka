"use client";

import { useId, useState } from "react";
import { Calculator, MessageCircle, Phone } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLanguage } from "@/lib/i18n/language-provider";
import { trackPhoneClick, trackTelegramClick } from "@/lib/analytics";
import {
  estimateCleaningPrice,
  parseCleaningArea,
  parseCleaningAreaRate,
} from "@/lib/cleaning-price";
import type { SiteService } from "@/lib/site-content";

const copyByLocale = {
  ru: {
    title: "Рассчитайте предварительную стоимость",
    area: "Площадь, м²",
    hint: "Введите площадь квартиры или дома.",
    invalidArea: "Укажите площадь больше нуля, например 60 или 60,5.",
    estimate: "Предварительная стоимость",
    startingEstimate: "Предварительная стоимость от",
    conditions:
      "Это расчёт по тарифу за м² без скрытого минимального заказа. Окончательную стоимость и состав работ согласуем до начала уборки.",
    telegram: "Написать в Telegram",
    call: "Позвонить",
    unavailable:
      "Стоимость уточним по площади и объёму работ. Напишите нам или позвоните.",
    currency: "сум",
  },
  uzLatin: {
    title: "Dastlabki narxni hisoblang",
    area: "Maydon, m²",
    hint: "Kvartira yoki uy maydonini kiriting.",
    invalidArea: "Noldan katta maydonni kiriting, masalan 60 yoki 60,5.",
    estimate: "Dastlabki narx",
    startingEstimate: "Dastlabki narx — dan",
    conditions:
      "Bu m² bo‘yicha, yashirin minimal buyurtmasiz hisob. Yakuniy narx va ishlar ro‘yxatini tozalash boshlanishidan oldin kelishamiz.",
    telegram: "Telegram’da yozish",
    call: "Qo‘ng‘iroq qilish",
    unavailable:
      "Narxni maydon va ish hajmiga qarab aniqlaymiz. Bizga yozing yoki qo‘ng‘iroq qiling.",
    currency: "so‘m",
  },
  uzKrill: {
    title: "Дастлабки нархни ҳисобланг",
    area: "Майдон, м²",
    hint: "Квартира ёки уй майдонини киритинг.",
    invalidArea: "Нолдан катта майдонни киритинг, масалан 60 ёки 60,5.",
    estimate: "Дастлабки нарх",
    startingEstimate: "Дастлабки нарх — дан",
    conditions:
      "Бу м² бўйича, яширин минимал буюртмасиз ҳисоб. Якуний нарх ва ишлар рўйхатини тозалаш бошланишидан олдин келишамиз.",
    telegram: "Telegram’да ёзиш",
    call: "Қўнғироқ қилиш",
    unavailable:
      "Нархни майдон ва иш ҳажмига қараб аниқлаймиз. Бизга ёзинг ёки қўнғироқ қилинг.",
    currency: "сўм",
  },
} as const;

interface CleaningPriceCalculatorProps {
  service?: SiteService;
  phone: string;
  telegram: string;
  onQuickOrder: () => void;
}

export function CleaningPriceCalculator({
  service,
  phone,
  telegram,
  onQuickOrder,
}: CleaningPriceCalculatorProps) {
  const { locale, t } = useLanguage();
  const copy = copyByLocale[locale];
  const id = useId();
  const [areaText, setAreaText] = useState("");
  const rate = service ? parseCleaningAreaRate(service.price) : null;
  const area = parseCleaningArea(areaText);
  const estimate =
    area !== null && rate !== null
      ? estimateCleaningPrice(area, rate.amount)
      : null;
  const invalidArea = areaText.trim() !== "" && area === null;
  const phoneDigits = phone.replace(/[^\d]/g, "");
  const formattedEstimate =
    estimate === null
      ? ""
      : new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "uz-UZ").format(
          estimate
        );

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="rounded-2xl border border-primary/20 bg-primary/[0.04] p-5 sm:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-[1.1fr_0.9fr] sm:items-end">
        <div className="space-y-3">
          <h2
            id={`${id}-title`}
            className="flex items-center gap-2 text-xl font-semibold"
          >
            <Calculator className="h-5 w-5 text-primary" aria-hidden="true" />
            {copy.title}
          </h2>
          {service ? (
            <p className="text-sm font-medium">
              {service.name}:{" "}
              <span className="text-primary">{service.price}</span>
            </p>
          ) : null}
          {rate ? (
            <>
              <label
                htmlFor={`${id}-area`}
                className="block text-sm font-medium"
              >
                {copy.area}
              </label>
              <Input
                id={`${id}-area`}
                inputMode="decimal"
                value={areaText}
                onChange={(event) => setAreaText(event.target.value)}
                placeholder="60"
                maxLength={8}
                aria-invalid={invalidArea}
                aria-describedby={`${id}-result`}
                className="max-w-xs bg-background"
              />
              <div id={`${id}-result`} aria-live="polite" className="min-h-14">
                {invalidArea ? (
                  <p className="text-sm text-destructive">{copy.invalidArea}</p>
                ) : estimate === null ? (
                  <p className="text-sm text-muted-foreground">{copy.hint}</p>
                ) : (
                  <>
                    <p className="text-sm text-muted-foreground">
                      {rate.isStartingPrice
                        ? copy.startingEstimate
                        : copy.estimate}
                    </p>
                    <output className="block text-2xl font-bold text-primary">
                      {formattedEstimate} {copy.currency}
                    </output>
                  </>
                )}
              </div>
            </>
          ) : (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {copy.unavailable}
            </p>
          )}
          <p className="text-sm leading-relaxed text-muted-foreground">
            {copy.conditions}
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Button type="button" size="lg" onClick={onQuickOrder}>
            {t("quick.title")}
          </Button>
          {telegram ? (
            <a
              href={telegram}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackTelegramClick({
                  location: "cleaning_calculator",
                  service: service?.categoryId,
                })
              }
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "gap-2",
              })}
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {copy.telegram}
            </a>
          ) : null}
          {phoneDigits ? (
            <a
              href={`tel:+${phoneDigits}`}
              onClick={() =>
                trackPhoneClick({
                  location: "service_category",
                  service: service?.categoryId,
                })
              }
              className={buttonVariants({
                variant: "outline",
                size: "lg",
                className: "gap-2",
              })}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {copy.call}: {phone}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
