"use client";

import type React from "react";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "@/hooks/use-toast";
import { createTeamMember, updateTeamMember, deleteTeamMember } from "@/actions/inserts";
import { Pencil, Trash, Plus } from "lucide-react";
import Image from "next/image";

const formSchema = z.object({
  name: z.string().min(1, "Имя обязательно"),
  position: z.string().min(1, "Должность обязательна"),
  order: z.number().int().min(0),
});

type TeamMember = {
    id: number
    name: string
    position: string
    imageBase64: string
    order: number | null
  }

type TeamMembersFormProps = {
  members?: TeamMember[];
};

export function TeamMembersForm({ members = [] }: TeamMembersFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [preview, setPreview] = useState<string | undefined>(undefined);

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      position: "",
      order: 0,
    },
  });

  function resetForm() {
    form.reset({
      name: "",
      position: "",
      order: members.length,
    });
    setEditingMember(null);
    setPreview(undefined);
    setShowForm(false);
  }

  function handleEdit(member: TeamMember) {
    setEditingMember(member);
    form.reset({
      name: member.name,
      position: member.position,
      order: member.order || 0,
    });
    setPreview(member.imageBase64);
    setShowForm(true);
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    // Проверка типа файла
    if (!["image/jpeg", "image/jpg", "image/png", "image/webp"].includes(file.type)) {
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Пожалуйста, загрузите изображение в формате JPG, PNG или WebP",
      });
      return;
    }

    // Проверка размера файла (5MB)
    if (file.size > 5 * 1024 * 1024) {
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
      setPreview(base64String);
    };
    reader.readAsDataURL(file);
  }

  async function handleDelete(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteTeamMember(id);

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
        description: "Участник команды удален",
      });
    } catch (error) {
      console.error("Failed to delete team member:", error);
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      setIsLoading(true);
      const formData = {
        ...data,
        imageBase64: preview || undefined,
      };

      const result = editingMember
        ? await updateTeamMember(editingMember.id, formData)
        : await createTeamMember(formData);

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
        description: editingMember ? "Участник команды обновлен" : "Участник команды создан",
      });

      resetForm();
    } catch (error) {
      console.error("Failed to save team member:", error);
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
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Участники команды</h3>
        <Button
          onClick={() => {
            form.reset({
              name: "",
              position: "",
              order: members.length,
            });
            setEditingMember(null);
            setPreview(undefined);
            setShowForm(true);
          }}
          type="button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Добавить участника
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="name">Имя</Label>
            <Input id="name" {...form.register("name")} placeholder="Введите имя" disabled={isLoading} />
            {form.formState.errors.name && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="position">Должность</Label>
            <Input id="position" {...form.register("position")} placeholder="Введите должность" disabled={isLoading} />
            {form.formState.errors.position && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.position.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="image">Фото</Label>
            <Input id="image" type="file" accept="image/*" onChange={handleImageChange} disabled={isLoading} />
          </div>

          {preview && (
            <div className="mt-4">
              <Image
                width={100}
                height={100}
                src={preview || "/placeholder.svg"}
                alt="Preview"
                className="w-24 h-24 object-cover rounded-full"
              />
            </div>
          )}

          <div>
            <Label htmlFor="order">Порядок</Label>
            <Input
              id="order"
              type="number"
              {...form.register("order", { valueAsNumber: true })}
              placeholder="Введите порядковый номер"
              disabled={isLoading}
            />
            {form.formState.errors.order && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.order.message}</p>
            )}
          </div>

          <div className="flex gap-2">
            <Button type="submit" disabled={isLoading}>
              {isLoading ? "Сохранение..." : editingMember ? "Сохранить изменения" : "Создать"}
            </Button>
            <Button type="button" variant="outline" onClick={resetForm}>
              Отмена
            </Button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {members.map((member) => (
          <div key={member.id} className="flex items-center justify-between p-4 border rounded-lg">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16">
                <Image
                  src={member.imageBase64 || "/placeholder.svg"}
                  alt={member.name}
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <div>
                <h4 className="font-medium">{member.name}</h4>
                <p className="text-sm text-gray-500">{member.position}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="outline" onClick={() => handleEdit(member)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="destructive" onClick={() => handleDelete(member.id)}>
                <Trash className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
