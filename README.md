# موقع مؤسسة النهضة لجلي الرخام

موقع Landing Page مبني بـ Next.js 15 (App Router) + TypeScript + Tailwind CSS.

## التشغيل

1. تأكد أن Node.js مثبت لديك (الإصدار 18 أو أحدث). تحقق بكتابة:
   ```bash
   node -v
   ```
2. داخل مجلد المشروع، ثبّت الحزم:
   ```bash
   npm install
   ```
3. شغّل بيئة التطوير:
   ```bash
   npm run dev
   ```
4. افتح المتصفح على:
   ```text
   http://localhost:3000
   ```

لا يحتاج المشروع إلى قاعدة بيانات أو مفاتيح API أو إعدادات إضافية.

## التعديل على المحتوى

كل ما تحتاج تعديله (اسم المؤسسة، رقم واتساب، رابط خرائط Google، الخدمات
والنصوص) موجود في ملف واحد:

```text
data/siteData.ts
```

## إضافة الصور الحقيقية

ضع الصور داخل:

```text
public/images/
```

بنفس الأسماء الموضحة في `public/images/README.md`، ثم استبدل عناصر
الـ Placeholder في المكونات المذكورة هناك بمكوّن `next/image`.

## البناء للنشر (Production)

```bash
npm run build
npm run start
```

## هيكل المشروع

```text
app/            الصفحات (Next.js App Router)
components/     المكونات القابلة لإعادة الاستخدام
data/siteData.ts   كل بيانات ونصوص الموقع في مكان واحد
public/images/  الصور
```
