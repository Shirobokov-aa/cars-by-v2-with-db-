"use client"

import type React from "react"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { useState, useRef } from "react"
import { X } from "lucide-react"

interface CarValuationDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function CarValuationDialog({ open, onOpenChange }: CarValuationDialogProps) {
  const [formData, setFormData] = useState({
    carDetails: "",
    phone: "",
    agreeToPolicy: false,
  })
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files)
      setSelectedFiles((prev) => [...prev, ...filesArray])
    }
  }

  const handleRemoveFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.agreeToPolicy) {
      alert("Необходимо согласиться с политикой конфиденциальности")
      return
    }
    // TODO: Добавить отправку данных на сервер
    onOpenChange(false)
  }

  const triggerFileInput = () => {
    fileInputRef.current?.click()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <button
          onClick={() => onOpenChange(false)}
          className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          <X className="h-4 w-4" />
          <span className="sr-only">Закрыть</span>
        </button>
        <DialogHeader>
          <DialogTitle>Узнать стоимость своего авто за 5 минут</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <label htmlFor="carDetails" className="text-sm font-medium">
              Марка, модель, год выпуска
            </label>
            <Input
              id="carDetails"
              value={formData.carDetails}
              onChange={(e) => setFormData({ ...formData, carDetails: e.target.value })}
              required
              placeholder="Например: Toyota Camry 2018"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium">
              Телефон
            </label>
            <Input
              id="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              placeholder="+7 (___) ___-__-__"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Фотографии автомобиля</label>
            <div className="flex flex-col gap-2">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
                multiple
              />
              <Button type="button" variant="outline" onClick={triggerFileInput} className="w-full">
                Выбрать файл
              </Button>
              {selectedFiles.length > 0 && (
                <div className="mt-2 space-y-2">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="flex items-center justify-between bg-muted p-2 rounded-md">
                      <span className="text-sm truncate max-w-[250px]">{file.name}</span>
                      <Button type="button" variant="ghost" size="sm" onClick={() => handleRemoveFile(index)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="agreeToPolicy"
              checked={formData.agreeToPolicy}
              onCheckedChange={(checked) => setFormData({ ...formData, agreeToPolicy: checked as boolean })}
              required
            />
            <label
              htmlFor="agreeToPolicy"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Я соглашаюсь с политикой конфиденциальности
            </label>
          </div>
          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Отмена
            </Button>
            <Button type="submit">Отправить заявку</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
