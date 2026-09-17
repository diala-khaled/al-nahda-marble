import { MapPin, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/siteData";

export default function MapSection() {
  return (
    <div className="overflow-hidden rounded-2xl border border-beige/50 bg-white/60 dark:bg-white/5">
      <div className="flex aspect-[16/9] items-center justify-center bg-beige/30">
        <MapPin className="h-10 w-10 text-gold" strokeWidth={1.5} />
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
