'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { createCarsSection, updateCarsSection } from '@/actions/inserts';
import { carsSection } from '@/db/schema';
import { InferSelectModel } from 'drizzle-orm';

type CarsSection = InferSelectModel<typeof carsSection>;

const formSchema = z.object({
  title: z.string().min(1, 'Заголовок обязателен'),
  description: z.string().min(1, 'Описание обязательно'),
});

type FormValues = z.infer<typeof formSchema>;

interface CarsSectionFormProps {
  section: CarsSection | null | undefined;
}

export function CarsSectionForm({ section }: CarsSectionFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: section?.title || '',
      description: section?.description || '',
    }
  });

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);

      const result = section
        ? await updateCarsSection(section.id, data)
        : await createCarsSection(data);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: 'Успешно!',
        description: section ? 'Раздел обновлен' : 'Раздел создан',
      });

      window.location.reload();
    } catch (error) {
      console.error('Failed to save section:', error);
      toast({
        variant: 'destructive',
        title: 'Ошибка!',
        description: error instanceof Error ? error.message : 'Не удалось сохранить раздел',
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
          placeholder="Введите заголовок раздела"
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
          placeholder="Введите описание раздела"
          disabled={isLoading}
        />
        {form.formState.errors.description && (
          <p className="text-red-500 text-sm mt-1">
            {form.formState.errors.description.message}
          </p>
        )}
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? 'Сохранение...' : (section ? 'Сохранить изменения' : 'Создать')}
      </Button>
    </form>
  );
}
