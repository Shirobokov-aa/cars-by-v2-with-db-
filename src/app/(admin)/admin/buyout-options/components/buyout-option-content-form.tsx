"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useToast } from "@/hooks/use-toast";

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { createBuyoutOptionContent, updateBuyoutOptionContent } from "@/actions/inserts";
import { buyoutOptions, buyoutOptionsContent, CONTENT_TYPES } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

type BuyoutOption = InferSelectModel<typeof buyoutOptions>;
type BuyoutOptionContent = InferSelectModel<typeof buyoutOptionsContent>;

const formSchema = z.object({
  type: z.enum(CONTENT_TYPES),
  content: z.string().min(1, "Обязательное поле"),
  style: z.string().optional(),
  order: z.coerce.number().int().min(0),
});

type FormData = z.infer<typeof formSchema>;

interface BuyoutOptionContentFormProps {
  option: BuyoutOption;
  content?: BuyoutOptionContent;
}

export function BuyoutOptionContentForm({ option, content }: BuyoutOptionContentFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      type: (content?.type as "title" | "paragraph" | "list") || "title",
      content: content?.content || "",
      style: content?.style || "",
      order: content?.order || 0,
    },
  });

  async function onSubmit(data: FormData) {
    try {
      setIsLoading(true);
      if (content) {
        await updateBuyoutOptionContent(content.id, {
          ...data,
        });
      } else {
        await createBuyoutOptionContent({
          optionId: option.id,
          ...data,
        });
      }
      toast({
        title: "Успешно",
        description: "Контент варианта выкупа сохранен",
      });
    } catch {
      toast({
        title: "Ошибка",
        description: "Не удалось сохранить контент варианта выкупа",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Тип</FormLabel>
              <FormControl>
                <select
                  {...field}
                  disabled={isLoading}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="title">Заголовок</option>
                  <option value="paragraph">Параграф</option>
                  <option value="list">Список</option>
                </select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Контент</FormLabel>
              <FormControl>
                <Textarea {...field} disabled={isLoading} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="style"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Стиль</FormLabel>
              <FormControl>
                <Select
                  value={field.value || '{"size":"normal","weight":"normal"}'}
                  onValueChange={field.onChange}
                  disabled={isLoading}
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
        <Button type="submit" disabled={isLoading}>
          {content ? "Сохранить" : "Добавить"}
        </Button>
      </form>
    </Form>
  );
}
