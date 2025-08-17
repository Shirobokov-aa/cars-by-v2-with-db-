"use client";
import { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CarEvaluationForm() {
  const [formData, setFormData] = useState({
    brand: "",
    model: "",
    year: "",
    phone: "",
  });
  const [phoneError, setPhoneError] = useState<string>("");
  const [previews, setPreviews] = useState<string[]>([]);

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^\+7-\d{3}-\d{3}-\d{2}-\d{2}$/;
    return phoneRegex.test(phone);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "phone") {
      // Очищаем ввод от всего кроме цифр
      const cleanedValue = value.replace(/\D/g, "");

      // Форматируем номер телефона в формат +7-999-999-99-99
      let formattedPhone = cleanedValue;
      if (cleanedValue.length > 0) {
        formattedPhone = "+7-";
        if (cleanedValue.length > 0) formattedPhone += cleanedValue.slice(1, 4);
        if (cleanedValue.length > 4) formattedPhone += "-" + cleanedValue.slice(4, 7);
        if (cleanedValue.length > 7) formattedPhone += "-" + cleanedValue.slice(7, 9);
        if (cleanedValue.length > 9) formattedPhone += "-" + cleanedValue.slice(9, 11);
      }

      setFormData({
        ...formData,
        [name]: formattedPhone,
      });

      if (cleanedValue.length === 11) {
        setPhoneError(validatePhone(formattedPhone) ? "" : "Неверный формат номера телефона");
      }
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validatePhone(formData.phone)) {
      setPhoneError("Пожалуйста, введите корректный номер телефона");
      return;
    }
    console.log(formData);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newPreviews: string[] = [];
      Array.from(files).forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          newPreviews.push(reader.result as string);
          setPreviews([...newPreviews]);
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleDeleteImage = (index: number) => {
    setPreviews(previews.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-[1440px] mx-auto lg:px-10 px-5">
      <div className="relative w-full bg-gradient-to-r from-[#141720] to-[#1E2028] rounded-xl p-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-white">Отправить</span>
            <span className="text-white"> авто на оценку</span>
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="brand" className="text-white">
                  Марка
                </Label>
                <Input
                  id="brand"
                  name="brand"
                  placeholder="Марка"
                  value={formData.brand}
                  onChange={handleChange}
                  className="bg-white/90"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="model" className="text-white">
                  Модель
                </Label>
                <Input
                  id="model"
                  name="model"
                  placeholder="Модель"
                  value={formData.model}
                  onChange={handleChange}
                  className="bg-white/90"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="year" className="text-white">
                  Год выпуска
                </Label>
                <Input
                  id="year"
                  name="year"
                  placeholder="Год выпуска"
                  value={formData.year}
                  onChange={handleChange}
                  className="bg-white/90"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-white">
                Телефон
              </Label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <span className="text-gray-500">🇷🇺</span>
                </div>
                <Input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Ваш телефон"
                  value={formData.phone}
                  onChange={handleChange}
                  className={`pl-10 bg-white/90 ${phoneError ? "border-red-500" : ""}`}
                />
              </div>
              {phoneError && <p className="text-red-500 text-sm mt-1">{phoneError}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="picture" className="text-white">
                Фотографии автомобиля
              </Label>
              <Input
                id="picture"
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="bg-white/90"
              />
              {previews.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {previews.map((preview, index) => (
                    <div key={index} className="relative aspect-square">
                      <Image src={preview} alt={`Preview ${index + 1}`} fill className="object-cover rounded-md" />
                      <button
                        type="button"
                        onClick={() => handleDeleteImage(index)}
                        className="absolute -top-2 -right-2 bg-red-500 rounded-full p-1 hover:bg-red-600 transition-colors"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="flex items-center gap-4 px-8 py-6 bg-white rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/80">
                <div>
                  <p className="font-medium text-lg text-[#023252]">Оценить авто</p>
                </div>
              </Button>
            </div>

            <p className="text-sm text-white">
              Нажимая на кнопку вы соглашаетесь с{" "}
              <a href="#" className="underline">
                политикой конфиденциальности
              </a>
            </p>
          </form>
        </div>

        <div className="absolute right-0 top-0 pointer-events-none p-8 hidden lg:block">
          <div className="flex flex-col items-end">
            <div className="flex items-center justify-center gap-4">
              <div className="bg-white/10 text-white px-[10px] py-[5px] rounded-[5px]">Выгодно</div>
              <div className="bg-white/10 text-white px-[10px] py-[5px] rounded-[5px]">Надежно</div>
              <div className="bg-white/10 text-white px-[10px] py-[5px] rounded-[5px]">Быстро</div>
            </div>
            <div>
              <div className="bg-white/10 text-white px-[10px] py-[5px] rounded-[5px] w-fit mt-4">
                Лучшее предложение
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
