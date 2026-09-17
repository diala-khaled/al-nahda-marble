"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "@/data/siteData";

type Props = {
  message?: string;
};

export default function WhatsAppButton({ message }: Props) {
  return (
    <a
      href={buildWhatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا عبر واتساب"
      className="fixed bottom-5 left-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 ease-smooth hover:scale-105 focus-visible:scale-105 md:h-16 md:w-16"
    >
      <MessageCircle className="h-7 w-7" strokeWidth={2} />
    </a>
  );
}
