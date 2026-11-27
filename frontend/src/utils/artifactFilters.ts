/**
 * Shared dynamic category & defect filter helpers derived from artifact metadata.
 * Prevents hardcoded category/defect lists and silent cross-category fallbacks.
 */

export function formatCategoryLabel(category: string): string {
  if (category === 'metal_nut') return 'Metal Nut';
  return category
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function formatDefectLabel(defect: string): string {
  if (defect === 'good' || defect === 'nominal') return 'Nominal';
  return defect
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export interface FilterOption {
  value: string;
  label: string;
}

export function buildCategoryOptions<T extends { category: string }>(
  items: T[],
  options: { allLabel?: string; includeCounts?: boolean } = {}
): FilterOption[] {
  const { allLabel = 'All Categories', includeCounts = true } = options;
  const counts = items.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + 1;
    return acc;
  }, {});

  const categories = Object.keys(counts).sort();
  return [
    {
      value: 'all',
      label: includeCounts ? `${allLabel} (${items.length})` : allLabel,
    },
    ...categories.map((cat) => ({
      value: cat,
      label: includeCounts
        ? `${formatCategoryLabel(cat)} (${counts[cat]})`
        : formatCategoryLabel(cat),
    })),
  ];
}

export function buildDefectOptions<T extends { category: string; defect: string }>(
  items: T[],
  selectedCategory: string,
  allLabel = 'All'
): FilterOption[] {
  const scoped =
    selectedCategory === 'all'
      ? items
      : items.filter((item) => item.category === selectedCategory);

  const defects = Array.from(new Set(scoped.map((item) => item.defect))).sort();
  return [
    { value: 'all', label: allLabel },
    ...defects.map((defect) => ({
      value: defect,
      label: formatDefectLabel(defect),
    })),
  ];
}
