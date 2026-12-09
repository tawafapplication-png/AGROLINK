export type LegalSection = { title: string; body: string[] };
export type LegalDoc = { slug: string; title: string; updated: string; intro: string; sections: LegalSection[]; i18n?: string };
