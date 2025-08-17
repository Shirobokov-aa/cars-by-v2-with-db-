"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { X, ChevronLeft, ChevronRight, Check, Minus } from 'lucide-react'
import { useCarousel } from "@/hooks/use-carousel"
import { useId } from "react"
import { toast } from "@/hooks/use-toast"
import Image from "next/image"

const formSchema = z.object({
  name: z.string().min(2, {
    message: "Имя должно состоять минимум из 2 символов.",
  }),
  price: z.string().regex(/^\$?[0-9]+(\.[0-9]{2})?$/, {
    message: "Пожалуйста, введите действительную цену (например, 100 000 или 10 0000,00 рублей).",
  }),
  description: z.string().min(10, {
    message: "Описание должно быть не менее 10 символов.",
  }),
  images: z.array(z.instanceof(File)).min(1, {
    message: "Пожалуйста, загрузите хотя бы одно изображение.",
  }),
  mainImage: z.number().min(0, {
    message: "Пожалуйста, выберите основное изображение.",
  }),
})
type CarFormProps = {
  initialData?: z.infer<typeof formSchema> | null;
};

export function CarForm({ initialData = null }: CarFormProps) {
  const [previewImages, setPreviewImages] = useState<string[]>([])
  const { currentIndex, next, prev, goTo } = useCarousel(previewImages)
  const id = useId()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      name: "",
      price: "",
      description: "",
      images: [],
      mainImage: 0,
    },
  })

  useEffect(() => {
    if (previewImages.length === 1) {
      form.setValue("mainImage", 0)
    }
  }, [previewImages, form])

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    toast({
      title: "You submitted the following values:",
      description: (
        <pre className="mt-2 w-[340px] rounded-md bg-zinc-950 p-4">
          <code className="text-white">{JSON.stringify(values, null, 2)}</code>
        </pre>
      ),
    })
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    form.setValue("images", files)
    setPreviewImages(files.map(file => URL.createObjectURL(file)))
  }

  const removeImage = (index: number) => {
    const newImages = form.getValues("images").filter((_, i) => i !== index)
    form.setValue("images", newImages)
    setPreviewImages(previewImages.filter((_, i) => i !== index))
    if (form.getValues("mainImage") === index) {
      form.setValue("mainImage", 0)
    }
  }

  return (
    <Form {...form} >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 ">
        {previewImages.length > 0 && (
          <div className="space-y-4 mb-8">
            <div className="relative aspect-video overflow-hidden rounded-lg max-w-md mx-auto">
              <Image
                src={previewImages[currentIndex] || "/placeholder.svg"}
                alt={`Preview ${currentIndex + 1}`}
                layout="fill"
                className="object-cover w-full h-full"
              />
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="absolute top-1/2 left-2 -translate-y-1/2"
                onClick={prev}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="absolute top-1/2 right-2 -translate-y-1/2"
                onClick={next}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex justify-center space-x-2">
              {previewImages.map((_, index) => (
                <Button
                  key={index}
                  type="button"
                  variant={index === currentIndex ? "default" : "outline"}
                  size="icon"
                  className="w-2 h-2 rounded-full p-0"
                  onClick={() => goTo(index)}
                >
                  <span className="sr-only">Go to image {index + 1}</span>
                </Button>
              ))}
            </div>
          </div>
        )}

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Марка</FormLabel>
              <FormControl>
                <Input placeholder="Tesla Model 3" {...field} />
              </FormControl>
              <FormDescription>
                Понлное наименование машины (Марка, модель)
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="price"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Цена</FormLabel>
              <FormControl>
                <Input placeholder="$41,190" {...field} />
              </FormControl>
              <FormDescription>
                 Цена
              </FormDescription>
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
                <Textarea
                  placeholder="Добавьте описание авто..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormDescription>
                Описание
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="images"
          render={({  }) => (
            <FormItem>
              <FormLabel>Изображение</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                />
              </FormControl>
              <FormDescription>
                Изображения
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        {previewImages.length > 0 && (
          <FormField
            control={form.control}
            name="mainImage"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Главное изображение</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={(value) => field.onChange(parseInt(value))}
                    defaultValue={field.value.toString()}
                    className="flex flex-wrap gap-4"
                  >
                    {previewImages.map((src, index) => (
                      <label key={`${id}-${index}`} className="cursor-pointer">
                        <RadioGroupItem
                          id={`${id}-${index}`}
                          value={index.toString()}
                          className="peer sr-only after:absolute after:inset-0"
                        />
                        <div className="relative">
                          <Image
                            src={src || "/placeholder.svg"}
                            alt={`Preview ${index + 1}`}
                            width={88}
                            height={70}
                            className="relative overflow-hidden rounded-lg border border-input shadow-sm shadow-black/5 outline-offset-2 transition-colors peer-[:focus-visible]:outline peer-[:focus-visible]:outline-2 peer-[:focus-visible]:outline-ring/70 peer-data-[disabled]:cursor-not-allowed peer-data-[state=checked]:border-ring peer-data-[state=checked]:bg-accent peer-data-[disabled]:opacity-50"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            className="absolute top-1 right-1 h-5 w-5"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                        <span className="group mt-2 flex items-center gap-1 peer-data-[state=unchecked]:text-muted-foreground/70">
                          <Check
                            size={16}
                            strokeWidth={2}
                            className="peer-data-[state=unchecked]:group-[]:hidden"
                            aria-hidden="true"
                          />
                          <Minus
                            size={16}
                            strokeWidth={2}
                            className="peer-data-[state=checked]:group-[]:hidden"
                            aria-hidden="true"
                          />
                          <span className="text-xs font-medium">Image {index + 1}</span>
                        </span>
                      </label>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormDescription>
                  Выберите одно изображение из списка
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <Button type="submit">Отправить</Button>
      </form>
    </Form>
  )
}

