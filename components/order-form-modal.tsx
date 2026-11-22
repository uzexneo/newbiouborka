"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { z } from "zod";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import { useLanguage } from "@/lib/i18n/language-provider";
import { useSiteContent } from "@/lib/site-content-provider";
import { captureLeadAttribution, trackGenerateLead } from "@/lib/analytics";
import { buildOrderFormSchema } from "@/lib/validation/order-form";

type OrderFormData = z.infer<ReturnType<typeof buildOrderFormSchema>>;

interface OrderFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedService?: string;
}

export function OrderFormModal(props: OrderFormModalProps) {
  return (
    <OrderFormContent key={props.preselectedService ?? "default"} {...props} />
  );
}

function OrderFormContent({
  open,
  onOpenChange,
  preselectedService,
}: OrderFormModalProps) {
  const { t } = useLanguage();
  const { services } = useSiteContent();
  const allServices = services.flatMap((category) => category.services);
  const [formData, setFormData] = useState<OrderFormData>({
    name: "",
    phone: "",
    service: preselectedService ?? "",
    date: "",
    time: "",
    address: "",
    comment: "",
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof OrderFormData, string>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [website, setWebsite] = useState("");
  const formStartedAt = useRef(Date.now());

  useEffect(() => {
    if (open) {
      formStartedAt.current = Date.now();
      setWebsite("");
    }
  }, [open]);

  const handleChange = useCallback(
    (field: keyof OrderFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);

    const schema = buildOrderFormSchema({
      name: t("validate.name"),
      phone: t("validate.phone"),
      service: t("order.validate.service"),
      date: t("order.validate.date"),
      time: t("order.validate.time"),
      address: t("order.validate.address"),
    });

    const result = schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof OrderFormData, string>> = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0] as keyof OrderFormData;
        if (!fieldErrors[path]) {
          fieldErrors[path] = issue.message;
        }
      }
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          website,
          formStartedAt: formStartedAt.current,
          attribution: captureLeadAttribution(),
          service:
            allServices.find((service) => service.id === result.data.service)
              ?.name ?? result.data.service,
        }),
        signal: AbortSignal.timeout(45_000),
      });

      const confirmation = await response.json().catch(() => null);
      if (!response.ok || confirmation?.saved !== true) {
        throw new Error("save failed");
      }

      if (confirmation?.ignored !== true) {
        trackGenerateLead({ formName: "order", service: result.data.service });
      }

      setFormData({
        name: "",
        phone: "",
        service: preselectedService ?? "",
        date: "",
        time: "",
        address: "",
        comment: "",
      });
      setErrors({});
      onOpenChange(false);
      toast.success(t("order.success"));
    } catch {
      toast.error(t("order.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{t("order.title")}</DialogTitle>
          <DialogDescription>{t("order.description")}</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="order-website">Website</label>
              <input
                id="order-website"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(event) => setWebsite(event.target.value)}
              />
            </div>
            <Field>
              <FieldLabel htmlFor="order-name">{t("field.name")}</FieldLabel>
              <Input
                id="order-name"
                autoComplete="name"
                placeholder={t("field.namePlaceholder")}
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                aria-invalid={!!errors.name}
              />
              {errors.name && <FieldError>{errors.name}</FieldError>}
            </Field>

            <Field>
              <FieldLabel htmlFor="order-phone">{t("field.phone")}</FieldLabel>
              <Input
                id="order-phone"
                type="tel"
                autoComplete="tel"
                placeholder={t("field.phonePlaceholder")}
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && <FieldError>{errors.phone}</FieldError>}
            </Field>

            <Field>
              <FieldLabel htmlFor="order-service">
                {t("order.fieldService")}
              </FieldLabel>
              <Select
                value={formData.service}
                onValueChange={(value) => handleChange("service", value ?? "")}
                items={allServices.map((service) => ({
                  value: service.id,
                  label: service.name,
                }))}
              >
                <SelectTrigger id="order-service" className="w-full">
                  <SelectValue
                    placeholder={t("order.fieldServicePlaceholder")}
                  />
                </SelectTrigger>
                <SelectContent>
                  {allServices.map((service) => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && <FieldError>{errors.service}</FieldError>}
            </Field>

            <details className="rounded-lg border p-3">
              <summary className="cursor-pointer text-sm font-medium">
                {t("order.optionalDetails")}
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {t("order.optionalDetailsHint")}
              </p>
              <div className="mt-4 space-y-4">
                <div className="flex gap-3">
                  <Field className="flex-1">
                    <FieldLabel htmlFor="order-date">
                      {t("order.fieldDate")}
                    </FieldLabel>
                    <Input
                      id="order-date"
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleChange("date", e.target.value)}
                      aria-invalid={!!errors.date}
                    />
                    {errors.date && <FieldError>{errors.date}</FieldError>}
                  </Field>

                  <Field className="flex-1">
                    <FieldLabel htmlFor="order-time">
                      {t("order.fieldTime")}
                    </FieldLabel>
                    <Input
                      id="order-time"
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleChange("time", e.target.value)}
                      aria-invalid={!!errors.time}
                    />
                    {errors.time && <FieldError>{errors.time}</FieldError>}
                  </Field>
                </div>

                <Field>
                  <FieldLabel htmlFor="order-address">
                    {t("order.fieldAddress")}
                  </FieldLabel>
                  <Input
                    id="order-address"
                    autoComplete="street-address"
                    placeholder={t("order.fieldAddressPlaceholder")}
                    value={formData.address}
                    onChange={(e) => handleChange("address", e.target.value)}
                    aria-invalid={!!errors.address}
                  />
                  {errors.address && <FieldError>{errors.address}</FieldError>}
                </Field>

                <Field>
                  <FieldLabel htmlFor="order-comment">
                    {t("order.fieldComment")}
                  </FieldLabel>
                  <Textarea
                    id="order-comment"
                    placeholder={t("order.fieldCommentPlaceholder")}
                    value={formData.comment}
                    onChange={(e) => handleChange("comment", e.target.value)}
                  />
                </Field>
              </div>
            </details>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? t("order.submitting") : t("order.submit")}
            </Button>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
