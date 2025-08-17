"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import Image from "next/image"
import { useToast } from "@/hooks/use-toast"

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { updateBuyoutOption } from "@/actions/inserts"
import type { buyoutOptions } from "@/db/schema"
import type { InferSelectModel } from "drizzle-orm"

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"]
const MAX_FILE_SIZE = 5000000 // 5MB

type BuyoutOption = InferSelectModel<typeof buyoutOptions>

const formSchema = z.object({
  title: z.string().min(1, "Обязательное поле"),
  description: z.string().min(1, "Обязательное поле"),
  slug: z.string().min(1, "Обязательное поле"),
  order: z.coerce.number().int().min(0),
  imageBase64: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

interface BuyoutOptionDetailsFormProps {
  option: BuyoutOption
}

export function BuyoutOptionDetailsForm({ option }: BuyoutOptionDetailsFormProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()
  const [preview, setPreview] = useState<string | undefined>(option.imageBase64 || undefined)

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: option.title,
      description: option.description,
      slug: option.slug,
      order: option.order,
      imageBase64: option.imageBase64,
    },
  })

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
      const base64String = reader.result as string
      setPreview(base64String)
      form.setValue("imageBase64", base64String)
    }
    reader.readAsDataURL(file)
  }

  async function onSubmit(data: FormData) {
    try {
      setIsLoading(true)
      await updateBuyoutOption(option.id, {
        title: data.title,
        slug: data.slug,
        description: data.description,
        order: data.order,
        imageBase64: data.imageBase64 || option.imageBase64 || undefined,
      })
      toast({
        title: "Успешно",
        description: "Данные варианта выкупа обновлены",
      })
    } catch (error) {
      console.error("Failed to save buyout option:", error)
      toast({
        title: "Ошибка",
        description: "Не удалось обновить данные варианта выкупа",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Заголовок</FormLabel>
              <FormControl>
                <Input {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Описание</FormLabel>
              <FormControl>
                <Textarea {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="slug"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL</FormLabel>
              <FormControl>
                <Input {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="order"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Порядок</FormLabel>
              <FormControl>
                <Input type="number" {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div>
          <FormLabel>Изображение</FormLabel>
          <Input
            type="file"
            accept={ACCEPTED_IMAGE_TYPES.join(",")}
            disabled={isLoading}
            onChange={handleImageChange}
          />
        </div>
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
        <Button type="submit" disabled={isLoading}>
          Сохранить
        </Button>
      </form>
    </Form>
  )
}

