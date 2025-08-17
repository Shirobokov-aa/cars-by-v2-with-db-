'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { createCarEvaluationSection, updateCarEvaluationSection } from '@/actions/inserts';

const formSchema = z.object({
    title: z.string().min(1, 'Заголовок обязателен'),
    description: z.string().min(1, 'Описание обязательно'),
    buttonText: z.string().min(1, 'Текст кнопки обязателен'),
    phoneNumber: z.string().min(1, 'Номер телефона обязателен'),
});

type CarEvaluationSectionFormProps = {
    initialData?: {
        id: number;
        title: string;
        description: string;
        buttonText: string;
        phoneNumber: string;
    } | null;
};

export function CarEvaluationSectionForm({ initialData }: CarEvaluationSectionFormProps) {
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: initialData?.title || '',
            description: initialData?.description || '',
            buttonText: initialData?.buttonText || '',
            phoneNumber: initialData?.phoneNumber || '',
        },
    });

    async function onSubmit(data: z.infer<typeof formSchema>) {
        try {
            setIsLoading(true);
            const result = initialData
                ? await updateCarEvaluationSection(initialData.id, data)
                : await createCarEvaluationSection(data);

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
                    ? "Секция оценки автомобиля обновлена"
                    : "Секция оценки автомобиля создана",
            });
        } catch (error) {
            console.error('Failed to save car evaluation section:', error);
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
                <Label htmlFor="description">Описание</Label>
                <Textarea
                    id="description"
                    {...form.register('description')}
                    placeholder="Введите описание"
                    disabled={isLoading}
                />
                {form.formState.errors.description && (
                    <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.description.message}
                    </p>
                )}
            </div>

            <div>
                <Label htmlFor="buttonText">Текст кнопки</Label>
                <Input
                    id="buttonText"
                    {...form.register('buttonText')}
                    placeholder="Введите текст кнопки"
                    disabled={isLoading}
                />
                {form.formState.errors.buttonText && (
                    <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.buttonText.message}
                    </p>
                )}
            </div>

            <div>
                <Label htmlFor="phoneNumber">Номер телефона</Label>
                <Input
                    id="phoneNumber"
                    {...form.register('phoneNumber')}
                    placeholder="Введите номер телефона"
                    disabled={isLoading}
                />
                {form.formState.errors.phoneNumber && (
                    <p className="text-red-500 text-sm mt-1">
                        {form.formState.errors.phoneNumber.message}
                    </p>
                )}
            </div>

            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Сохранение...' : (initialData ? 'Сохранить изменения' : 'Создать')}
            </Button>
        </form>
    );
}
