type Props = {
  className?: string;
};

// عنصر التوقيع البصري للموقع: خط يحاكي عروق الرخام الطبيعية
// يُستخدم كفاصل بين الأقسام بدلاً من الفواصل التقليدية
export default function MarbleVeinDivider({ className = "" }: Props) {
  return (
    <div className={`marble-vein-divider ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1200 28" preserveAspectRatio="none" fill="none">
        <path
          d="M0 14 C 150 4, 250 24, 400 12 S 650 2, 800 16 S 1050 6, 1200 14"
          stroke="#C6A15B"
          strokeWidth="1"
          strokeOpacity="0.55"
        />
        <path
          d="M0 18 C 200 26, 300 8, 500 18 S 750 26, 950 12 S 1100 20, 1200 10"
          stroke="#D8CDBB"
          strokeWidth="1"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
}
