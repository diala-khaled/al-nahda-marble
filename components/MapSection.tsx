import { ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/siteData";

export default function MapSection() {
  return (
    <div className="overflow-hidden rounded-2xl border border-beige/50 bg-white/60 dark:bg-white/5">
      <div className="aspect-[16/9] w-full">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3627.86055657697!2d46.6623576257977!3d24.594008155869947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f1b0c9cd37ad3%3A0x6cb26c429b7bb167!2z2KfZhNmG2YfYttipINmE2KzZhNmKINin2YTYsdiu2KfZhQ!5e0!3m2!1sar!2sca!4v1790737668817!5m2!1sar!2sca"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          title="موقع مؤسسة النهضة على خرائط جوجل"
        />
      </div>
      <div className="p-6">
        <h3 className="font-arabic text-base font-bold text-charcoal dark:text-ivory">
          موقعنا
        </h3>
        <p className="mt-1 font-arabic text-sm text-charcoal/70 dark:text-ivory/70">
          {siteConfig.locationLineAr}
        </p>
        <a
          href={siteConfig.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-charcoal px-5 py-2.5 font-arabic text-sm font-bold text-ivory transition-colors duration-300 hover:bg-gold hover:text-charcoal"
        >
          فتح الموقع على Google Maps
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}