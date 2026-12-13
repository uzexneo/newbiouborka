import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Phone, Mail, ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button-variants";
import { buildSocialMetadata, siteUrl } from "@/lib/i18n/seo";

export const metadata: Metadata = {
  title: { absolute: "Политика конфиденциальности | BIOUBORKA.UZ" },
  description:
    "Политика конфиденциальности BIOUBORKA.UZ: какие персональные данные мы собираем из форм заявки и обратной связи, для чего используем, как храним и какие у вас есть права. Телефон +998 93 375 27 02.",
  alternates: {
    canonical: `${siteUrl}/privacy`,
  },
  ...buildSocialMetadata(
    "Политика конфиденциальности | BIOUBORKA.UZ",
    "Какие персональные данные собирает BIOUBORKA.UZ, для чего они используются, как хранятся и как связаться с нами по вопросам обработки данных.",
    `${siteUrl}/privacy`,
    "ru"
  ),
};

const phone = "+998 93 375 27 02";
const telHref = "tel:+998933752702";
const email = "info@biouborka.uz";

export default function PrivacyPage() {
  return (
    <section className="container mx-auto px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          На главную
        </Link>

        <div className="mb-8 flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
            <ShieldCheck className="size-6 text-primary" aria-hidden />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Политика конфиденциальности
            </h1>
            <p className="text-sm text-muted-foreground">
              Сайт BIOUBORKA.UZ — сервис профессиональной биоуборки в Ташкенте.
            </p>
          </div>
        </div>

        <div className="space-y-8 leading-relaxed text-foreground/90">
          <p>
            Мы уважаем вашу конфиденциальность и бережно относимся к
            персональным данным, которые вы оставляете на нашем сайте. В этой
            политике простым языком описано, какие данные мы собираем, зачем они
            нам нужны, как мы их храним и какие права есть у вас.
          </p>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              1. Какие данные мы собираем
            </h2>
            <p>
              Мы собираем только те данные, которые вы добровольно указываете
              при заполнении форм на сайте:
            </p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>имя;</li>
              <li>номер телефона;</li>
              <li>адрес, по которому нужна услуга;</li>
              <li>комментарий и пожелания к заказу.</li>
            </ul>
            <p>
              Эти данные поступают из формы заказа услуги (обычной и быстрой) и
              формы обратной связи. Мы не собираем данные, которые вы не указали
              сами.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              2. Для чего мы используем данные
            </h2>
            <p>Ваши данные используются только для следующих целей:</p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>обработка вашей заявки и оформление заказа;</li>
              <li>
                связь с вами для уточнения деталей, согласования даты, времени и
                стоимости услуги;
              </li>
              <li>выполнение самой услуги по указанному адресу.</li>
            </ul>
            <p>
              Мы не используем ваши данные для рассылок, о которых вы не
              просили, и не передаём их для рекламы.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              3. Как хранятся данные
            </h2>
            <p>
              Данные из форм сохраняются в защищённой базе данных нашего
              сервиса. Доступ к ним есть только у сотрудников, которым он
              необходим для обработки заявки и оказания услуги. Мы принимаем
              разумные организационные и технические меры, чтобы защитить ваши
              данные от постороннего доступа.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              4. Передача данных третьим лицам
            </h2>
            <p>
              Мы не продаём и не передаём ваши персональные данные третьим
              лицам. Исключение — случаи, когда это необходимо для оказания
              услуги (например, передача адреса и телефона исполнителю, который
              выезжает на заказ), либо когда этого требует закон.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              5. Ваши права
            </h2>
            <p>Вы вправе в любой момент:</p>
            <ul className="list-disc space-y-1.5 pl-6">
              <li>узнать, какие ваши данные мы храним;</li>
              <li>исправить неточные данные;</li>
              <li>отозвать согласие и попросить удалить ваши данные.</li>
            </ul>
            <p>
              Для этого достаточно связаться с нами по контактам, указанным
              ниже.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-semibold tracking-tight">
              6. Контакты для вопросов
            </h2>
            <p>
              Если у вас есть вопросы о том, как мы обрабатываем и храним
              персональные данные, свяжитесь с нами:
            </p>
            <div className="not-prose mt-4 grid gap-3 sm:grid-cols-2">
              <a
                href={telHref}
                className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40"
              >
                <Phone className="h-5 w-5 text-primary" aria-hidden />
                <span className="text-sm font-medium">{phone}</span>
              </a>
              <a
                href={`mailto:${email}`}
                className="flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40"
              >
                <Mail className="h-5 w-5 text-primary" aria-hidden />
                <span className="text-sm font-medium">{email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t pt-6">
          <Link href="/" className={buttonVariants({ variant: "outline" })}>
            <ArrowLeft className="h-4 w-4" aria-hidden />
            Вернуться на главную
          </Link>
        </div>
      </div>
    </section>
  );
}
