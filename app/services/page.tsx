import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { services, buildWhatsappUrl } from "@/data/siteData";
import MarbleVeinDivider from "@/components/MarbleVeinDivider";

export const metadata: Metadata = {
  title: "خدمات جلي وتلميع الرخام والبلاط في الرياض",
  description:
    "تعرف على خدمات مؤسسة النهضة لجلي الرخام: جلي وتلميع الرخام، تنظيف السيراميك والبورسلان، جلي واجهات الحجر، جلي السلالم، وتنظيف الأحواش والأرضيات في الرياض.",
  alternates: {
    canonical: "/services",
    languages: { "ar-SA": "/services", "en-SA": "/services", "x-default": "/services" },
  },
};

export default function ServicesPage() {
  return (
    <div className="px-4 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-arabic text-3xl font-bold text-charcoal md:text-4xl">
            خدمات جلي وتلميع الرخام والبلاط في الرياض
          </h1>
          <p className="mt-4 font-arabic text-sm leading-relaxed text-charcoal/70 md:text-base">
            نغطي خدمات جلي وتلميع الرخام والبلاط في {" "}
            <span className="font-semibold">الرياض – حي السويدي</span>، مع
            اهتمام بالتفاصيل في كل مشروع. تواصل معنا عبر واتساب لمعرفة
            التفاصيل المناسبة لحالتك.
          </p>
        </div>

        <MarbleVeinDivider className="my-10" />

        <div className="space-y-10">
          {services.map((service) => (
            <article
              key={service.slug}
              id={service.slug}
              className="scroll-mt-24 rounded-2xl border border-beige/50 bg-white/60 p-6 md:p-8"
            >
              <h2 className="font-arabic text-xl font-bold text-charcoal md:text-2xl">
                {service.titleAr}
              </h2>
              <p className="mt-3 font-arabic text-sm leading-relaxed text-charcoal/75 md:text-base">
                {service.longDescAr}
              </p>
              <a
                href={buildWhatsappUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 font-arabic text-sm font-bold text-ivory transition-colors duration-300 hover:bg-gold hover:text-charcoal"
              >
                <MessageCircle className="h-4 w-4" />
                اطلب الخدمة عبر واتساب
              </a>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
