"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createAdmin, getAllAdmins, changePassword, verifyPassword } from "@/actions/admin";
import { useToast } from "@/hooks/use-toast";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type Admin = {
  id: number;
  email: string;
  name: string;
  createdAt: Date | null;
};

export default function AdminUsersPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isChangePasswordDialogOpen, setIsChangePasswordDialogOpen] = useState(false);
  const [selectedAdminId, setSelectedAdminId] = useState<number | null>(null);
  const { toast } = useToast();
  const changePasswordFormRef = useRef<HTMLFormElement>(null);
  const createAdminFormRef = useRef<HTMLFormElement>(null);

  const loadAdmins = useCallback(async () => {
    try {
      const data = await getAllAdmins();
      setAdmins(data);
    } catch (error) {
      console.error("Failed to fetch admins:", error);
      toast({
        title: "Ошибка",
        description: "Не удалось загрузить список администраторов",
        variant: "destructive",
      });
    }
  }, [toast]);

  useEffect(() => {
    loadAdmins();
  }, [loadAdmins]);

  async function handleCreateAdmin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    try {
      await createAdmin({ name, email, password });
      toast({
        title: "Успех",
        description: "Администратор успешно создан",
      });
      await loadAdmins();
      createAdminFormRef.current?.reset();
      setIsDialogOpen(false);
    } catch (error) {
      console.error("Failed to create admin:", error);
      toast({
        title: "Ошибка",
        description: "Не удалось создать администратора",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleChangePassword(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const oldPassword = formData.get("old-password") as string;
    const newPassword = formData.get("new-password") as string;
    const confirmPassword = formData.get("confirm-password") as string;

    if (!selectedAdminId) return;

    if (newPassword !== confirmPassword) {
        toast({
            title: "Ошибка",
            description: "Новые пароли не совпадают",
            variant: "destructive",
        });
        setIsLoading(false);
        return;
    }

    try {
        // Проверяем старый пароль
        const verified = await verifyPassword(selectedAdminId, oldPassword);

        if (!verified.success) {
            toast({
                title: "Ошибка",
                description: "Неверный текущий пароль",
                variant: "destructive",
            });
            setIsLoading(false);
            return;
        }

        // Меняем пароль
        await changePassword(selectedAdminId, newPassword);

        // Сначала сбрасываем форму
        changePasswordFormRef.current?.reset();

        // Затем показываем уведомление об успехе
        toast({
            title: "Успех",
            description: "Пароль успешно изменен",
        });

        // И только потом закрываем диалог
        setIsChangePasswordDialogOpen(false);

    } catch (error) {
        console.error("Failed to change password:", error);
        toast({
            title: "Ошибка",
            description: "Не удалось изменить пароль",
            variant: "destructive",
        });
    } finally {
        setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Управление администраторами</h1>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>Добавить администратора</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Создать нового администратора</DialogTitle>
            </DialogHeader>
            <form ref={createAdminFormRef} onSubmit={handleCreateAdmin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Имя</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Иван Иванов"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="admin@example.com"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Пароль</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  placeholder="Минимум 8 символов"
                />
              </div>
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Создание..." : "Создать"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Имя</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Дата создания</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {admins.length > 0 ? (
              admins.map((admin) => (
                <TableRow key={admin.id}>
                  <TableCell>{admin.name}</TableCell>
                  <TableCell>{admin.email}</TableCell>
                  <TableCell>
                    {admin.createdAt ? new Date(admin.createdAt).toLocaleDateString() : '-'}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setSelectedAdminId(admin.id);
                        setIsChangePasswordDialogOpen(true);
                      }}
                    >
                      Сменить пароль
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center">
                  Нет доступных администраторов
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Диалог смены пароля */}
      <Dialog open={isChangePasswordDialogOpen} onOpenChange={setIsChangePasswordDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Изменить пароль</DialogTitle>
          </DialogHeader>
          <form ref={changePasswordFormRef} onSubmit={handleChangePassword} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="old-password">Текущий пароль</Label>
              <Input
                id="old-password"
                name="old-password"
                type="password"
                required
                placeholder="Введите текущий пароль"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="new-password">Новый пароль</Label>
              <Input
                id="new-password"
                name="new-password"
                type="password"
                required
                minLength={8}
                placeholder="Минимум 8 символов"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Подтвердите новый пароль</Label>
              <Input
                id="confirm-password"
                name="confirm-password"
                type="password"
                required
                minLength={8}
                placeholder="Повторите новый пароль"
              />
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Сохранение..." : "Сохранить"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
