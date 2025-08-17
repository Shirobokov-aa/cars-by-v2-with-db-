"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { updateCarsBuySection, createCarsBuySection, createCarsBuyItem, deleteCarsBuyItem } from "@/actions/inserts";

const sectionFormSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
});

const itemFormSchema = z.object({
  title: z.string().min(1, "Название обязательно"),
  slug: z.string().min(1, "URL-адрес обязателен")
    .regex(/^[a-z0-9-]+$/, "URL может содержать только строчные буквы, цифры и дефисы")
});

type CarsBuyFormProps = {
  initialData?: {
    section: {
      id: number;
      title: string;
      createdAt: Date | null;
      updatedAt: Date | null;
    } | null;
    items: {
      id: number;
      title: string;
      slug: string;
      createdAt: Date | null;
      updatedAt: Date | null;
    }[];
  };
};

export function CarsBuyForm({ initialData }: CarsBuyFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showItemForm, setShowItemForm] = useState(false);

  const sectionForm = useForm({
    resolver: zodResolver(sectionFormSchema),
    defaultValues: {
      title: initialData?.section?.title || "",
    },
  });

  const itemForm = useForm({
    resolver: zodResolver(itemFormSchema),
    defaultValues: {
      title: "",
      slug: ""
    },
  });

  async function onSectionSubmit(data: z.infer<typeof sectionFormSchema>) {
    try {
      setIsLoading(true);
      let result;

      if (initialData?.section?.id) {
        result = await updateCarsBuySection(initialData.section.id, data);
      } else {
        result = await createCarsBuySection(data);
      }

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error,
        });
        return;
      }

      toast({
        title: "Успешно",
        description: "Секция обновлена",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function onItemSubmit(data: z.infer<typeof itemFormSchema>) {
    try {
      setIsLoading(true);
      const result = await createCarsBuyItem({
        title: data.title,
        slug: data.slug // Передаем slug
      });

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error,
        });
        return;
      }

      toast({
        title: "Успешно",
        description: "Элемент добавлен",
      });
      itemForm.reset();
      setShowItemForm(false);
    } catch {
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteItem(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteCarsBuyItem(id);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error,
        });
        return;
      }

      toast({
        title: "Успешно",
        description: "Элемент удален",
      });
    } catch {
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={sectionForm.handleSubmit(onSectionSubmit)}>
        <div className="space-y-4">
          <div>
            <Label htmlFor="title">Заголовок секции</Label>
            <Input id="title" {...sectionForm.register("title")} placeholder="Введите заголовок" disabled={isLoading} />
            {sectionForm.formState.errors.title && (
              <p className="text-red-500 text-sm mt-1">{sectionForm.formState.errors.title.message}</p>
            )}
          </div>
        </div>

        <Button type="submit" disabled={isLoading} className="mt-4">
          {isLoading ? "Сохранение..." : "Сохранить заголовок"}
        </Button>
      </form>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium">Элементы секции</h3>
          <Button onClick={() => setShowItemForm(!showItemForm)} variant="outline">
            {showItemForm ? "Отменить" : "Добавить элемент"}
          </Button>
        </div>

        {showItemForm && (
          <form onSubmit={itemForm.handleSubmit(onItemSubmit)} className="space-y-4">
            <div>
              <Label htmlFor="itemTitle">Название</Label>
              <Input
                id="itemTitle"
                {...itemForm.register("title")}
                placeholder="Введите название"
                disabled={isLoading}
              />
              {itemForm.formState.errors.title && (
                <p className="text-red-500 text-sm mt-1">{itemForm.formState.errors.title.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="itemSlug">URL-адрес</Label>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">/cars-buy/</span>
                <Input
                  id="itemSlug"
                  {...itemForm.register("slug")}
                  placeholder="url-adres"
                  disabled={isLoading}
                />
              </div>
              {itemForm.formState.errors.slug && (
                <p className="text-red-500 text-sm mt-1">{itemForm.formState.errors.slug.message}</p>
              )}
            </div>

            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Добавление..." : "Добавить"}
            </Button>
          </form>
        )}

        <div className="space-y-2">
          {initialData?.items.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div className="space-y-1">
                <span className="font-medium">{item.title}</span>
                <p className="text-sm text-muted-foreground">/cars-buy/{item.slug}</p>
              </div>
              <Button onClick={() => handleDeleteItem(item.id)} variant="destructive" size="sm" disabled={isLoading}>
                Удалить
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
