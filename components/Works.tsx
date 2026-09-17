import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { worksGallery } from "@/data/siteData";
import MarbleVeinDivider from "./MarbleVeinDivider";

export default function Works() {
  return (
    <section className="bg-ivory px-4 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-arabic text-2xl font-bold text-charcoal md:text-3xl">
              أعمالنا
            </h2>
            <p className="mt-2 font-arabic text-sm text-charcoal/70 md:text-base">
              نماذج من أعمال جلي وتلميع الرخام والبلاط في الرياض
            </p>
          </div>
          <Link
            href="/works"
            className="flex items-center gap-2 font-arabic text-sm font-bold text-gold hover:underline"
          >
            عرض كل الأعمال
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {worksGallery.map((item) => (
            <div
              key={item.id}
              className="relative aspect-square overflow-hidden rounded-xl bg-beige/20"
            >
              <Image
                src={`/images/${item.image}`}
                alt={item.titleAr}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </div>
      <MarbleVeinDivider className="mt-16" />
    </section>
  );
}
