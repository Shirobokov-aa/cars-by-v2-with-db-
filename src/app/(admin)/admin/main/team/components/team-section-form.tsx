"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "@/hooks/use-toast"
import { createTeamSection, updateTeamSection } from "@/actions/inserts"
import { Textarea } from "@/components/ui/textarea"

const formSchema = z.object({
  title: z.string().min(1, "Заголовок обязателен"),
  description: z.string().default(""),
})

type TeamSectionFormProps = {
  initialData?: {
    id: number
    title: string
    description?: string
  } | null
}

export function TeamSectionForm({ initialData }: TeamSectionFormProps) {
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title || "",
      description: initialData?.description || "",
    },
  })

  async function onSubmit(data: z.infer<typeof formSchema>) {
    try {
      setIsLoading(true)
      const result = initialData ? await updateTeamSection(initialData.id, data) : await createTeamSection(data)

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
        description: initialData ? "Секция команды обновлена" : "Секция команды создана",
      })
    } catch (error) {
      console.error("Failed to save team section:", error)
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
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="title">Заголовок секции</Label>
        <Input id="title" {...form.register("title")} placeholder="Введите заголовок секции" disabled={isLoading} />
        {form.formState.errors.title && (
          <p className="text-red-500 text-sm mt-1">{form.formState.errors.title.message}</p>
        )}
      </div>

      <div>
        <Label htmlFor="description">Описание секции</Label>
        <Textarea
          id="description"
          {...form.register("description")}
          placeholder="Введите описание секции (необязательно)"
          disabled={isLoading}
        />
        {form.formState.errors.description && (
          <p className="text-red-500 text-sm mt-1">{form.formState.errors.description.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isLoading}>
        {isLoading ? "Сохранение..." : initialData ? "Сохранить изменения" : "Создать"}
      </Button>
    </form>
  )
}

