"use client";

import { useState, useCallback } from "react";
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

const services = [
  { title: "Уборка квартир" },
  { title: "Химчистка мебели" },
  { title: "Уборка после ремонта" },
  { title: "Поддерживающая уборка" },
];

const orderSchema = z.object({
  name: z.string().min(1, "Введите имя"),
  phone: z.string().min(1, "Введите телефон"),
  service: z.string().min(1, "Выберите услугу"),
  date: z.string().min(1, "Выберите дату"),
  time: z.string().min(1, "Выберите время"),
  address: z.string().min(1, "Введите адрес"),
  comment: z.string().optional(),
});

type OrderFormData = z.infer<typeof orderSchema>;

interface OrderFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  preselectedService?: string;
}

export function OrderFormModal({
  open,
  onOpenChange,
  preselectedService,
}: OrderFormModalProps) {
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

  const handleChange = useCallback(
    (field: keyof OrderFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const result = orderSchema.safeParse(formData);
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

    const orders = JSON.parse(localStorage.getItem("orders") || "[]");
    orders.push({
      ...result.data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    });
    localStorage.setItem("orders", JSON.stringify(orders));

    setIsSubmitting(false);
    setFormData({
      name: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      address: "",
      comment: "",
    });
    setErrors({});
    onOpenChange(false);
    toast.success("Заявка отправлена! Мы свяжемся с вами в ближайшее время.");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Оставить заявку</DialogTitle>
          <DialogDescription>
            Заполните форму, и мы свяжемся с вами для уточнения деталей.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel>Имя</FieldLabel>
              <Input
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                aria-invalid={!!errors.name}
              />
              {errors.name && <FieldError>{errors.name}</FieldError>}
            </Field>

            <Field>
              <FieldLabel>Телефон</FieldLabel>
              <Input
                placeholder="+998 90 123-45-67"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                aria-invalid={!!errors.phone}
              />
              {errors.phone && <FieldError>{errors.phone}</FieldError>}
            </Field>

            <Field>
              <FieldLabel>Услуга</FieldLabel>
              <Select
                value={formData.service}
                onValueChange={(value) => handleChange("service", value ?? "")}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Выберите услугу" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service.title} value={service.title}>
                      {service.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.service && <FieldError>{errors.service}</FieldError>}
            </Field>

            <div className="flex gap-3">
              <Field className="flex-1">
                <FieldLabel>Дата</FieldLabel>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                  aria-invalid={!!errors.date}
                />
                {errors.date && <FieldError>{errors.date}</FieldError>}
              </Field>

              <Field className="flex-1">
                <FieldLabel>Время</FieldLabel>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleChange("time", e.target.value)}
                  aria-invalid={!!errors.time}
                />
                {errors.time && <FieldError>{errors.time}</FieldError>}
              </Field>
            </div>

            <Field>
              <FieldLabel>Адрес</FieldLabel>
              <Input
                placeholder="г. Ташкент, ул. ..."
                value={formData.address}
                onChange={(e) => handleChange("address", e.target.value)}
                aria-invalid={!!errors.address}
              />
              {errors.address && <FieldError>{errors.address}</FieldError>}
            </Field>

            <Field>
              <FieldLabel>Комментарий</FieldLabel>
              <Textarea
                placeholder="Дополнительные пожелания"
                value={formData.comment}
                onChange={(e) => handleChange("comment", e.target.value)}
              />
            </Field>

            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? "Отправка..." : "Отправить заявку"}
            </Button>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  );
}
