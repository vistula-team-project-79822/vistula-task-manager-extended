-- Run this in the Supabase SQL Editor if the categories table already exists.
alter table public.categories
  add column if not exists color text not null default '#1f5f8b';
