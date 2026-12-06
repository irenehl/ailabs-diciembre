-- Anonymous wishlist counts. One row per (list, item); no personal data.
create table if not exists wishlist_counts (
  list       text not null,
  item       text not null,
  count      integer not null default 0 check (count >= 0),
  updated_at timestamptz not null default now(),
  primary key (list, item)
);
