import Image from "next/image";
import { MessageCircle, ArrowLeft } from "lucide-react";
import { siteConfig, buildWhatsappUrl } from "@/data/siteData";
import MarbleVeinDivider from "./MarbleVeinDivider";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-charcoal text-ivory">
      <Image
        src="/images/hero-marble.webp"
        alt="أرضية رخام فاخرة لامعة بعد الجلي والتلميع في الرياض"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/70 to-charcoal/90" />
      <div className="pointer-events-none absolute inset-0 bg-marble-veins" />
      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 py-20 text-center md:py-28">
        <span className="font-arabic text-xs tracking-[0.2em] text-gold md:text-sm">
          {siteConfig.cityAr} · {siteConfig.districtAr}
        </span>

        <h1 className="mt-5 max-w-3xl font-arabic text-3xl font-bold leading-tight text-ivory md:text-5xl">
          جلي وتلميع الرخام والبلاط في الرياض
        </h1>

        <p className="mt-6 max-w-2xl font-arabic text-base leading-relaxed text-ivory/80 md:text-lg">
          خدمات احترافية لجلي وتلميع الرخام والبلاط والسيراميك والحجر والسلالم
          والأرضيات في الرياض، مع اهتمام بالتفاصيل وجودة التنفيذ.
        </p>

        <p className="mt-6 font-arabic text-lg font-semibold text-gold md:text-xl">
          &ldquo;{siteConfig.taglineAr}&rdquo;
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <a
            href={buildWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-arabic text-sm font-bold text-charcoal transition-transform duration-300 ease-smooth hover:scale-[1.03] md:text-base"
          >
            <MessageCircle className="h-5 w-5" />
            تواصل معنا عبر واتساب
          </a>
          <a
            href="/services"
            className="flex items-center justify-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 font-arabic text-sm font-bold text-ivory transition-colors duration-300 hover:border-gold hover:text-gold md:text-base"
          >
            استعرض خدماتنا
            <ArrowLeft className="h-4 w-4" />
          </a>
        </div>
      </div>
      <MarbleVeinDivider className="bg-ivory/0" />
    </section>
  );
}
