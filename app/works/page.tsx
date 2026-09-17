import type { Metadata } from "next";
import Image from "next/image";
import { worksGallery } from "@/data/siteData";

export const metadata: Metadata = {
  title: "أعمالنا - جلي وتلميع الرخام والبلاط في الرياض",
  description:
    "معرض أعمال مؤسسة النهضة لجلي الرخام: نماذج من مشاريع جلي وتلميع الرخام والبلاط والسيراميك والحجر في الرياض.",
  alternates: {
    canonical: "/works",
    languages: { "ar-SA": "/works", "en-SA": "/works", "x-default": "/works" },
  },
};

export default function WorksPage() {
  return (
    <div className="px-4 py-14 md:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-arabic text-3xl font-bold text-charcoal md:text-4xl">
            أعمالنا
          </h1>
          <p className="mt-4 font-arabic text-sm leading-relaxed text-charcoal/70 md:text-base">
            نماذج من أعمال جلي وتلميع الرخام والبلاط والسيراميك والحجر في
            الرياض
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {worksGallery.map((item) => (
            <figure
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-xl bg-beige/20"
            >
              <Image
                src={`/images/${item.image}`}
                alt={item.titleAr}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-charcoal/60 px-3 py-2 font-arabic text-xs text-ivory">
                {item.titleAr}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
