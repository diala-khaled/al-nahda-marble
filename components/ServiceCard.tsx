import { Sparkles, LayoutGrid, Building2, MoveVertical, PaintBucket, MessageCircle } from "lucide-react";
import type { Service } from "@/data/siteData";
import { buildWhatsappUrl } from "@/data/siteData";

const icons = {
  Sparkles,
  LayoutGrid,
  Building2,
  MoveVertical,
  PaintBucket,
};

type Props = {
  service: Service;
  headingLevel?: "h2" | "h3";
};

export default function ServiceCard({ service, headingLevel = "h3" }: Props) {
  const Icon = icons[service.iconName];
  const Heading = headingLevel;

  return (
    <div
      id={service.slug}
      className="flex flex-col rounded-2xl border border-beige/50 bg-white/60 p-6 transition-shadow duration-300 hover:shadow-lg dark:bg-white/5"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold">
        <Icon className="h-6 w-6" strokeWidth={1.75} />
      </div>
      <Heading className="mt-4 font-arabic text-lg font-bold text-charcoal dark:text-ivory">
        {service.titleAr}
      </Heading>
      <p className="mt-2 flex-1 font-arabic text-sm leading-relaxed text-charcoal/70 dark:text-ivory/70">
        {service.shortDescAr}
      </p>
      <a
        href={buildWhatsappUrl(service.whatsappMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-charcoal px-4 py-2 font-arabic text-xs font-bold text-ivory transition-colors duration-300 hover:bg-gold hover:text-charcoal"
      >
        <MessageCircle className="h-4 w-4" />
        اسألنا عن الخدمة
      </a>
    </div>
  );
}
