"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { deleteBuyoutOptionContent } from "@/actions/inserts";
import { buyoutOptions, buyoutOptionsContent } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";
import { BuyoutOptionContentForm } from "./buyout-option-content-form";

type BuyoutOption = InferSelectModel<typeof buyoutOptions>;
type BuyoutOptionContent = InferSelectModel<typeof buyoutOptionsContent>;

interface BuyoutOptionContentListProps {
  option: BuyoutOption & {
    content: BuyoutOptionContent[];
  };
}

export function BuyoutOptionContentList({ option }: BuyoutOptionContentListProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingContent, setEditingContent] = useState<BuyoutOptionContent | undefined>(undefined);
  const { toast } = useToast();

  async function handleDeleteContent(id: number) {
    try {
      setIsLoading(true);
      await deleteBuyoutOptionContent(id);
      toast({
        title: "Успешно",
        description: "Контент удален",
      });
    } catch {
      toast({
        title: "Ошибка",
        description: "Не удалось удалить контент",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Button
          onClick={() => {
            setShowForm(!showForm);
            setEditingContent(undefined);
          }}
          variant="outline"
        >
          {showForm ? "Отменить" : "Добавить блок"}
        </Button>
      </div>

      {showForm && <BuyoutOptionContentForm option={option} content={editingContent} />}

      <div className="space-y-2">
        {option.content.map((content) => (
          <div key={content.id} className="flex items-center justify-between p-4 bg-gray-50 rounded">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{content.type}</span>
                <span className="text-sm text-gray-500">#{content.order}</span>
              </div>
              <p className="text-sm text-gray-700 line-clamp-2">{content.content}</p>
              {content.style && <p className="text-sm text-gray-500">Стиль: {content.style}</p>}
            </div>
            <div className="flex gap-2">
              <Button
                onClick={() => {
                  setEditingContent(content);
                  setShowForm(true);
                }}
                variant="outline"
                size="sm"
                disabled={isLoading}
              >
                Редактировать
              </Button>
              <Button
                onClick={() => handleDeleteContent(content.id)}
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
