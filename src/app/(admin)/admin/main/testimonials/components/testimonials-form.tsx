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
import { createTestimonial, updateTestimonial, deleteTestimonial } from '@/actions/inserts';
import { Pencil, Trash, Plus, Star } from 'lucide-react';
import Image from 'next/image';

const MAX_FILE_SIZE = 5000000; // 5MB
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];

const formSchema = z.object({
    name: z.string().min(1, 'Имя обязательно'),
    text: z.string().min(1, 'Текст отзыва обязателен'),
    rating: z.number().min(1).max(5),
    order: z.number().int().min(0),
    imageBase64: z.string().optional(),
});

type Testimonial = {
    id: number;
    name: string;
    text: string;
    rating: number;
    imageBase64: string;
    order: number;
};

type TestimonialsFormProps = {
    testimonials?: Testimonial[];
};

export function TestimonialsForm({ testimonials = [] }: TestimonialsFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: '',
            text: '',
            rating: 5,
            order: 0,
            imageBase64: '',
        },
    });

    function resetForm() {
        form.reset({
            name: '',
            text: '',
            rating: 5,
            order: testimonials.length,
            imageBase64: '',
        });
        setEditingTestimonial(null);
        setPreview(null);
        setShowForm(false);
    }

    // Функция для обработки выбора файла и преобразования в base64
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

    function handleEdit(testimonial: Testimonial) {
        setEditingTestimonial(testimonial);
        form.reset({
            name: testimonial.name,
            text: testimonial.text,
            rating: testimonial.rating,
            order: testimonial.order,
            imageBase64: testimonial.imageBase64,
        });
        setPreview(testimonial.imageBase64);
        setShowForm(true);
    }

    async function handleDelete(id: number) {
        try {
            setIsLoading(true);
            const result = await deleteTestimonial(id);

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
                description: "Отзыв удален",
            });
        } catch (error) {
            console.error('Failed to delete testimonial:', error);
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

            const result = editingTestimonial
                ? await updateTestimonial(editingTestimonial.id, data)
                : await createTestimonial(data);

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
                description: editingTestimonial
                    ? "Отзыв обновлен"
                    : "Отзыв создан",
            });

            resetForm();
        } catch (error) {
            console.error('Failed to save testimonial:', error);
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
                <h3 className="text-lg font-medium">Отзывы</h3>
                <Button
                    onClick={() => {
                        form.reset({
                            name: '',
                            text: '',
                            rating: 5,
                            order: testimonials.length,
                            imageBase64: '',
                        });
                        setEditingTestimonial(null);
                        setPreview(null);
                        setShowForm(true);
                    }}
                    type="button"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить отзыв
                </Button>
            </div>

            {showForm && (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <Label htmlFor="name">Имя</Label>
                        <Input
                            id="name"
                            {...form.register('name')}
                            placeholder="Введите имя"
                            disabled={isLoading}
                        />
                        {form.formState.errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="text">Текст отзыва</Label>
                        <Textarea
                            id="text"
                            {...form.register('text')}
                            placeholder="Введите текст отзыва"
                            disabled={isLoading}
                        />
                        {form.formState.errors.text && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.text.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="rating">Оценка</Label>
                        <Input
                            id="rating"
                            type="number"
                            min={1}
                            max={5}
                            {...form.register('rating', { valueAsNumber: true })}
                            placeholder="Введите оценку (1-5)"
                            disabled={isLoading}
                        />
                        {form.formState.errors.rating && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.rating.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="image">Фото</Label>
                        <Input
                            id="image"
                            type="file"
                            accept={ACCEPTED_IMAGE_TYPES.join(',')}
                            onChange={handleImageChange}
                            disabled={isLoading}
                        />
                        {preview && (
                            <div className="mt-4">
                                <Image
                                    src={preview}
                                    alt="Preview"
                                    width={100}
                                    height={100}
                                    className="object-cover rounded-full w-24 h-24"
                                />
                            </div>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="order">Порядок</Label>
                        <Input
                            id="order"
                            type="number"
                            {...form.register('order', { valueAsNumber: true })}
                            placeholder="Введите порядковый номер"
                            disabled={isLoading}
                        />
                        {form.formState.errors.order && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.order.message}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <Button type="submit" disabled={isLoading}>
                            {isLoading ? 'Сохранение...' : (editingTestimonial ? 'Сохранить изменения' : 'Создать')}
                        </Button>
                        <Button type="button" variant="outline" onClick={resetForm}>
                            Отмена
                        </Button>
                    </div>
                </form>
            )}

            <div className="space-y-4">
                {testimonials.map((testimonial) => (
                    <div
                        key={testimonial.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                    >
                        <div className="flex items-center gap-4">
                            <div className="relative w-16 h-16">
                                <Image
                                    src={testimonial.imageBase64}
                                    alt={testimonial.name}
                                    fill
                                    className="object-cover rounded-full"
                                />
                            </div>
                            <div>
                                <h4 className="font-medium">{testimonial.name}</h4>
                                <p className="text-sm text-gray-500">{testimonial.text}</p>
                                <div className="flex gap-0.5 mt-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-4 h-4 ${
                                                i < testimonial.rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-200 text-gray-200"
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => handleEdit(testimonial)}
                            >
                                <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                                size="icon"
                                variant="destructive"
                                onClick={() => handleDelete(testimonial.id)}
                            >
                                <Trash className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
