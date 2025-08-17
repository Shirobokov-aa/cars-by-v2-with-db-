'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { createTestimonialSection, updateTestimonialSection } from '@/actions/inserts';

const formSchema = z.object({
    title: z.string().min(1, 'Заголовок обязателен'),
});

type TestimonialSectionFormProps = {
    initialData?: {
        id: number;
        title: string;
    } | null;
};

export function TestimonialSectionForm({ initialData }: TestimonialSectionFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: initialData?.title || '',
        },
    });

    async function onSubmit(data: z.infer<typeof formSchema>) {
        try {
            setIsLoading(true);
            const result = initialData
                ? await updateTestimonialSection(initialData.id, data)
                : await createTestimonialSection(data);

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
                description: initialData
                    ? "Секция отзывов обновлена"
                    : "Секция отзывов создана",
            });
        } catch (error) {
            console.error('Failed to save testimonial section:', error);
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
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div>
                <Label htmlFor="title">Заголовок секции</Label>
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

            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Сохранение...' : (initialData ? 'Сохранить изменения' : 'Создать')}
            </Button>
        </form>
    );
}
