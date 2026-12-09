import "server-only";
import { revalidatePath } from "next/cache";

/** يعيد توليد كل صفحات الموقع بعد أي تعديل من لوحة الإدارة */
export function revalidateSite() {
  revalidatePath("/", "layout");
}
