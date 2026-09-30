import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
import { siteConfig, navLinks, services, buildWhatsappUrl } from "@/data/siteData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-beige/40 bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div>
          <h2 className="font-arabic text-lg font-bold">{siteConfig.nameAr}</h2>
          <p className="mt-1 font-latin text-xs tracking-wide text-beige">
            {siteConfig.nameEn}
          </p>
          <p className="mt-4 font-arabic text-sm leading-relaxed text-ivory/70">
            خدمات جلي وتلميع الرخام والبلاط والسيراميك والحجر والسلالم والأرضيات
            في الرياض، مع اهتمام بالتفاصيل وجودة التنفيذ.
          </p>
        </div>

        <div>
          <h3 className="font-arabic text-sm font-bold text-gold">الصفحات</h3>
          <ul className="mt-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-arabic text-sm text-ivory/75 transition-colors hover:text-gold"
                >
                  {link.labelAr}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-arabic text-sm font-bold text-gold">الخدمات</h3>
          <ul className="mt-4 space-y-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="font-arabic text-sm text-ivory/75 transition-colors hover:text-gold"
                >
                  {s.titleAr}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-arabic text-sm font-bold text-gold">تواصل معنا</h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-arabic text-sm text-ivory/75 transition-colors hover:text-gold"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                {siteConfig.phoneLocal}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-arabic text-sm text-ivory/75 transition-colors hover:text-gold"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                {siteConfig.locationLineAr}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 px-4 py-5">
        <p className="mx-auto max-w-6xl text-center font-arabic text-xs text-ivory/50">
          © {year} {siteConfig.nameAr}. جميع الحقوق محفوظة.
        </p>
        <p className="mx-auto mt-1 max-w-6xl text-center font-arabic text-[10px] text-ivory/30">
          إدارةأبوالحسن
        </p>
      </div>
    </footer>
  );
}
