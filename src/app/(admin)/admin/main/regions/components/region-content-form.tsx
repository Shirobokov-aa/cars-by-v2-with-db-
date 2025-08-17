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
import { createRegionContent, updateRegionContent, deleteRegionContent } from '@/actions/inserts';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CONTENT_TYPES } from '@/db/schema';

const formSchema = z.object({
    type: z.enum(CONTENT_TYPES),
    content: z.string().min(1, 'Контент обязателен'),
    style: z.string().optional(),
    order: z.number().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type RegionContentFormProps = {
    regionId: number;
    content: {
        id: number;
        type: typeof CONTENT_TYPES[number];
        content: string;
        style: string | null;
        order: number;
    }[];
};

export function RegionContentForm({ regionId, content }: RegionContentFormProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [showForm, setShowForm] = useState(false);
    const [editingContent, setEditingContent] = useState<number | undefined>();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            type: 'title',
            content: '',
            style: '',
            order: 0,
        }
    });

    function resetForm() {
        form.reset();
        setEditingContent(undefined);
        setShowForm(false);
    }

    function handleEditContent(content: RegionContentFormProps['content'][0]) {
        setEditingContent(content.id);
        form.reset({
            type: content.type,
            content: content.content,
            style: content.style || '',
            order: content.order,
        });
        setShowForm(true);
    }

    async function onSubmit(data: FormValues) {
        try {
            setIsLoading(true);
            let result;

            if (editingContent) {
                result = await updateRegionContent(editingContent, data);
            } else {
                result = await createRegionContent({
                    regionId,
                    ...data,
                });
            }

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
                description: editingContent ? "Контент обновлен" : "Контент создан"
            });
            resetForm();
        } catch (error) {
            console.error('Failed to save content:', error);
            toast({
                variant: "destructive",
                title: "Ошибка",
                description: "Что-то пошло не так"
            });
        } finally {
            setIsLoading(false);
        }
    }

    async function handleDeleteContent(id: number) {
        try {
            setIsLoading(true);
            const result = await deleteRegionContent(id);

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
                description: "Контент удален"
            });
        } catch (error) {
            console.error('Failed to delete content:', error);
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
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h3 className="text-lg font-medium">Контент региона</h3>
                <Button onClick={() => setShowForm(!showForm)} variant="outline">
                    {showForm ? 'Отменить' : 'Добавить контент'}
                </Button>
            </div>

            {showForm && (
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <Label>Тип контента</Label>
                        <Select
                            value={form.watch('type')}
                            onValueChange={(value) => form.setValue('type', value as typeof CONTENT_TYPES[number])}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Выберите тип контента" />
                            </SelectTrigger>
                            <SelectContent>
                                {CONTENT_TYPES.map((type) => (
                                    <SelectItem key={type} value={type}>
                                        {type === 'title' ? 'Заголовок' :
                                         type === 'paragraph' ? 'Параграф' :
                                         'Список'}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label>Контент</Label>
                        {form.watch('type') === 'list' ? (
                            <Textarea
                                {...form.register('content')}
                                placeholder="Введите элементы списка, каждый с новой строки"
                                disabled={isLoading}
                                className="h-32"
                            />
                        ) : (
                            <Input
                                {...form.register('content')}
                                placeholder={form.watch('type') === 'title' ? "Введите заголовок" : "Введите текст"}
                                disabled={isLoading}
                            />
                        )}
                        {form.formState.errors.content && (
                            <p className="text-red-500 text-sm mt-1">
                                {form.formState.errors.content.message}
                            </p>
                        )}
                    </div>

                    {form.watch('type') === 'title' && (
                        <div>
                            <Label>Стиль</Label>
                            <Select
                                value={form.watch('style') || '{"size":"normal","weight":"normal"}'}
                                onValueChange={(value) => form.setValue('style', value)}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Выберите стиль" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value='{"size":"normal","weight":"normal"}'>
                                        Обычный
                                    </SelectItem>
                                    <SelectItem value='{"size":"large","weight":"bold"}'>
                                        Большой жирный
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    )}

                    <div>
                        <Label>Порядок</Label>
                        <Input
                            type="number"
                            {...form.register('order', { valueAsNumber: true })}
                            placeholder="Введите порядковый номер"
                            disabled={isLoading}
                        />
                    </div>

                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? 'Сохранение...' : (editingContent ? 'Сохранить изменения' : 'Создать')}
                    </Button>
                </form>
            )}

            <div className="space-y-2">
                {content.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
                        <div>
                            <div className="font-medium">
                                {item.type === 'title' ? 'Заголовок' :
                                 item.type === 'paragraph' ? 'Параграф' :
                                 'Список'}
                            </div>
                            <p className="text-sm text-gray-500 line-clamp-1">{item.content}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                onClick={() => handleEditContent(item)}
                                variant="outline"
                                size="sm"
                                disabled={isLoading}
                            >
                                Редактировать
                            </Button>
                            <Button
                                onClick={() => handleDeleteContent(item.id)}
                                variant="destructive"
                                size="sm"
                                disabled={isLoading}
                            >
                                Удалить
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
