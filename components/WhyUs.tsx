import { Check } from "lucide-react";
import Image from "next/image";
import { whyUsPoints, siteConfig } from "@/data/siteData";
import MarbleVeinDivider from "./MarbleVeinDivider";

export default function WhyUs() {
  return (
    <section className="bg-beige/25 px-4 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-arabic text-2xl font-bold text-charcoal md:text-3xl">
            لماذا مؤسسة النهضة؟
          </h2>
          <p className="mt-4 font-arabic text-sm leading-relaxed text-charcoal/70 md:text-base">
            {siteConfig.subTaglineAr}
          </p>

          <ul className="mt-7 space-y-4">
            {whyUsPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span className="font-arabic text-sm leading-relaxed text-charcoal/85 md:text-base">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-charcoal/5">
          <Image
            src="/images/marble-polishing.webp"
            alt="جلي وتلميع الرخام في الرياض - مؤسسة النهضة"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
      <MarbleVeinDivider className="mt-16" />
    </section>
  );
}
