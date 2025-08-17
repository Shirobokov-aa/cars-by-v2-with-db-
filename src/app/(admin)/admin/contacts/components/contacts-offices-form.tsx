"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { createContactsOffice, updateContactsOffice, deleteContactsOffice } from "@/actions/inserts";

const formSchema = z.object({
  address: z.string().min(1, "Адрес обязателен"),
  coordinates: z.string().min(1, "Координаты обязательны"),
  order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type ContactsOffice = {
  id: number;
  address: string;
  coordinates: string;
  order: number;
};

export default function ContactsOfficesForm({ offices }: { offices: ContactsOffice[] }) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingOffice, setEditingOffice] = useState<number | undefined>();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      address: "",
      coordinates: "",
      order: 0,
    }
  });

  function resetForm() {
    form.reset();
    setEditingOffice(undefined);
    setShowForm(false);
  }

  function handleEdit(office: ContactsOffice) {
    setEditingOffice(office.id);
    form.reset({
      address: office.address,
      coordinates: office.coordinates,
      order: office.order,
    });
    setShowForm(true);
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);
      const result = editingOffice
        ? await updateContactsOffice(editingOffice, data)
        : await createContactsOffice(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: editingOffice ? "Офис обновлен" : "Офис создан",
      });
      resetForm();
    } catch (error) {
      console.error("Failed to save office:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось сохранить офис",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteContactsOffice(id);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: "Офис удален",
      });
    } catch (error) {
      console.error("Failed to delete office:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось удалить офис",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Офисы компании</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? 'Отменить' : 'Добавить офис'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Адрес</Label>
            <Input
              {...form.register("address")}
              placeholder="Введите адрес офиса"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label>Координаты</Label>
            <Input
              {...form.register("coordinates")}
              placeholder="Введите координаты (например: 55.751244, 37.618423)"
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
            {isLoading ? "Сохранение..." : (editingOffice ? "Сохранить изменения" : "Создать")}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {offices.map((office) => (
          <div key={office.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <p className="font-medium">{office.address}</p>
              <p className="text-sm text-gray-500">{office.coordinates}</p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => handleEdit(office)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => handleDelete(office.id)}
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
