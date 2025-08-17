"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";

const iconMap = {
  User: "User",
  Clock: "Clock",
  FileText: "FileText",
  Star: "Star",
  TrendingDown: "TrendingDown",
  CreditCard: "CreditCard",
} as const;

const formSchema = z.object({
  icon: z.enum(["User", "Clock", "FileText", "Star", "TrendingDown", "CreditCard"]),
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().min(1, "Описание обязательно"),
  order: z.number().int().min(0),
});

type FormValues = z.infer<typeof formSchema>;

type Benefit = {
  id: number;
  icon: string;
  title: string;
  description: string;
  order: number;
};

interface CarSellingBenefitsFormProps {
  benefits: Benefit[];
  onCreateBenefit: (data: FormValues) => Promise<void>;
  onUpdateBenefit: (id: number, data: FormValues) => Promise<void>;
  onDeleteBenefit: (id: number) => Promise<void>;
}

export function CarSellingBenefitsForm({
  benefits,
  onCreateBenefit,
  onUpdateBenefit,
  onDeleteBenefit,
}: CarSellingBenefitsFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingBenefit, setEditingBenefit] = useState<Benefit | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      icon: "User",
      title: "",
      description: "",
      order: 0,
    },
  });

  function resetForm() {
    form.reset();
    setEditingBenefit(null);
    setShowForm(false);
  }

  function handleEditBenefit(benefit: Benefit) {
    setEditingBenefit(benefit);
    form.reset({
      icon: benefit.icon as keyof typeof iconMap,
      title: benefit.title,
      description: benefit.description,
      order: benefit.order,
    });
    setShowForm(true);
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      if (editingBenefit) {
        await onUpdateBenefit(editingBenefit.id, data);
      } else {
        await onCreateBenefit(data);
      }
      toast({
        title: "Успешно",
        description: editingBenefit ? "Преимущество обновлено" : "Преимущество создано",
      });
      resetForm();
    } catch (error) {
      console.error('Failed to save benefit:', error);
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Не удалось сохранить преимущество",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Преимущества</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? "Отменить" : "Добавить преимущество"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Иконка</Label>
            <Select
              value={form.watch("icon")}
              onValueChange={(value) => form.setValue("icon", value as keyof typeof iconMap)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Выберите иконку" />
              </SelectTrigger>
              <SelectContent>
                {Object.keys(iconMap).map((icon) => (
                  <SelectItem key={icon} value={icon}>
                    {icon}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label>Заголовок</Label>
            <Input {...form.register("title")} placeholder="Введите заголовок" disabled={isLoading} />
          </div>

          <div>
            <Label>Описание</Label>
            <Textarea {...form.register("description")} placeholder="Введите описание" disabled={isLoading} />
          </div>

          <div>
            <Label>Порядок</Label>
            <Input
              type="number"
              {...form.register("order", { valueAsNumber: true })}
              placeholder="Введите порядковый номер"
              disabled={isLoading}
            />
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Сохранение..." : editingBenefit ? "Сохранить изменения" : "Создать"}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {benefits.map((benefit) => (
          <div key={benefit.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <div className="font-medium">{benefit.title}</div>
              <p className="text-sm text-gray-500">{benefit.description}</p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => handleEditBenefit(benefit)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => onDeleteBenefit(benefit.id)}
                variant="destructive"
                size="sm"
                disabled={isLoading}
              >
                Удалить
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
