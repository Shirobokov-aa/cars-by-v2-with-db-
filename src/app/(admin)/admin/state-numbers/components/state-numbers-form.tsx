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
import { createStateNumbersSection, updateStateNumbersSection } from "@/actions/inserts";
import Image from "next/image";

const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().min(1, "Описание обязательно"),
  imageBase64: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type StateNumbersFormProps = {
  section: {
    id: number;
    title: string;
    description: string;
    imageBase64: string;
    createdAt: Date | null;
    updatedAt: Date | null;
  } | null;
};

export default function StateNumbersForm({ section }: StateNumbersFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [preview, setPreview] = useState<string>(section?.imageBase64 || '');

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: section?.title || "",
      description: section?.description || "",
      imageBase64: section?.imageBase64 || "",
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
      const result = section
        ? await updateStateNumbersSection(section.id, data)
        : await createStateNumbersSection(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: section ? "Данные обновлены" : "Данные сохранены",
      });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось сохранить данные",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Основная информация</h2>
        <p className="text-muted-foreground">Управление основным содержимым страницы</p>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="title">Заголовок</Label>
          <Input
            id="title"
            {...form.register('title')}
            placeholder="Заголовок"
            disabled={isLoading}
          />
          {form.formState.errors.title && (
            <p className="text-red-500 text-sm mt-1">
              {form.formState.errors.title.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="description">Описание</Label>
          <Textarea
            id="description"
            {...form.register('description')}
            placeholder="Описание"
            disabled={isLoading}
          />
          {form.formState.errors.description && (
            <p className="text-red-500 text-sm mt-1">
              {form.formState.errors.description.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="image">Изображение</Label>
          <Input
            id="image"
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(',')}
            disabled={isLoading}
            onChange={handleImageChange}
          />
          {form.formState.errors.imageBase64 && (
            <p className="text-red-500 text-sm mt-1">
              {form.formState.errors.imageBase64.message}
            </p>
          )}
          {preview && (
            <div className="mt-4">
              <Image
                width={200}
                height={200}
                src={preview}
                alt="Preview"
                className="max-w-[200px] h-auto rounded-md"
              />
            </div>
          )}
        </div>

        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Сохранение...' : (section ? 'Сохранить изменения' : 'Создать')}
        </Button>
      </form>
    </div>
  );
}
