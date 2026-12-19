-- EMAS Nettoyage - Supabase Blog Engine & Media Storage Setup
-- Run this SQL inside your Supabase Dashboard -> SQL Editor

create extension if not exists pgcrypto;

-- 1. Blog Posts Table
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  h1 text not null,
  meta_title text not null default '',
  meta_description text not null default '',
  excerpt text not null default '',
  content text not null,
  category text not null default 'Conseils & Prix',
  author text not null default 'Équipe EMAS Nettoyage',
  cover_image text not null default '/3.webp',
  cover_alt text not null default '',
  inline_images jsonb not null default '[]'::jsonb,
  video_url text not null default '',
  video_poster text not null default '',
  youtube_url text not null default '',
  focus_keyword text not null default '',
  secondary_keywords jsonb not null default '[]'::jsonb,
  related_services jsonb not null default '[]'::jsonb,
  related_zones jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  status text not null default 'published' check (status in ('published', 'draft')),
  seo_score integer not null default 0 check (seo_score >= 0 and seo_score <= 100),
  word_count integer not null default 0,
  reading_time integer not null default 1,
  published_at timestamptz null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Performance Indexes for Slug Lookup, Listing & Sitemap Generation
create index if not exists idx_blog_posts_slug on public.blog_posts (slug);
create index if not exists idx_blog_posts_status_created on public.blog_posts (status, created_at desc);
create index if not exists idx_blog_posts_category on public.blog_posts (category);

-- Auto-update updated_at timestamp on edits
create or replace function public.set_blog_posts_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_blog_posts_updated_at on public.blog_posts;
create trigger trg_blog_posts_updated_at
  before update on public.blog_posts
  for each row
  execute function public.set_blog_posts_updated_at();

-- 3. Row-Level Security (Service Role bypasses RLS automatically; anon/public reads published only)
alter table public.blog_posts enable row level security;

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts
  for select
  to anon, authenticated
  using (status = 'published');

-- 4. Public Storage Bucket for Optimized WebP Photos & MP4/WebM Videos
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'blog-media',
  'blog-media',
  true,
  52428800,
  array['image/webp', 'image/jpeg', 'image/png', 'image/avif', 'image/svg+xml', 'video/mp4', 'video/webm']
)
on conflict (id) do update
set
  public = true,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public read access for blog-media" on storage.objects;
create policy "Public read access for blog-media"
  on storage.objects
  for select
  to public
  using (bucket_id = 'blog-media');

drop policy if exists "Service role manage blog-media" on storage.objects;
create policy "Service role manage blog-media"
  on storage.objects
  for all
  to service_role
  using (bucket_id = 'blog-media')
  with check (bucket_id = 'blog-media');
