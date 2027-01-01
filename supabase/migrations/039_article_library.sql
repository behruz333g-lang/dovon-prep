-- Articles get their own address, made from the title, and a summary for the index.
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS summary text NOT NULL DEFAULT '';
ALTER TABLE public.articles ADD COLUMN IF NOT EXISTS slug text NOT NULL GENERATED ALWAYS AS (
  trim(both '-' from regexp_replace(lower(replace(title, '''', '')), '[^a-z0-9]+', '-', 'g'))
) STORED;

CREATE UNIQUE INDEX IF NOT EXISTS idx_articles_slug ON public.articles(slug);

ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
