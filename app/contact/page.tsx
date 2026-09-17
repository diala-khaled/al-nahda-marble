import type { Metadata } from "next";
import { MessageCircle, MapPin, Phone } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/data/siteData";
import MapSection from "@/components/MapSection";

export const metadata: Metadata = {
  title: "تواصل معنا - مؤسسة النهضة لجلي الرخام",
  description:
    "تواصل مع مؤسسة النهضة لجلي الرخام في الرياض – حي السويدي عبر واتساب أو الهاتف، أو زر موقعنا على خرائط Google.",
  alternates: {
    canonical: "/contact",
    languages: { "ar-SA": "/contact", "en-SA": "/contact", "x-default": "/contact" },
  },
};

export default function ContactPage() {
  return (
    <div className="px-4 py-14 md:py-20">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="font-arabic text-3xl font-bold text-charcoal md:text-4xl">
            تواصل معنا
          </h1>
          <p className="mt-4 font-arabic text-sm leading-relaxed text-charcoal/70 md:text-base">
            {siteConfig.nameAr} — {siteConfig.locationLineAr}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-center gap-5 rounded-2xl border border-beige/50 bg-white/60 p-6 md:p-8">
            <a
              href={buildWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-arabic text-sm font-bold text-charcoal transition-transform duration-300 ease-smooth hover:scale-[1.02]"
            >
              <MessageCircle className="h-5 w-5" />
              تواصل معنا عبر واتساب
            </a>
            <a
              href={`tel:${siteConfig.phoneIntl}`}
              className="flex items-center justify-center gap-2 rounded-full border border-charcoal/20 px-6 py-3.5 font-arabic text-sm font-bold text-charcoal transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              <Phone className="h-4 w-4" />
              {siteConfig.phoneLocal}
            </a>
            <div className="flex items-start gap-2 pt-2 font-arabic text-sm text-charcoal/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
              {siteConfig.locationLineAr}
            </div>
          </div>

          <MapSection />
        </div>
      </div>
    </div>
  );
}
