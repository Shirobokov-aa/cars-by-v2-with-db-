"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import Link from "next/link"

export default function ContactButtons() {
  return (
    <div className="flex flex-wrap lg:flex-row flex-col gap-4">
      <Button variant="outline" className="h-12 px-6 text-base" asChild>
        <Link href="/rate-car">Форма на сайте</Link>
      </Button>
      <Button className="h-12 px-6 text-base bg-[#25D366] hover:bg-[#1ea952] flex items-center gap-2" asChild>
        <a href="https://wa.me/79084263333" target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-5 w-5" />
          Whats App
        </a>
      </Button>
      <Button className="h-12 px-6 text-base bg-[#229ED9] hover:bg-[#1c8abd] flex items-center gap-2" asChild>
        <a href="https://t.me/ibal13" target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-5 w-5" />
          Telegram
        </a>
      </Button>
    </div>
  )
}
