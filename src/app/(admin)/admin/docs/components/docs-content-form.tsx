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
import { createDocsRequiredItem, updateDocsRequiredItem, deleteDocsRequiredItem } from "@/actions/inserts";
import { Checkbox } from "@/components/ui/checkbox";

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().optional(),
  highlight: z.boolean().default(false),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type DocsContentFormProps = {
  content: {
    id: number;
    title: string;
    description: string | null;
    highlight: boolean;
    order: number;
  }[];
};

export default function DocsContentForm({ content }: DocsContentFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingContent, setEditingContent] = useState<number | undefined>();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      highlight: false,
      order: 0,
    }
  });

  function resetForm() {
    form.reset();
    setEditingContent(undefined);
    setShowForm(false);
  }

  function handleEditContent(content: DocsContentFormProps['content'][0]) {
    setEditingContent(content.id);
    form.reset({
      title: content.title,
      description: content.description || "",
      highlight: content.highlight,
      order: content.order,
    });
    setShowForm(true);
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = editingContent
        ? await updateDocsRequiredItem(editingContent, data)
        : await createDocsRequiredItem(data);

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
        description: editingContent ? "Документ обновлен" : "Документ создан"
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
      const result = await deleteDocsRequiredItem(id);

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
        description: "Документ удален"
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
        <h3 className="text-lg font-medium">Необходимые документы</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? 'Отменить' : 'Добавить документ'}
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

          <div className="flex items-center space-x-2">
            <Checkbox
              id="highlight"
              checked={form.watch("highlight")}
              onCheckedChange={(checked: boolean) => form.setValue("highlight", checked)}
            />
            <Label htmlFor="highlight">Выделить документ</Label>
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
              {item.highlight && (
                <div className="mt-1">
                  <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    Выделенный
                  </span>
                </div>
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
