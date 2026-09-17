import { MessageCircle, Phone } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/data/siteData";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal px-4 py-16 text-ivory md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-marble-veins" />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="font-arabic text-2xl font-bold md:text-3xl">
          نخدمكم في الرياض
        </h2>
        <p className="mt-4 font-arabic text-sm leading-relaxed text-ivory/75 md:text-base">
          تواصل معنا الآن عبر واتساب لطلب الخدمة أو الاستفسار عن جلي وتلميع
          الرخام والبلاط في {siteConfig.cityAr} – {siteConfig.districtAr}.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-arabic text-sm font-bold text-charcoal transition-transform duration-300 ease-smooth hover:scale-[1.03] md:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            احجز موعدك عبر واتساب
          </a>
          <a
            href={`tel:${siteConfig.phoneIntl}`}
            className="flex items-center justify-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 font-arabic text-sm font-bold text-ivory transition-colors duration-300 hover:border-gold hover:text-gold md:text-base"
          >
            <Phone className="h-4 w-4" />
            {siteConfig.phoneLocal}
          </a>
        </div>
      </div>
    </section>
  );
}
