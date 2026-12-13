/** `tel:` link for a displayed number such as "+966 50 711 5080". */
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

/** WhatsApp chat link (wa.me takes the number in international form, digits only). */
export const whatsappHref = (phone: string) => `https://wa.me/${phone.replace(/\D/g, "")}`;

/** The company's phone numbers that are filled in (the second one is optional). */
export const phonesOf = (t: Record<string, string>) => [t["contact.phone"], t["contact.phone2"]].filter((p): p is string => !!p?.trim());
