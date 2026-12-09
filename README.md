# Agro Export Site — Next.js 15 + Admin (Feature-Based)

## التشغيل لأول مرة
```bash
npm install            # يولّد Prisma Client تلقائياً
cp .env.example .env   # ثم عدّل ADMIN_EMAIL / ADMIN_PASSWORD / SESSION_SECRET
npm run db:setup       # ينشئ قاعدة البيانات ويملؤها بالمحتوى الأولي
npm run dev            # http://localhost:3000  — الإدارة: /admin
```

## الهيكلية
```
prisma/                 schema.prisma · migrations · seed.ts (المحتوى الأولي)
src/
├─ middleware.ts        حماية /admin بجلسة JWT
├─ app/
│  ├─ (site)/           صفحات الموقع العامة (Header/Footer)
│  ├─ admin/login       تسجيل الدخول
│  ├─ admin/(panel)/    لوحة الإدارة (products, categories, services, certificates,
│  │                    content/[group], texts/[section], legal/[slug], messages)
│  └─ uploads/[file]    عرض الملفات المرفوعة
├─ features/
│  ├─ <feature>/
│  │  ├─ components/    مكونات العرض في الموقع
│  │  ├─ server/        queries.ts — قراءة البيانات من قاعدة البيانات
│  │  ├─ admin/         actions.ts (Server Actions للإضافة/التعديل/الحذف) + نماذج الإدارة
│  │  └─ types.ts
│  ├─ products · services · certificates · legal · contact · about · home · organic · layout
│  ├─ site-content/     registry.ts: كل نصوص الصفحات + مجموعات القوائم القابلة للتعديل
│  ├─ auth/             الجلسة وتسجيل الدخول
│  └─ admin/            هيكل اللوحة + أدوات النماذج (admin/form) + رفع الملفات
└─ shared/              db (Prisma) · ui · AppImage · DynamicIcon · revalidate
```

## ما يُدار من لوحة الإدارة
| القسم | المحتوى |
|---|---|
| المنتجات | إضافة/تعديل/حذف، الصورة، المواصفات، عضوي/أساسي/منشور، الترتيب |
| الفئات | إضافة/تعديل/حذف (لا تُحذف فئة فيها منتجات) |
| الخدمات | العنوان، الوصف، النقاط، الأيقونة، الصورة |
| الشهادات | الرمز، الرقم، الصلاحية، ملف PDF |
| القوائم والأقسام | الإحصائيات، مراحل العمل، لماذا نحن، الأسواق، القيم، التاريخ، Incoterms، خطوات العمل، نظام الجودة، العضوي |
| نصوص الصفحات | كل عناوين وأوصاف وصور الهيرو لكل صفحة |
| إعدادات الموقع | اسم الشركة، الهاتف، البريد، العنوان، روابط التواصل والكتالوج |
| الصفحات القانونية | سياسة الخصوصية وشروط الاستخدام |
| الرسائل | رسائل نموذج التواصل (قراءة/حذف) |

كل حفظ يعيد توليد صفحات الموقع فوراً (`revalidatePath`).

## ملاحظات للإنتاج
- SQLite مناسب لخادم واحد. للتبديل إلى PostgreSQL: غيّر `provider` و`DATABASE_URL` ثم `prisma migrate dev`.
- الملفات المرفوعة تُحفظ في `uploads/` على القرص — تحتاج استضافة بقرص دائم (VPS/Docker)، وليست مناسبة لـ Vercel كما هي.
- `SESSION_SECRET` يجب أن يكون عشوائياً وطويلاً (32+ حرفاً).
