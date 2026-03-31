type PageItem = number | "...";

export const getEllipsisPages = (
  current: number,
  total: number
): PageItem[] => {
  const pages: PageItem[] = [];

  // Small number of pages → show all
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  // Always show first page
  pages.push(1);

  // Left ellipsis
  if (current > 4) {
    pages.push("...");
  }

  // Middle pages
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    // ✅ Prevent duplicates
    if (!pages.includes(i)) {
      pages.push(i);
    }
  }

  // Right ellipsis
  if (current < total - 3) {
    pages.push("...");
  }

  // Always show last page
  pages.push(total);

  return pages;
};