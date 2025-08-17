'use client';

import React from 'react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { createCarEvaluationBenefit, updateCarEvaluationBenefit, deleteCarEvaluationBenefit } from '@/actions/inserts';
import { Pencil, Trash, Plus } from 'lucide-react';
import { IconName, Icons } from '@/components/ui/icons';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const formSchema = z.object({
    icon: z.string(),
    title: z.string().min(1, 'Заголовок обязателен'),
    description: z.string().min(1, 'Описание обязательно'),
    order: z.number().int().min(0),
});

type Benefit = {
    id: number;
    icon: IconName;
    title: string;
    description: string;
    order: number;
};

type CarEvaluationBenefitsFormProps = {
    benefits?: Benefit[];
};

const defaultBenefits = [
    {
        id: 1,
        icon: "clock" as IconName,
        title: "Быстрая оценка",
        description: "Получите точную оценку вашего авто в течение 15 минут",
        order: 0,
    },
    {
        id: 2,
        icon: "fileCheck" as IconName,
        title: "Удобный процесс",
        description: "Оценка через мессенджер - никуда ехать не нужно",
        order: 1,
    },
    {
        id: 3,
        icon: "badgeDollarSign" as IconName,
        title: "Лучшая цена",
        description: "Гарантируем рыночную стоимость вашего автомобиля",
        order: 2,
    },
];

export function CarEvaluationBenefitsForm({ benefits = defaultBenefits }: CarEvaluationBenefitsFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingBenefit, setEditingBenefit] = useState<Benefit | null>(null);

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            icon: 'clock',
            title: '',
            description: '',
            order: 0,
        },
    });

    function resetForm() {
        form.reset({
            icon: 'clock',
            title: '',
            description: '',
            order: benefits.length,
        });
        setEditingBenefit(null);
        setShowForm(false);
    }

    function handleEdit(benefit: Benefit) {
        setEditingBenefit(benefit);
        form.reset({
            icon: benefit.icon,
            title: benefit.title,
            description: benefit.description,
            order: benefit.order,
        });
        setShowForm(true);
    }

    async function handleDelete(id: number) {
        try {
            setIsLoading(true);
            const result = await deleteCarEvaluationBenefit(id);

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
                description: "Преимущество удалено",
            });
        } catch (error) {
            console.error('Failed to delete benefit:', error);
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
            const result = editingBenefit
                ? await updateCarEvaluationBenefit(editingBenefit.id, {
                    ...data,
                    icon: data.icon as IconName,
                })
                : await createCarEvaluationBenefit({
                    ...data,
                    icon: data.icon as IconName,
                });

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
                description: editingBenefit
                    ? "Преимущество обновлено"
                    : "Преимущество создано",
            });

            resetForm();
        } catch (error) {
            console.error('Failed to save benefit:', error);
            toast({
                variant: "destructive",
                title: "Ошибка",
                description: "Что-то пошло не так",
            });
        } finally {
            setIsLoading(false);
        }
    }

    const renderIcon = (iconName: IconName) => {
        const Icon = Icons[iconName];
        return <Icon className="w-full h-full" />;
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Преимущества</h3>
                <Button
                    onClick={() => {
                        form.reset({
                            icon: 'clock',
                            title: '',
                            description: '',
                            order: benefits.length,
                        });
                        setEditingBenefit(null);
                        setShowForm(true);
                    }}
                    type="button"
                >
                    <Plus className="w-4 h-4 mr-2" />
                    Добавить преимущество
                </Button>
            </div>

            {showForm && (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <Label htmlFor="icon">Иконка</Label>
                        <Select
                            value={form.watch('icon')}
                            onValueChange={(value) => form.setValue('icon', value)}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Выберите иконку" />
                            </SelectTrigger>
                            <SelectContent>
                                {Object.keys(Icons).map((icon) => (
                                    <SelectItem key={icon} value={icon}>
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4">
                                                {renderIcon(icon as IconName)}
                                            </div>
                                            {icon}
                                        </div>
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
                            {isLoading ? 'Сохранение...' : (editingBenefit ? 'Сохранить изменения' : 'Создать')}
                        </Button>
                        <Button type="button" variant="outline" onClick={resetForm}>
                            Отмена
                        </Button>
                    </div>
                </form>
            )}

            <div className="space-y-4">
                {benefits.map((benefit) => (
                    <div
                        key={benefit.id}
                        className="flex items-center justify-between p-4 border rounded-lg"
                    >
                        <div>
                            <h4 className="font-medium">{benefit.title}</h4>
                            <p className="text-sm text-gray-500">{benefit.description}</p>
                            <div className="flex items-center gap-2 mt-2">
                                <div className="w-5 h-5">
                                    {renderIcon(benefit.icon)}
                                </div>
                                <p className="text-sm text-gray-500">{benefit.icon}</p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                size="icon"
                                variant="outline"
                                onClick={() => handleEdit(benefit)}
                            >
                                <Pencil className="w-4 h-4" />
                            </Button>
                            <Button
                                size="icon"
                                variant="destructive"
                                onClick={() => handleDelete(benefit.id)}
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
