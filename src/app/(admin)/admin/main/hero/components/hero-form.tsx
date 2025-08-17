'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { updateHeroSection } from '@/actions/inserts';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';

const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formSchema = z.object({
    title: z.string().min(1, 'Заголовок обязателен'),
    description: z.string().min(1, 'Описание обязательно'),
    buttonText: z.string().min(1, 'Текст кнопки обязателен'),
    imageBase64: z.string().min(1, 'Изображение обязательно')
});

type HeroFormProps = {
    initialData?: {
        title: string;
        description: string;
        buttonText: string;
        imageBase64: string;
    };
};

type FormValues = {
    title: string;
    description: string;
    buttonText: string;
    imageBase64: string;
};

export function HeroForm({ initialData }: HeroFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [preview, setPreview] = useState<string>(initialData?.imageBase64 || '');

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: initialData?.title || '',
            description: initialData?.description || '',
            buttonText: initialData?.buttonText || '',
            imageBase64: initialData?.imageBase64 || ''
        }
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
                toast({
                    variant: "destructive",
                    title: "Ошибка",
                    description: "Пожалуйста, загрузите изображение в формате JPG, PNG или WebP",
                });
                return;
            }

            if (file.size > MAX_FILE_SIZE) {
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
                console.log('Image converted to base64, prefix:', base64String.substring(0, 50));

                // Проверяем формат base64 строки
                if (!base64String.startsWith('data:image/')) {
                    toast({
                        variant: "destructive",
                        title: "Ошибка",
                        description: "Некорректный формат изображения"
                    });
                    return;
                }

                setPreview(base64String);
                form.setValue('imageBase64', base64String, {
                    shouldValidate: true,
                    shouldDirty: true
                });
            };
            reader.onerror = () => {
                toast({
                    variant: "destructive",
                    title: "Ошибка",
                    description: "Ошибка при чтении файла"
                });
            };
            reader.readAsDataURL(file);
        }
    };

    async function onSubmit(data: z.infer<typeof formSchema>) {
        try {
            setIsLoading(true);
            const result = await updateHeroSection({
                title: data.title,
                description: data.description,
                buttonText: data.buttonText,
                imageBase64: data.imageBase64
            });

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
                description: "Данные hero секции обновлены"
            });
        } catch (error) {
            console.error('Failed to update hero section:', error);
            toast({
                variant: "destructive",
                title: "Ошибка",
                description: error instanceof Error ? error.message : "Что-то пошло не так"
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
                        placeholder="Заголовок"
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
                        placeholder="Описание"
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
                        placeholder="Текст кнопки"
                        disabled={isLoading}
                    />
                    {form.formState.errors.buttonText && (
                        <p className="text-red-500 text-sm mt-1">
                            {form.formState.errors.buttonText.message}
                        </p>
                    )}
                </div>

                <div>
                    <Label htmlFor="image">Изображение</Label>
                    <Input
                        id="image"
                        type="file"
                        accept={ACCEPTED_IMAGE_TYPES.join(',')}
                        disabled={isLoading}
                        onChange={handleImageChange}
                    />
                    {form.formState.errors.imageBase64 && (
                        <p className="text-red-500 text-sm mt-1">
                            {form.formState.errors.imageBase64.message}
                        </p>
                    )}
                    {preview && (
                        <div className="mt-4">
                            <Image
                                width={200}
                                height={200}
                                src={preview}
                                alt="Preview"
                                className="max-w-[200px] h-auto rounded-md"
                            />
                        </div>
                    )}
                </div>
            </div>

            <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Сохранение...' : 'Сохранить изменения'}
            </Button>
        </form>
    );
}
