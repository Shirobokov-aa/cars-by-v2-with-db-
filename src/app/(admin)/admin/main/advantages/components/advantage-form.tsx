'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { createAdvantage, updateAdvantage, deleteAdvantage } from '@/actions/inserts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { Icons, IconName } from '@/components/ui/icons';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ICON_NAMES } from '@/db/schema';

const formSchema = z.object({
    title: z.string().min(1, 'Заголовок обязателен'),
    icon: z.enum(ICON_NAMES, {
        required_error: "Выберите иконку"
    })
});

type FormValues = {
    title: string;
    icon: IconName;
};

type AdvantageFormProps = {
    initialData?: {
        id: number;
        title: string;
        icon: IconName;
    };
};

export function AdvantageForm({ initialData }: AdvantageFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: initialData?.title || '',
            icon: initialData?.icon || 'car'
        }
    });

    async function onSubmit(data: FormValues) {
        try {
            setIsLoading(true);
            const result = initialData
                ? await updateAdvantage(initialData.id, data)
                : await createAdvantage(data);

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
                description: initialData
                    ? "Преимущество обновлено"
                    : "Преимущество создано"
            });
        } catch (error) {
            console.error('Failed to save advantage:', error);
            toast({
                variant: "destructive",
                title: "Ошибка",
                description: "Что-то пошло не так"
            });
        } finally {
            setIsLoading(false);
        }
    }

    async function handleDelete() {
        if (!initialData) return;

        try {
            setIsLoading(true);
            const result = await deleteAdvantage(initialData.id);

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
                description: "Преимущество удалено"
            });
        } catch (error) {
            console.error('Failed to delete advantage:', error);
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
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
                <div>
                    <Label htmlFor="title">Заголовок</Label>
                    <Input
                        id="title"
                        {...form.register('title')}
                        placeholder="Введите заголовок"
                        disabled={isLoading}
                    />
                    {form.formState.errors.title && (
                        <p className="text-red-500 text-sm mt-1">
                            {form.formState.errors.title.message}
                        </p>
                    )}
                </div>

                <div>
                    <Label htmlFor="icon">Иконка</Label>
                    <Select
                        value={form.watch('icon')}
                        onValueChange={(value: IconName) => form.setValue('icon', value)}
                        disabled={isLoading}
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="Выберите иконку" />
                        </SelectTrigger>
                        <SelectContent>
                            {ICON_NAMES.map((name) => {
                                const Icon = Icons[name];
                                return (
                                    <SelectItem key={name} value={name}>
                                        <div className="flex items-center gap-2">
                                            <Icon className="w-4 h-4" />
                                            <span>{name}</span>
                                        </div>
                                    </SelectItem>
                                );
                            })}
                        </SelectContent>
                    </Select>
                    {form.formState.errors.icon && (
                        <p className="text-red-500 text-sm mt-1">
                            {form.formState.errors.icon.message}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex gap-4">
                <Button type="submit" disabled={isLoading}>
                    {isLoading ? 'Сохранение...' : (initialData ? 'Обновить' : 'Создать')}
                </Button>

                {initialData && (
                    <Button
                        type="button"
                        variant="destructive"
                        disabled={isLoading}
                        onClick={handleDelete}
                    >
                        {isLoading ? 'Удаление...' : 'Удалить'}
                    </Button>
                )}
            </div>
        </form>
    );
}
