'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { createBuyoutOptionsSection, updateBuyoutOptionsSection } from '@/actions/inserts';

const formSchema = z.object({
    title: z.string().min(1, 'Заголовок обязателен'),
    subtitle: z.string().optional(),
});

type BuyoutOptionsSectionFormProps = {
    initialData?: {
        id: number;
        title: string;
        subtitle: string | null;
    } | null;
};

export function BuyoutOptionsSectionForm({ initialData }: BuyoutOptionsSectionFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: initialData?.title || '',
            subtitle: initialData?.subtitle || '',
        }
    });

    async function onSubmit(data: z.infer<typeof formSchema>) {
        try {
            setIsLoading(true);
            const result = initialData?.id
                ? await updateBuyoutOptionsSection(initialData.id, data)
                : await createBuyoutOptionsSection(data);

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
                description: initialData?.id
                    ? "Настройки секции обновлены"
                    : "Секция создана"
            });
        } catch (error) {
            console.error('Failed to save buyout options section:', error);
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
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <Label htmlFor="title">Заголовок</Label>
                <Input
                    id="title"
                    {...form.register('title')}
                    placeholder="Введите заголовок секции"
                    disabled={isLoading}
                />
                {form.formState.errors.title && (
                    <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.title.message}
                    </p>
                )}
            </div>

            <div>
                <Label htmlFor="subtitle">Подзаголовок</Label>
                <Input
                    id="subtitle"
                    {...form.register('subtitle')}
                    placeholder="Введите подзаголовок секции"
                    disabled={isLoading}
                />
            </div>

            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Сохранение...' : (initialData?.id ? 'Сохранить изменения' : 'Создать')}
            </Button>
        </form>
    );
}
