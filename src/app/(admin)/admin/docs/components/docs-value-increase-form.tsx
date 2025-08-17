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
import { createDocsValueIncreaseItem, updateDocsValueIncreaseItem, deleteDocsValueIncreaseItem } from "@/actions/inserts";

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().optional(),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type DocsValueIncreaseFormProps = {
  content: {
    id: number;
    title: string;
    description: string | null;
    order: number;
  }[];
};

export default function DocsValueIncreaseForm({ content }: DocsValueIncreaseFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingContent, setEditingContent] = useState<number | undefined>();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      order: 0,
    }
  });

  function resetForm() {
    form.reset();
    setEditingContent(undefined);
    setShowForm(false);
  }

  function handleEditContent(content: DocsValueIncreaseFormProps['content'][0]) {
    setEditingContent(content.id);
    form.reset({
      title: content.title,
      description: content.description || "",
      order: content.order,
    });
    setShowForm(true);
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = editingContent
        ? await updateDocsValueIncreaseItem(editingContent, data)
        : await createDocsValueIncreaseItem(data);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error
        });
        return;
      }

      toast({
        title: "Успешно",
        description: editingContent ? "Пункт обновлен" : "Пункт создан"
      });
      resetForm();
    } catch (error) {
      console.error('Failed to save content:', error);
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так"
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDeleteContent(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteDocsValueIncreaseItem(id);

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error
        });
        return;
      }

      toast({
        title: "Успешно",
        description: "Пункт удален"
      });
    } catch (error) {
      console.error('Failed to delete content:', error);
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так"
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Что повышает стоимость</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? 'Отменить' : 'Добавить пункт'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Заголовок</Label>
            <Input
              {...form.register("title")}
              placeholder="Введите заголовок"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label>Описание (необязательно)</Label>
            <Textarea
              {...form.register("description")}
              placeholder="Введите описание"
              disabled={isLoading}
            />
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
            {isLoading ? 'Сохранение...' : (editingContent ? 'Сохранить изменения' : 'Создать')}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {content.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <div className="font-medium">{item.title}</div>
              {item.description && (
                <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => handleEditContent(item)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => handleDeleteContent(item.id)}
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
