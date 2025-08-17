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
import { createDocsDownloadableItem, updateDocsDownloadableItem, deleteDocsDownloadableItem } from "@/actions/inserts";
import { Download } from "lucide-react";

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().min(1, "Описание обязательно"),
  file: z.instanceof(File).optional(),
  fileUrl: z.string().optional(),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type DocsDownloadableFormProps = {
  content: {
    id: number;
    title: string;
    description: string;
    fileUrl: string;
    order: number;
  }[];
};

export default function DocsDownloadableForm({ content }: DocsDownloadableFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingContent, setEditingContent] = useState<number | undefined>();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      fileUrl: "",
      order: 0,
    }
  });

  function resetForm() {
    form.reset();
    setEditingContent(undefined);
    setShowForm(false);
  }

  function handleEditContent(content: DocsDownloadableFormProps['content'][0]) {
    setEditingContent(content.id);
    form.reset({
      title: content.title,
      description: content.description,
      fileUrl: content.fileUrl,
      order: content.order,
    });
    setShowForm(true);
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = editingContent
        ? await updateDocsDownloadableItem(editingContent, data)
        : await createDocsDownloadableItem(data);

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
      const result = await deleteDocsDownloadableItem(id);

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
        <h3 className="text-lg font-medium">Скачиваемые документы</h3>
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
            <Label>Описание</Label>
            <Textarea
              {...form.register("description")}
              placeholder="Введите описание"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label>Файл</Label>
            <Input
              type="file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  form.setValue("file", file);
                }
              }}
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
              <p className="text-sm text-gray-500 line-clamp-1">{item.description}</p>
            </div>
            <div className="flex gap-2">
              {item.fileUrl && (
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                >
                  <a href={item.fileUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4 mr-2" />
                    Скачать
                  </a>
                </Button>
              )}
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
