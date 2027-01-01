export const ARTICLE_CATEGORIES = ["Strategy", "Reading & Writing", "Math & Desmos", "Study Plans"] as const;

/** The older long reads have subjects such as "Science"; the index groups them together. */
export const READING_PRACTICE = "Reading Practice";

export function articleGroup(category: string): string {
  return (ARTICLE_CATEGORIES as readonly string[]).includes(category) ? category : READING_PRACTICE;
}

export interface ArticleListItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  difficulty: string;
  reading_time_min: number;
}
