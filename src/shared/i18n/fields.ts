// Which columns of each model are translated (stored in its `i18n` JSON for EN/TR).
// JSON-list columns (specs, details, sections) are stored as JSON strings.
export const I18N_FIELDS = {
  category: ["name"],
  product: ["name", "summary", "highlight", "specs", "moq", "packaging"],
  service: ["title", "summary", "longText", "details"],
  certificate: ["title", "validUntil", "scope", "description"],
  contentItem: ["title", "text", "extra"],
  legalDoc: ["title", "updated", "intro", "sections"],
} as const;
