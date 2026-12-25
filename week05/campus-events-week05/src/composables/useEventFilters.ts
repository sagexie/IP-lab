import { computed, ref, type Ref } from "vue";
import type { CampusEvent, Category } from "../types";

// Search and category filtering for a list of events, reusable by any page.
export function useEventFilters(events: Ref<CampusEvent[]>) {
  const search = ref("");
  const category = ref<Category | "all">("all");
  const visible = computed(() => {
    const q = search.value.trim().toLowerCase();
    return events.value.filter(e =>
      (category.value === "all" || e.category === category.value) &&
      (e.title.toLowerCase().includes(q) || e.location.toLowerCase().includes(q)));
  });
  return { search, category, visible };
}
