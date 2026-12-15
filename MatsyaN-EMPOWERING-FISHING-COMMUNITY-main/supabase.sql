-- Run once in Supabase: SQL Editor > New query > paste > Run.
create table public.pledges (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 40),
  campaign text not null check (campaign in ('Emergency Relief Fund', 'New Fishing Boat for Community', 'Fishing Skills Training Program')),
  amount numeric not null check (amount > 0 and amount <= 100000),
  created_at timestamptz not null default now()
);
create table public.products (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 60),
  seller text not null check (char_length(seller) between 1 and 40),
  price numeric not null check (price > 0 and price <= 100000),
  cat text not null check (cat in ('Fresh Fish', 'Frozen', 'Processed', 'Equipment', 'Bait')),
  created_at timestamptz not null default now()
);
create table public.orders (
  id bigint generated always as identity primary key,
  product text not null check (char_length(product) between 1 and 60),
  amount numeric not null check (amount > 0 and amount <= 100000),
  created_at timestamptz not null default now()
);

-- Visitors may read and add rows. They cannot edit or delete them.
alter table public.pledges enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
create policy "read" on public.pledges for select to anon using (true);
create policy "add" on public.pledges for insert to anon with check (true);
create policy "read" on public.products for select to anon using (true);
create policy "add" on public.products for insert to anon with check (true);
create policy "read" on public.orders for select to anon using (true);
create policy "add" on public.orders for insert to anon with check (true);
grant select, insert on public.pledges, public.products, public.orders to anon;

-- Delivery details for marketplace orders.
create table public.deliveries (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 40),
  phone text not null check (phone ~ '^[0-9]{10}$'),
  address text not null check (char_length(address) between 5 and 200),
  payment text not null check (char_length(payment) between 1 and 30),
  items text not null check (char_length(items) between 1 and 2000),
  total numeric not null check (total > 0),
  created_at timestamptz not null default now()
);
-- Visitors can add delivery details but cannot read them. View them in the Supabase Table Editor.
alter table public.deliveries enable row level security;
create policy "add" on public.deliveries for insert to anon with check (true);
grant insert on public.deliveries to anon;
