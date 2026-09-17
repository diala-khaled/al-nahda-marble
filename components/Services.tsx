import { services } from "@/data/siteData";
import ServiceCard from "./ServiceCard";
import MarbleVeinDivider from "./MarbleVeinDivider";

export default function Services() {
  return (
    <section className="bg-ivory px-4 py-16 md:py-24" id="services">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-arabic text-2xl font-bold text-charcoal md:text-3xl">
            خدماتنا
          </h2>
          <p className="mt-3 font-arabic text-sm leading-relaxed text-charcoal/70 md:text-base">
            خدمات جلي وتلميع الرخام والبلاط في الرياض، تغطي الأرضيات والسلالم
            والواجهات الحجرية بعناية بالتفاصيل.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
      <MarbleVeinDivider className="mt-16" />
    </section>
  );
}
