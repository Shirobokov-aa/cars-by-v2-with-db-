"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

import { createBuyoutOption, updateBuyoutOption, deleteBuyoutOption } from "@/actions/inserts"
import type { buyoutOptions } from "@/db/schema"
import type { InferSelectModel } from "drizzle-orm"

type BuyoutOption = InferSelectModel<typeof buyoutOptions>

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
const MAX_FILE_SIZE = 5000000 // 5MB

const formSchema = z.object({
  title: z.string().min(1, "Название обязательно"),
  slug: z.string().min(1, "Slug обязателен"),
  description: z.string().min(1, "Описание обязательно"),
  order: z.number().int().min(0, "Порядок должен быть положительным числом"),
  imageBase64: z.string().optional(),
})

type FormValues = z.infer<typeof formSchema>

interface BuyoutOptionsFormProps {
  options: BuyoutOption[]
}

export function BuyoutOptionsForm({ options }: BuyoutOptionsFormProps) {
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [preview, setPreview] = useState<string | undefined>(undefined)
  const [editingOption, setEditingOption] = useState<BuyoutOption | null>(null)

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      slug: "",
      description: "",
      order: options.length,
    },
  })

  function resetForm() {
    form.reset({
      title: "",
      slug: "",
      description: "",
      order: options.length,
    })
    setPreview(undefined)
    setEditingOption(null)
    setShowForm(false)
  }

  function handleEditOption(option: BuyoutOption) {
    setEditingOption(option)
    form.reset({
      title: option.title,
      slug: option.slug,
      description: option.description,
      order: option.order,
    })
    if (option.imageBase64) {
      setPreview(option.imageBase64)
    }
    setShowForm(true)
  }

  function handleImageChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Пожалуйста, загрузите изображение в формате JPG, PNG или WebP",
      })
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Размер файла не должен превышать 5MB",
      })
      return
    }

    const reader = new FileReader()
    reader.onloadend = () => {
      setPreview(reader.result as string)
    }
    reader.readAsDataURL(file)
    // form.setValue("image", file); // No longer setting the file directly
  }

  async function onSubmit(data: FormValues) {
    try {
      setIsLoading(true)

      // Create the data object with the base64 image
      const submitData = {
        title: data.title,
        slug: data.slug,
        description: data.description,
        order: data.order,
        imageBase64: preview || undefined, // Ensure it's string | undefined, not null
      }

      const result = editingOption
        ? await updateBuyoutOption(editingOption.id, submitData)
        : await createBuyoutOption(submitData)

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error,
        })
        return
      }

      toast({
        title: "Успешно",
        description: editingOption ? "Вариант выкупа обновлен" : "Вариант выкупа создан",
      })
      resetForm()
    } catch (error) {
      console.error("Failed to save buyout option:", error)
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      })
    } finally {
      setIsLoading(false)
    }
  }

  async function handleDeleteOption(id: number) {
    try {
      setIsLoading(true)
      const result = await deleteBuyoutOption(id)

      if (result.error) {
        toast({
          variant: "destructive",
          title: "Ошибка",
          description: result.error,
        })
        return
      }

      toast({
        title: "Успешно",
        description: "Вариант выкупа удален",
      })
    } catch (error) {
      console.error("Failed to delete buyout option:", error)
      toast({
        variant: "destructive",
        title: "Ошибка",
        description: "Что-то пошло не так",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Button onClick={() => setShowForm(!showForm)} variant="outline">
          {showForm ? "Отменить" : "Добавить вариант"}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="title">Название</Label>
            <Input
              id="title"
              {...form.register("title")}
              placeholder="Введите название варианта"
              disabled={isLoading}
            />
            {form.formState.errors.title && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.title.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="slug">Slug</Label>
            <Input id="slug" {...form.register("slug")} placeholder="введите-slug-варианта" disabled={isLoading} />
            {form.formState.errors.slug && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.slug.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="description">Описание</Label>
            <Textarea
              id="description"
              {...form.register("description")}
              placeholder="Введите описание варианта"
              disabled={isLoading}
            />
            {form.formState.errors.description && (
              <p className="text-red-500 text-sm mt-1">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div>
            <Label htmlFor="image">Изображение</Label>
            <Input
              id="image"
              type="file"
              accept={ACCEPTED_IMAGE_TYPES.join(",")}
              disabled={isLoading}
              onChange={handleImageChange}
            />
            {preview && (
              <div className="mt-4">
                <Image
                  width={200}
                  height={200}
                  src={preview || "/placeholder.svg"}
                  alt="Preview"
                  className="max-w-[200px] h-auto rounded-md"
                />
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="order">Порядок отображения</Label>
            <Input
              id="order"
              type="number"
              {...form.register("order", { valueAsNumber: true })}
              placeholder="Порядок отображения"
              disabled={isLoading}
            />
          </div>

          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Сохранение..." : editingOption ? "Сохранить изменения" : "Создать"}
          </Button>
        </form>
      )}

      <div className="space-y-2">
        {options.map((option) => (
          <div key={option.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <h4 className="font-medium">{option.title}</h4>
              <p className="text-sm text-gray-500">{option.slug}</p>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/admin/buyout-options/${option.slug}`}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2"
              >
                Контент
              </Link>
              <Button onClick={() => handleEditOption(option)} variant="outline" size="sm" disabled={isLoading}>
                Редактировать
              </Button>
              <Button
                onClick={() => handleDeleteOption(option.id)}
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
  )
}

