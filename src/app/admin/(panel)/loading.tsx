import { AdminRouteSkeleton } from "@/features/admin/components/navigation/route-skeleton";
import { CONTENT_GROUPS, TEXT_SECTIONS } from "@/features/site-content/registry";

/**
 * One loading state for the whole panel. It picks the skeleton that matches the route
 * being opened (table, form, cards, dashboard…), so it is re-exported by each section
 * folder to also cover moves inside a section (list → edit).
 */
export default function Loading() {
  return <AdminRouteSkeleton textsCount={TEXT_SECTIONS.length} contentCount={CONTENT_GROUPS.length} />;
}
