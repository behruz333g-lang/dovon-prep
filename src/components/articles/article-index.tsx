"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  ARTICLE_CATEGORIES,
  articleGroup,
  READING_PRACTICE,
  type ArticleListItem,
} from "@/lib/articles/categories";

export function ArticleIndex({ articles }: { articles: ArticleListItem[] }) {
  const [group, setGroup] = React.useState<string | null>(null);
  const groups = [...ARTICLE_CATEGORIES, READING_PRACTICE]
    .map((name) => ({ name, items: articles.filter((a) => articleGroup(a.category) === name) }))
    .filter((g) => g.items.length > 0);
  const shown = group ? groups.filter((g) => g.name === group) : groups;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <header className="max-w-2xl">
        <h1 className="orbis-serif text-3xl font-semibold text-[#0B1B34] sm:text-4xl">Articles</h1>
        <p className="mt-2 text-[#475569]">
          Strategy guides for every part of the Digital SAT, plus long reads to build reading stamina. Select any
          passage to highlight it, add a note or save a word.
        </p>
      </header>

      {articles.length === 0 ? (
        <p className="rounded-xl border border-[#E2E8F0] bg-white p-10 text-center text-sm text-[#64748B]">
          Articles are being prepared. Please check back soon.
        </p>
      ) : (
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[{ name: null, count: articles.length }, ...groups.map((g) => ({ name: g.name, count: g.items.length }))].map(
            ({ name, count }) => (
              <Button
                key={name ?? "all"}
                type="button"
                variant={group === name ? "default" : "outline"}
                aria-pressed={group === name}
                onClick={() => setGroup(name)}
                className="h-11 rounded-full px-4 sm:h-9"
              >
                {name ?? "All"} ({count})
              </Button>
            ),
          )}
        </div>
      )}

      {shown.map(({ name, items }) => (
        <section key={name} aria-label={name}>
          <h2 className="orbis-serif text-xl font-semibold text-[#0B1B34]">{name}</h2>
          <ul className="mt-3 divide-y divide-[#E2E8F0] overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
            {items.map((article) => (
              <li key={article.id}>
                <ArticleRow article={article} />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function ArticleRow({ article }: { article: ArticleListItem }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="flex items-start gap-4 px-4 py-4 transition-colors hover:bg-[#F7F8FA] sm:px-5"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-semibold text-[#0B1B34]">{article.title}</span>
        {article.summary && (
          <span className="mt-1 block text-sm leading-6 text-[#475569]">{article.summary}</span>
        )}
        <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
          <span className="inline-flex items-center gap-1">
            <Clock aria-hidden className="size-3.5" />
            {article.reading_time_min} min read
          </span>
          <span className="capitalize">{article.difficulty}</span>
          {articleGroup(article.category) === READING_PRACTICE && <span>{article.category}</span>}
        </span>
      </span>
      <ChevronRight aria-hidden className="mt-0.5 size-5 shrink-0 text-[#94A3B8]" />
    </Link>
  );
}
