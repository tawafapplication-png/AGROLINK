export type Category = { id: number; slug: string; name: string; order: number; i18n?: string };
export type CategoryWithCount = Category & { count: number; cover: string };

export type Product = {
  id: number;
  slug: string;
  name: string;
  organic: boolean;
  /** منتجات التكامل الرأسي: إنتاج · معالجة · تصدير */
  core: boolean;
  published: boolean;
  summary: string;
  highlight: string;
  specs: [string, string][];
  moq: string;
  packaging: string;
  image: string;
  order: number;
  /** EN/TR translations (JSON), see shared/i18n/content */
  i18n: string;
  category: { id: number; slug: string; name: string };
};
