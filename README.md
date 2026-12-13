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
prisma/                 schema.prisma · migrations · seed.ts (المحتوى الأولي) · turso-migrate.ts
src/
├─ middleware.ts        حماية /admin بجلسة JWT
├─ app/
│  ├─ (site)/           صفحات الموقع العامة (Header/Footer)
│  ├─ admin/login       تسجيل الدخول
│  ├─ admin/(panel)/    لوحة الإدارة (products, categories, services, certificates,
│  │                    content/[group], texts/[section], legal/[slug], messages)
│  └─ uploads/[file]    عرض الملفات المرفوعة محلياً (في الإنتاج: Vercel Blob)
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

## النشر على Vercel (مجاناً)

قاعدة البيانات في الإنتاج هي **Turso** (نفس SQLite لكن مستضافة، خطتها المجانية بلا بطاقة)،
والملفات المرفوعة من لوحة الإدارة تُحفظ في **Vercel Blob** (ضمن خطة Vercel المجانية).
محلياً لا يتغيّر شيء: ملف `prisma/dev.db` ومجلد `uploads/`.

1. **Turso**: أنشئ حساباً على [turso.tech](https://turso.tech) ثم قاعدة بيانات (من الموقع أو بـ `turso db create agrolink`).
   انسخ رابطها (`libsql://...`) وأنشئ لها Token.
2. **Vercel**: استورد المستودع من GitHub. في *Settings → Environment Variables* أضف:
   | المتغير | القيمة |
   |---|---|
   | `TURSO_DATABASE_URL` | رابط قاعدة Turso (`libsql://...`) |
   | `TURSO_AUTH_TOKEN` | الـ Token |
   | `ADMIN_EMAIL` / `ADMIN_PASSWORD` | بيانات دخول الإدارة |
   | `SESSION_SECRET` | نص عشوائي 32+ حرفاً (`openssl rand -base64 32`) |
3. **Vercel Blob**: من تبويب *Storage* في المشروع أنشئ Blob store واربطه بالمشروع — يضيف `BLOB_READ_WRITE_TOKEN` تلقائياً.
4. أعد النشر (*Redeploy*).

عند كل نشر يشغّل Vercel أمر البناء (`npm run build`، أو `vercel-build` إن لم يُغيَّر أمر البناء)، وهو:
- يطبّق ملفات `prisma/migrations` الجديدة على Turso (`prisma/turso-migrate.ts`) — المطبّقة سابقاً تُتخطّى.
- يملأ المحتوى الأولي **فقط إذا كانت القاعدة فارغة** (أول نشر)، فلا يمسّ ما عدّلته من لوحة الإدارة.
- ثم يبني الموقع.

لتجهيز قاعدة Turso من جهازك بدلاً من ذلك: ضع `TURSO_DATABASE_URL` و`TURSO_AUTH_TOKEN` في `.env` ثم `npm run db:turso`.

البناء نفسه لا يتصل بقاعدة البيانات: كل الصفحات تُولَّد عند الطلب لأنها تعتمد على لغة الزائر.

### ملاحظات
- تعديل الجداول: `npm run db:migrate` محلياً ينشئ migration جديدة، وتُطبَّق على Turso تلقائياً في النشر التالي.
- الحد الأقصى لحجم الملف المرفوع ٤ ميجابايت (حد Vercel لحجم الطلب ٤٫٥ ميجابايت).
- خطة Vercel المجانية (Hobby) مخصّصة للاستخدام غير التجاري حسب شروطها.
- `SESSION_SECRET` يجب أن يكون عشوائياً وطويلاً (32+ حرفاً).
