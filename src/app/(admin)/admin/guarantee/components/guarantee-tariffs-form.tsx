"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { createGuaranteeTariff, updateGuaranteeTariff, deleteGuaranteeTariff } from "@/actions/inserts";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

// Определяем максимальный размер файла и допустимые типы изображений
const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().min(1, "Описание обязательно"),
  price: z.string().min(1, "Цена обязательна"),
  imageBase64: z.string().optional(),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type GuaranteeTariff = {
  id: number;
  title: string;
  description: string;
  price: string;
  imageBase64: string;
  order: number;
  createdAt: Date | null;
  updatedAt: Date | null;
};

export default function GuaranteeTariffsForm({ tariffs }: { tariffs: GuaranteeTariff[] }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingTariffId, setEditingTariffId] = useState<number | undefined>();
  const [preview, setPreview] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      price: "",
      imageBase64: "",
      order: 0,
    },
  });

  // Функция для обработки выбора файла и преобразования в base64
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: "Пожалуйста, загрузите изображение в формате JPG, PNG или WebP",
        });
        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: "Размер файла не должен превышать 5MB",
        });
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;

        // Проверяем формат base64 строки
        if (!base64String.startsWith('data:image/')) {
          toast({
            variant: "destructive",
            title: "Ошибка",
            description: "Некорректный формат изображения"
          });
          return;
        }

        setPreview(base64String);
        form.setValue('imageBase64', base64String, {
          shouldValidate: true,
          shouldDirty: true
        });
      };
      reader.onerror = () => {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: "Ошибка при чтении файла"
        });
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = editingTariffId
        ? await updateGuaranteeTariff(editingTariffId, data)
        : await createGuaranteeTariff(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: editingTariffId ? "Тариф обновлен" : "Тариф создан",
      });

      resetForm();
    } catch (error) {
      console.error("Ошибка при сохранении тарифа:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось сохранить тариф",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function resetForm() {
    form.reset({
      title: "",
      description: "",
      price: "",
      imageBase64: "",
      order: 0,
    });
    setEditingTariffId(undefined);
    setShowForm(false);
    setPreview(null);
  }

  function editTariff(tariff: GuaranteeTariff) {
    setEditingTariffId(tariff.id);
    form.reset({
      title: tariff.title,
      description: tariff.description,
      price: tariff.price,
      imageBase64: tariff.imageBase64,
      order: tariff.order,
    });
    setPreview(tariff.imageBase64);
    setShowForm(true);
  }

  async function removeTariff(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteGuaranteeTariff(id);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: "Тариф удален",
      });
    } catch (error) {
      console.error("Ошибка при удалении тарифа:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось удалить тариф",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Тарифы гарантийного обслуживания</h2>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? "Отменить" : "Добавить тариф"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 bg-gray-50 p-4 rounded-md">
          <div>
            <Label htmlFor="title">Название тарифа</Label>
            <Input
              id="title"
              {...form.register("title")}
              placeholder="Название тарифа"
              disabled={isLoading}
            />
            {form.formState.errors.title && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              {...form.register("description")}
              placeholder="Описание тарифа"
              disabled={isLoading}
            />
            {form.formState.errors.description && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="price">Цена</Label>
            <Input
              id="price"
              {...form.register("price")}
              placeholder="Цена тарифа"
              disabled={isLoading}
            />
            {form.formState.errors.price && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.price.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="order">Порядок отображения</Label>
            <Input
              id="order"
              type="number"
              {...form.register("order", { valueAsNumber: true })}
              placeholder="Порядок"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label htmlFor="image">Изображение</Label>
            <Input
              id="image"
              type="file"
              accept={ACCEPTED_IMAGE_TYPES.join(',')}
              onChange={handleImageChange}
              disabled={isLoading}
            />
            {preview && (
              <div className="mt-4">
                <Image
                  src={preview}
                  alt="Preview"
                  width={200}
                  height={100}
                  className="rounded-md object-cover"
                />
              </div>
            )}
          </div>

          <div className="flex space-x-2">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Сохранение..." : editingTariffId ? "Обновить тариф" : "Добавить тариф"}
            </Button>
            <Button type="button" variant="outline" onClick={resetForm} disabled={isLoading}>
              Отменить
            </Button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tariffs.map((tariff) => (
          <Card key={tariff.id} className="overflow-hidden">
            {tariff.imageBase64 && (
              <div className="h-40 relative overflow-hidden">
                <Image
                  src={tariff.imageBase64}
                  alt={tariff.title}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle>{tariff.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-2">{tariff.description}</p>
              <p className="text-lg font-bold">{tariff.price}</p>
            </CardContent>
            <CardFooter className="flex justify-between">
              <Button
                variant="outline"
                size="sm"
                onClick={() => editTariff(tariff)}
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeTariff(tariff.id)}
                disabled={isLoading}
              >
                Удалить
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
