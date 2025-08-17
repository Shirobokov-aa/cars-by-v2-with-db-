"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { createInsurancePartner, updateInsurancePartner, deleteInsurancePartner } from "@/actions/inserts";
import Image from "next/image";

const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formSchema = z.object({
  name: z.string().min(1, "Название обязательно"),
  imageBase64: z.string().optional(),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type InsurancePartner = {
  id: number;
  name: string;
  imageBase64: string;
  order: number;
};

export default function InsurancePartnersForm({ partners }: { partners: InsurancePartner[] }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingPartner, setEditingPartner] = useState<number | undefined>();
  const [preview, setPreview] = useState<string>('');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      imageBase64: "",
      order: 0,
    }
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
      const result = editingPartner
        ? await updateInsurancePartner(editingPartner, data)
        : await createInsurancePartner(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: editingPartner ? "Партнер обновлен" : "Партнер добавлен",
      });
      resetForm();
    } catch (error) {
      console.error("Failed to save partner:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось сохранить партнера",
      });
    } finally {
      setIsLoading(false);
    }
  }

  function resetForm() {
    form.reset();
    setEditingPartner(undefined);
    setShowForm(false);
    setPreview('');
  }

  function handleEdit(partner: InsurancePartner) {
    setEditingPartner(partner.id);
    form.reset({
      name: partner.name,
      imageBase64: partner.imageBase64,
      order: partner.order,
    });
    setPreview(partner.imageBase64);
    setShowForm(true);
  }

  async function handleDelete(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteInsurancePartner(id);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: "Партнер удален",
      });
    } catch (error) {
      console.error("Failed to delete partner:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось удалить партнера",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Партнеры по страхованию</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? 'Отменить' : 'Добавить партнера'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Название партнера</Label>
            <Input
              id="name"
              {...form.register("name")}
              placeholder="Введите название"
              disabled={isLoading}
            />
            {form.formState.errors.name && (
              <p className="text-red-500 text-sm mt-1">
                {form.formState.errors.name.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="image">Логотип</Label>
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
                  width={200}
                  height={100}
                  src={preview}
                  alt="Preview"
                  className="object-contain max-w-[200px] h-auto rounded-md"
                />
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="order">Порядок</Label>
            <Input
              id="order"
              type="number"
              {...form.register("order", { valueAsNumber: true })}
              placeholder="Введите порядковый номер"
              disabled={isLoading}
            />
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Сохранение..." : (editingPartner ? "Сохранить изменения" : "Создать")}
          </Button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {partners.map((partner) => (
          <div key={partner.id} className="p-4 bg-gray-50 rounded">
            <div className="relative w-full h-32 mb-4">
              <Image
                src={partner.imageBase64}
                alt={partner.name}
                fill
                className="object-contain"
              />
            </div>
            <p className="text-center mb-4">{partner.name}</p>
            <div className="flex justify-center gap-2">
              <Button
                onClick={() => handleEdit(partner)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => handleDelete(partner.id)}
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
