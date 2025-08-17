'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { createProcedureItem, updateProcedureItem, deleteProcedureItem } from '@/actions/inserts';
import { Pencil, Trash, Plus } from 'lucide-react';

const ICONS = ['Send', 'Car', 'FileText', 'DollarSign'] as const;

const formSchema = z.object({
    stage: z.string().min(1, 'Этап обязателен'),
    icon: z.string().min(1, 'Иконка обязательна'),
    time: z.string().min(1, 'Время обязательно'),
    title: z.string().min(1, 'Заголовок обязателен'),
    description: z.string().min(1, 'Описание обязательно'),
    button: z.string().optional(),
    order: z.number().int().min(0),
});

type ProcedureItem = {
    id: number;
    stage: string;
    icon: string;
    time: string;
    title: string;
    description: string;
    button: string | null;
    order: number;
    createdAt: Date | null;
    updatedAt: Date | null;
};

type ProcedureItemsFormProps = {
    items?: ProcedureItem[];
};

export function ProcedureItemsForm({ items = [] }: ProcedureItemsFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingItem, setEditingItem] = useState<ProcedureItem | null>(null);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            stage: '',
            icon: 'Send',
            time: '',
            title: '',
            description: '',
            button: '',
            order: 0,
        },
    });

    function resetForm() {
        form.reset({
            stage: '',
            icon: 'Send',
            time: '',
            title: '',
            description: '',
            button: '',
            order: items.length,
        });
        setEditingItem(null);
        setShowForm(false);
    }

    function handleEdit(item: ProcedureItem) {
        setEditingItem(item);
        form.reset({
            stage: item.stage,
            icon: item.icon,
            time: item.time,
            title: item.title,
            description: item.description,
            button: item.button || '',
            order: item.order,
        });
        setShowForm(true);
    }

    async function handleDelete(id: number) {
        try {
            setIsLoading(true);
            const result = await deleteProcedureItem(id);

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
                description: "Этап удален",
            });
        } catch (error) {
            console.error('Failed to delete procedure item:', error);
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
                ? await updateProcedureItem(editingItem.id, data)
                : await createProcedureItem(data);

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
                    ? "Этап обновлен"
                    : "Этап создан",
            });

            resetForm();
        } catch (error) {
            console.error('Failed to save procedure item:', error);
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
                <h3 className="text-lg font-medium">Этапы выкупа</h3>
                <Button
                    onClick={() => {
                        form.reset({
                            stage: '',
                            icon: 'Send',
                            time: '',
                            title: '',
                            description: '',
                            button: '',
                            order: items.length,
                        });
                        setEditingItem(null);
                        setShowForm(true);
                    }}
                    type="button"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить этап
                </Button>
            </div>

            {showForm && (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <Label htmlFor="stage">Номер этапа</Label>
                        <Input
                            id="stage"
                            {...form.register('stage')}
                            placeholder="Например: 1 этап"
                            disabled={isLoading}
                        />
                        {form.formState.errors.stage && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.stage.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="icon">Иконка</Label>
                        <Select
                            onValueChange={(value: string) => form.setValue('icon', value)}
                            defaultValue={form.getValues('icon')}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Выберите иконку" />
                            </SelectTrigger>
                            <SelectContent>
                                {ICONS.map((icon) => (
                                    <SelectItem key={icon} value={icon}>
                                        {icon}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        {form.formState.errors.icon && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.icon.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="time">Время</Label>
                        <Input
                            id="time"
                            {...form.register('time')}
                            placeholder="Например: 5 минут"
                            disabled={isLoading}
                        />
                        {form.formState.errors.time && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.time.message}
                            </p>
                        )}
                    </div>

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
                        <Label htmlFor="button">Текст кнопки (необязательно)</Label>
                        <Input
                            id="button"
                            {...form.register('button')}
                            placeholder="Например: ОСТАВИТЬ ЗАЯВКУ"
                            disabled={isLoading}
                        />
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
                            <div className="flex items-center gap-2">
                                <span className="font-medium">{item.stage}</span>
                                <span className="text-gray-500">({item.time})</span>
                            </div>
                            <h4 className="font-medium">{item.title}</h4>
                            <p className="text-sm text-gray-500">{item.description}</p>
                            {item.button && (
                                <p className="text-sm text-blue-500">Кнопка: {item.button}</p>
                            )}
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
