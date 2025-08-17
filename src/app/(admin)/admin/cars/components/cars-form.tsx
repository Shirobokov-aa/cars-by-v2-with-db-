'use client';

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";

import { createCar, updateCar, deleteCar } from "@/actions/inserts";
import { cars } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

type Car = InferSelectModel<typeof cars>;

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_FILE_SIZE = 5000000; // 5MB
const MAX_WIDTH = 1920; // максимальная ширина изображения
const MAX_HEIGHT = 1080; // максимальная высота изображения
const QUALITY = 0.8; // качество сжатия (0.8 = 80%)

const compressImage = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new window.Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Вычисляем новые размеры, сохраняя пропорции
        if (width > height) {
          if (width > MAX_WIDTH) {
            height = Math.round((height * MAX_WIDTH) / width);
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width = Math.round((width * MAX_HEIGHT) / height);
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        // Конвертируем в base64 с указанным качеством
        const base64String = canvas.toDataURL(file.type, QUALITY);
        resolve(base64String);
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

const formSchema = z.object({
  title: z.string().min(1, "Название обязательно"),
  slug: z.string().min(1, "Slug обязателен").regex(/^[a-z0-9-]+$/, "Slug может содержать только строчные буквы, цифры и дефисы"),
  description: z.string().min(1, "Описание обязательно"),
  price: z.coerce.number().min(0, "Цена должна быть положительным числом"),
  features: z.string().transform((val) => val.split('\n').filter(Boolean) as string[]),
  images: z.array(z.string()).default([]),
  uploadedImages: z.array(z.instanceof(File)).optional(),
  order: z.coerce.number().int().min(0, "Порядок должен быть положительным числом"),
  year: z.coerce.number().min(1900, "Год должен быть указан корректно").max(new Date().getFullYear() + 1, "Год не может быть больше текущего"),
  mileage: z.string().min(1, "Пробег обязателен"),
  engine: z.string().min(1, "Двигатель обязателен"),
  transmission: z.string().min(1, "КПП обязательна"),
  drive: z.string().min(1, "Привод обязателен"),
  body: z.string().min(1, "Тип кузова обязателен"),
  color: z.string().min(1, "Цвет обязателен"),
  condition: z.string().min(1, "Состояние обязательно"),
  documents: z.string().min(1, "Информация о документах обязательна"),
  history: z.string().optional(),
  inStock: z.boolean().default(true),
});

type FormValues = z.infer<typeof formSchema>;

interface CarsFormProps {
  cars: Car[];
}

export function CarsForm({ cars }: CarsFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [previews, setPreviews] = useState<string[]>([]);
  const [editingCar, setEditingCar] = useState<Car | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      price: 0,
      features: [] as string[],
      images: [] as string[],
      uploadedImages: [],
      order: cars.length,
      year: new Date().getFullYear(),
      mileage: "",
      engine: "",
      transmission: "",
      drive: "",
      body: "",
      color: "",
      condition: "",
      documents: "",
      history: "",
      inStock: true,
    }
  });

  function handleImagesChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = event.target.files;
    if (!files) return;

    const newFiles: File[] = [];
    const newPreviews: string[] = [];

    Array.from(files).forEach(async (file) => {
      if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: "Пожалуйста, загрузите изображения в формате JPG, PNG или WebP",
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

      try {
        const compressedBase64 = await compressImage(file);
        newFiles.push(file);
        newPreviews.push(compressedBase64);

        if (newPreviews.length === newFiles.length) {
          setPreviews(prev => [...prev, ...newPreviews]);
          form.setValue('uploadedImages', newFiles);
          form.setValue('images', [...(form.getValues('images') || []), ...newPreviews]);
        }
      } catch (error) {
        console.error('Error compressing image:', error);
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: "Не удалось обработать изображение",
        });
      }
    });
  }

  function resetForm() {
    form.reset({
      title: "",
      slug: "",
      description: "",
      price: 0,
      features: [] as string[],
      images: [] as string[],
      uploadedImages: [],
      order: cars.length,
      year: new Date().getFullYear(),
      mileage: "",
      engine: "",
      transmission: "",
      drive: "",
      body: "",
      color: "",
      condition: "",
      documents: "",
      history: "",
      inStock: true,
    });
    setPreviews([]);
    setEditingCar(null);
    setShowForm(false);
  }

  function handleEditCar(car: Car) {
    setEditingCar(car);
    form.reset({
      title: car.title,
      slug: car.slug,
      description: car.description,
      price: car.price,
      features: car.features || [] as string[],
      images: car.images || [] as string[],
      uploadedImages: [],
      order: car.order,
      year: car.year,
      mileage: car.mileage,
      engine: car.engine,
      transmission: car.transmission,
      drive: car.drive,
      body: car.body,
      color: car.color,
      condition: car.condition,
      documents: car.documents,
      history: car.history || "",
      inStock: car.inStock || false,
    });
    setPreviews(car.images || []);
    setShowForm(true);
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true);

      const submitData = {
        title: data.title,
        slug: data.slug,
        description: data.description,
        price: Number(data.price),
        year: Number(data.year),
        mileage: data.mileage,
        engine: data.engine,
        transmission: data.transmission,
        drive: data.drive,
        body: data.body,
        color: data.color,
        condition: data.condition,
        documents: data.documents,
        history: data.history || "",
        inStock: data.inStock || false,
        order: Number(data.order) || 0,
        features: Array.isArray(data.features) ? data.features : [],
        images: Array.isArray(data.images) ? data.images : []
      };

      const result = editingCar
        ? await updateCar(editingCar.id, submitData)
        : await createCar(submitData);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: editingCar ? "Автомобиль обновлен" : "Автомобиль добавлен",
      });

      resetForm();
      window.location.reload();
    } catch (error) {
      console.error("Failed to save car:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: error instanceof Error ? error.message : "Не удалось сохранить автомобиль",
      });
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete(id: number) {
    try {
      setIsLoading(true);
      const result = await deleteCar(id);

      if (result.error) {
        throw new Error(result.error);
      }

      toast({
        title: "Успешно!",
        description: "Автомобиль удален",
      });
      window.location.reload();
    } catch (error) {
      console.error("Failed to delete car:", error);
      toast({
        variant: "destructive",
        title: "Ошибка!",
        description: "Не удалось удалить автомобиль",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Управление автомобилями</h3>
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? 'Отменить' : 'Добавить автомобиль'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Название</Label>
              <Input
                id="title"
                {...form.register('title')}
                placeholder="Введите название автомобиля"
                disabled={isLoading}
              />
              {form.formState.errors.title && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.title.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="slug">Slug</Label>
              <Input
                id="slug"
                {...form.register('slug')}
                placeholder="введите-slug-автомобиля"
                disabled={isLoading}
              />
              {form.formState.errors.slug && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.slug.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="price">Цена</Label>
              <Input
                id="price"
                type="number"
                {...form.register('price')}
                placeholder="Введите цену"
                disabled={isLoading}
              />
              {form.formState.errors.price && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.price.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="year">Год выпуска</Label>
              <Input
                id="year"
                type="number"
                {...form.register('year')}
                placeholder="Введите год выпуска"
                disabled={isLoading}
              />
              {form.formState.errors.year && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.year.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="mileage">Пробег</Label>
              <Input
                id="mileage"
                {...form.register('mileage')}
                placeholder="Например: 50 000 км"
                disabled={isLoading}
              />
              {form.formState.errors.mileage && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.mileage.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="engine">Двигатель</Label>
              <Input
                id="engine"
                {...form.register('engine')}
                placeholder="Например: 2.0 л / 249 л.с. / Бензин"
                disabled={isLoading}
              />
              {form.formState.errors.engine && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.engine.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="transmission">КПП</Label>
              <Select
                value={form.watch('transmission')}
                onValueChange={(value) => form.setValue('transmission', value)}
                disabled={isLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите КПП" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Автоматическая">Автоматическая</SelectItem>
                  <SelectItem value="Механическая">Механическая</SelectItem>
                  <SelectItem value="Роботизированная">Роботизированная</SelectItem>
                  <SelectItem value="Вариатор">Вариатор</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.transmission && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.transmission.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="drive">Привод</Label>
              <Select
                value={form.watch('drive')}
                onValueChange={(value) => form.setValue('drive', value)}
                disabled={isLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите привод" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Передний">Передний</SelectItem>
                  <SelectItem value="Задний">Задний</SelectItem>
                  <SelectItem value="Полный">Полный</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.drive && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.drive.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="body">Тип кузова</Label>
              <Select
                value={form.watch('body')}
                onValueChange={(value) => form.setValue('body', value)}
                disabled={isLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите тип кузова" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Седан">Седан</SelectItem>
                  <SelectItem value="Хэтчбек">Хэтчбек</SelectItem>
                  <SelectItem value="Универсал">Универсал</SelectItem>
                  <SelectItem value="Внедорожник">Внедорожник</SelectItem>
                  <SelectItem value="Купе">Купе</SelectItem>
                  <SelectItem value="Кабриолет">Кабриолет</SelectItem>
                  <SelectItem value="Пикап">Пикап</SelectItem>
                  <SelectItem value="Минивэн">Минивэн</SelectItem>
                </SelectContent>
              </Select>
              {form.formState.errors.body && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.body.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="color">Цвет</Label>
              <Input
                id="color"
                {...form.register('color')}
                placeholder="Введите цвет"
                disabled={isLoading}
              />
              {form.formState.errors.color && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.color.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="condition">Состояние</Label>
              <Input
                id="condition"
                {...form.register('condition')}
                placeholder="Введите состояние"
                disabled={isLoading}
              />
              {form.formState.errors.condition && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.condition.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="documents">Документы</Label>
              <Input
                id="documents"
                {...form.register('documents')}
                placeholder="Информация о документах"
                disabled={isLoading}
              />
              {form.formState.errors.documents && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.documents.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="order">Порядок отображения</Label>
              <Input
                id="order"
                type="number"
                {...form.register('order')}
                placeholder="Порядок отображения"
                disabled={isLoading}
              />
              {form.formState.errors.order && (
                <p className="text-red-500 text-sm mt-1">
                  {form.formState.errors.order.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              {...form.register('description')}
              placeholder="Введите описание автомобиля"
              disabled={isLoading}
            />
            {form.formState.errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {form.formState.errors.description.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="history">История</Label>
            <Textarea
              id="history"
              {...form.register('history')}
              placeholder="Введите историю автомобиля"
              disabled={isLoading}
            />
          </div>

          <div>
            <Label htmlFor="features">Характеристики (каждая с новой строки)</Label>
            <Textarea
              id="features"
              {...form.register('features')}
              placeholder="Введите характеристики"
              disabled={isLoading}
              defaultValue={editingCar?.features?.join('\n') || ''}
            />
            {form.formState.errors.features && (
              <p className="text-red-500 text-sm mt-1">
                {form.formState.errors.features.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="images">Изображения</Label>
            <div className="space-y-4">
              <Input
                id="images"
                type="file"
                accept={ACCEPTED_IMAGE_TYPES.join(",")}
                disabled={isLoading}
                onChange={handleImagesChange}
                multiple
              />
              {previews.length > 0 && (
                <div className="grid grid-cols-3 gap-4 mt-4">
                  {previews.map((preview, index) => (
                    <div key={index} className="relative">
                      <Image
                        src={preview}
                        alt={`Preview ${index + 1}`}
                        width={200}
                        height={200}
                        className="rounded-md object-cover"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                        onClick={() => {
                          setPreviews(prev => prev.filter((_, i) => i !== index));
                          const currentImages = form.getValues('images') || [];
                          form.setValue('images', currentImages.filter((_, i) => i !== index));
                        }}
                      >
                        Удалить
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="inStock"
              checked={form.watch('inStock')}
              onCheckedChange={(checked) => form.setValue('inStock', checked)}
              disabled={isLoading}
            />
            <Label htmlFor="inStock">В наличии</Label>
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? 'Сохранение...' : (editingCar ? 'Сохранить изменения' : 'Добавить')}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {cars.map((car) => (
          <div key={car.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <p className="font-medium">{car.title}</p>
              <p className="text-sm text-gray-500">{car.price} ₽</p>
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => handleEditCar(car)}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => handleDelete(car.id)}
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
