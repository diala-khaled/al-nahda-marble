// ============================================================================
// ملف البيانات المركزي — عدّل هنا فقط
// كل النصوص، أرقام التواصل، الخدمات، وروابط الموقع موجودة في هذا الملف
// ============================================================================

export const siteConfig = {
  nameAr: "مؤسسة النهضة لجلي الرخام",
  nameEn: "Al-Nahda Marble Polishing",
  taglineAr: "أيدٍ سورية... خبرة تُرى في كل لمعة",
  subTaglineAr: "لسنا الوحيدين، لكننا نضع الجودة أولاً",
  cityAr: "الرياض",
  districtAr: "حي السويدي",
  countryAr: "المملكة العربية السعودية",
  locationLineAr: "الرياض – حي السويدي – المملكة العربية السعودية",

  // رقم الهاتف كما هو محليًا، وبالصيغة الدولية لروابط واتساب
  phoneLocal: "0532643851",
  phoneIntl: "+966532643851", // بدون رموز أو مسافات لاستخدامه في روابط wa.me
  whatsappNumber: "966532643851", // يُستخدم مباشرة في رابط wa.me

  googleMapsUrl: "https://maps.app.goo.gl/cdk8UAin4yFbrJH8A?g_st=atm",

  // عدّل هذا الرابط عند نشر الموقع فعليًا (يُستخدم في Metadata وStructured Data)
siteUrl: "https://al-nahda-marble-bwzw.vercel.app",
  defaultWhatsappMessage:
    "السلام عليكم، أريد الاستفسار عن خدمات جلي وتلميع الرخام.",
};

export type Service = {
  slug: string;
  titleAr: string;
  shortDescAr: string;
  longDescAr: string;
  iconName: "Sparkles" | "LayoutGrid" | "Building2" | "MoveVertical" | "PaintBucket";
  imageFileName: string;
  whatsappMessage: string;
};

export const services: Service[] = [
  {
    slug: "marble-polishing",
    titleAr: "جلي وتلميع الرخام في الرياض",
    shortDescAr:
      "جلي وتلميع احترافي للرخام بمواد إيطالية، لإعادة اللمعان الطبيعي للأرضيات والسلالم في منزلك أو منشأتك.",
    longDescAr:
      "نقدّم خدمة جلي وتلميع الرخام في الرياض باستخدام مواد إيطالية مخصصة لجلي الرخام، مع اهتمام بالتفاصيل في كل مرحلة من مراحل التنفيذ. الخدمة مناسبة لأرضيات المنازل، الفلل، والمداخل التي فقدت لمعانها الطبيعي بفعل الاستخدام اليومي أو التنظيف غير المناسب.",
    iconName: "Sparkles",
    imageFileName: "marble-polishing.webp",
    whatsappMessage: "السلام عليكم، أريد الاستفسار عن خدمة جلي وتلميع الرخام.",
  },
  {
    slug: "ceramic-porcelain",
    titleAr: "تنظيف وتلميع السيراميك والبورسلان في الرياض",
    shortDescAr:
      "تنظيف عميق وتلميع للسيراميك والبورسلان يعيد للأرضيات مظهرها النظيف واللامع.",
    longDescAr:
      "نوفر خدمة تنظيف وتلميع السيراميك والبورسلان في الرياض، مع التعامل بعناية مع اختلاف أنواع البلاط وطبيعة كل سطح، للوصول إلى نتيجة نظيفة ولامعة دون الإضرار بالمادة.",
    iconName: "LayoutGrid",
    imageFileName: "ceramic-polishing.webp",
    whatsappMessage:
      "السلام عليكم، أريد الاستفسار عن خدمة تنظيف وتلميع السيراميك والبورسلان.",
  },
  {
    slug: "stone-facade",
    titleAr: "جلي واجهات الحجر والعزل من الرطوبة",
    shortDescAr:
      "جلي لواجهات الحجر مع خدمات عزل من الرطوبة، للحفاظ على مظهر الواجهة ومتانتها.",
    longDescAr:
      "نقدّم خدمة جلي واجهات الحجر في الرياض إلى جانب أعمال العزل من الرطوبة، بما يساعد في الحفاظ على مظهر الواجهة الخارجية على المدى الطويل. يتم تقييم كل واجهة بحسب حالتها قبل بدء العمل.",
    iconName: "Building2",
    imageFileName: "stone-facade.webp",
    whatsappMessage:
      "السلام عليكم، أريد الاستفسار عن خدمة جلي واجهات الحجر والعزل من الرطوبة.",
  },
  {
    slug: "stairs-polishing",
    titleAr: "جلي وتلميع السلالم",
    shortDescAr:
      "جلي وتلميع دقيق لسلالم الرخام والبلاط، مع اهتمام خاص بحواف الدرج وسلامة الاستخدام اليومي.",
    longDescAr:
      "تحتاج السلالم إلى عناية خاصة أثناء الجلي والتلميع لضمان نتيجة متساوية وآمنة. نقدّم خدمة جلي وتلميع السلالم في الرياض بأسلوب يراعي طبيعة الدرج ومواد التشطيب المستخدمة فيه.",
    iconName: "MoveVertical",
    imageFileName: "stairs-polishing.webp",
    whatsappMessage: "السلام عليكم، أريد الاستفسار عن خدمة جلي وتلميع السلالم.",
  },
  {
    slug: "floors-yards",
    titleAr: "تنظيف وتلميع الأحواش والأرضيات في الرياض",
    shortDescAr:
      "تنظيف وتلميع شامل للأحواش والأرضيات الخارجية والداخلية في الرياض.",
    longDescAr:
      "نغطي خدمات تنظيف وتلميع الأحواش والأرضيات في الرياض، سواء كانت مساحات خارجية معرضة للأتربة والعوامل الجوية، أو أرضيات داخلية تحتاج إلى تجديد دوري في مظهرها.",
    iconName: "PaintBucket",
    imageFileName: "floor-cleaning.webp",
    whatsappMessage:
      "السلام عليكم، أريد الاستفسار عن خدمة تنظيف وتلميع الأحواش والأرضيات.",
  },
];

export const whyUsPoints = [
  "عناية بالتفاصيل في كل مرحلة من مراحل التنفيذ",
  "اهتمام بجودة التنفيذ وليس فقط سرعة الإنجاز",
  "استخدام مواد إيطالية في جلي وتلميع الرخام",
  "خدمات متعددة تغطي الرخام والبلاط والحجر والأرضيات",
  "تواصل مباشر وسهل عبر واتساب",
  "خدمة داخل مدينة الرياض",
];

export const navLinks = [
  { labelAr: "الرئيسية", href: "/" },
  { labelAr: "الخدمات", href: "/services" },
  { labelAr: "أعمالنا", href: "/works" },
  { labelAr: "تواصل معنا", href: "/contact" },
];

// معرض الأعمال — استبدل أسماء الملفات بصور حقيقية داخل public/images
export const worksGallery = [
  { id: 1, titleAr: "جلي وتلميع رخام في الرياض", image: "work-1.webp" },
  { id: 2, titleAr: "تلميع أرضيات الرخام", image: "work-2.webp" },
  { id: 3, titleAr: "تنظيف وتلميع السيراميك", image: "work-3.webp" },
  { id: 4, titleAr: "جلي وتلميع الرخام في صالة منزل", image: "work-4.webp" },
  { id: 5, titleAr: "تلميع أرضية رخام في مدخل فيلا", image: "work-5.webp" },
  { id: 6, titleAr: "جلي وتلميع سلالم الرخام", image: "work-6.webp" },
  { id: 7, titleAr: "تنظيف وتلميع البورسلان", image: "work-7.webp" },
  { id: 8, titleAr: "جلي واجهات الحجر في الرياض", image: "work-8.webp" },
  { id: 9, titleAr: "تنظيف وتلميع الأحواش والأرضيات", image: "work-9.webp" },
];

export const seoKeywords = [
  "جلي الرخام في الرياض",
  "تلميع الرخام في الرياض",
  "جلي وتلميع البلاط في الرياض",
  "جلي البلاط بالرياض",
  "تلميع البلاط بالرياض",
  "تنظيف وتلميع السيراميك",
  "تنظيف وتلميع البورسلان",
  "جلي واجهات الحجر",
  "عزل واجهات الحجر من الرطوبة",
  "جلي وتلميع السلالم",
  "تنظيف وتلميع الأحواش",
  "تنظيف وتلميع الأرضيات في الرياض",
  "جلي الرخام حي السويدي",
  "جلي وتلميع الأرضيات في الرياض",
];

export function buildWhatsappUrl(message?: string): string {
  const text = encodeURIComponent(message ?? siteConfig.defaultWhatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}
