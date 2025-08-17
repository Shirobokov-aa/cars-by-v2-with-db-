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
import { createFaqItem, updateFaqItem, deleteFaqItem } from '@/actions/inserts';
import { Pencil, Trash, Plus } from 'lucide-react';

const formSchema = z.object({
    title: z.string().min(1, 'Вопрос обязателен'),
    description: z.string().min(1, 'Ответ обязателен'),
    order: z.number().int().min(0),
});

type FaqItem = {
    id: number;
    title: string;
    description: string;
    order: number;
};

type FaqItemsFormProps = {
    items?: FaqItem[];
};

export function FaqItemsForm({ items = [] }: FaqItemsFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState<FaqItem | null>(null);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: '',
            description: '',
            order: 0,
        },
    });

    function resetForm() {
        form.reset({
            title: '',
            description: '',
            order: items.length,
        });
        setEditingItem(null);
        setShowForm(false);
    }

    function handleEdit(item: FaqItem) {
        setEditingItem(item);
        form.reset({
            title: item.title,
            description: item.description,
            order: item.order,
        });
        setShowForm(true);
    }

    async function handleDelete(id: number) {
        try {
            setIsLoading(true);
            const result = await deleteFaqItem(id);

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
                description: "Вопрос удален",
            });
        } catch (error) {
            console.error('Failed to delete FAQ item:', error);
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
            const result = editingItem
                ? await updateFaqItem(editingItem.id, data)
                : await createFaqItem(data);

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
                description: editingItem
                    ? "Вопрос обновлен"
                    : "Вопрос создан",
            });

            resetForm();
        } catch (error) {
            console.error('Failed to save FAQ item:', error);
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
                <h3 className="text-lg font-medium">Вопросы и ответы</h3>
                <Button
                    onClick={() => {
                        form.reset({
                            title: '',
                            description: '',
                            order: items.length,
                        });
                        setEditingItem(null);
                        setShowForm(true);
                    }}
                    type="button"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить вопрос
                </Button>
            </div>

            {showForm && (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <Label htmlFor="title">Вопрос</Label>
                        <Input
                            id="title"
                            {...form.register('title')}
                            placeholder="Введите вопрос"
                            disabled={isLoading}
                        />
                        {form.formState.errors.title && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.title.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="description">Ответ</Label>
                        <Textarea
                            id="description"
                            {...form.register('description')}
                            placeholder="Введите ответ"
                            disabled={isLoading}
                        />
                        {form.formState.errors.description && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.description.message}
                            </p>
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
                            {isLoading ? 'Сохранение...' : (editingItem ? 'Сохранить изменения' : 'Создать')}
                        </Button>
                        <Button type="button" variant="outline" onClick={resetForm}>
                            Отмена
                        </Button>
                    </div>
                </form>
            )}

            <div className="space-y-4">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                    >
                        <div>
                            <h4 className="font-medium">{item.title}</h4>
                            <p className="text-sm text-gray-500">{item.description}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => handleEdit(item)}
                            >
                                <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                                size="icon"
                                variant="destructive"
                                onClick={() => handleDelete(item.id)}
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
