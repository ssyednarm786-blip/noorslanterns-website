-- Noor's Lanterns database (Supabase / Postgres 15 or newer).
--
-- NOT USED YET. The site keeps progress in the browser. Run this file, then seed.sql, in the
-- Supabase SQL editor when you are ready for parent accounts. Read docs/data.md first.
--
-- The rules that matter:
--   * Only a parent has a login. A child is an "explorer" with a made-up two-word name.
--   * A family can only see its own rows.
--   * Nobody can write gems, finished quests, bought items or paid plans directly. Quests and
--     purchases go through the functions below; paid plans are written by your payment webhook.

-- ---------------------------------------------------------------- the family and its children

create table public.families (
  id                  uuid primary key references auth.users (id) on delete cascade,
  consent_at          timestamptz,  -- when verifiable parental consent was recorded (server only)
  consent_method      text,
  pin_hash            text,
  daily_limit_minutes int default 45 check (daily_limit_minutes between 5 and 600),  -- null = no limit
  created_at          timestamptz not null default now()
);

create table public.explorers (
  id            uuid primary key default gen_random_uuid(),
  family_id     uuid not null references public.families (id) on delete cascade,
  first_word    text not null check (first_word in ('Brave', 'Kind', 'Patient', 'Gentle', 'Curious', 'Cheerful', 'Honest', 'Thankful')),
  second_word   text not null check (second_word in ('Falcon', 'Gazelle', 'Camel', 'Hoopoe', 'Star', 'Palm', 'Crescent', 'Lantern')),
  look          jsonb not null default '{"skin":"#c98f5f","outfit":"teal","head":"kufi-plain","cloak":"cloak-none","lantern":"lantern-brass","pet":"pet-none","mount":"mount-none"}',
  gems_balance  int not null default 0 check (gems_balance >= 0),
  gems_lifetime int not null default 0 check (gems_lifetime >= gems_balance),
  created_at    timestamptz not null default now()
);
create index on public.explorers (family_id);

-- ---------------------------------------------------------------- the catalogue (from seed.sql)

create table public.games (
  slug  text primary key,
  title text not null
);

create table public.quests (
  game_slug text not null references public.games (slug) on delete cascade,
  id        text not null,
  name      text not null,
  gems      int  not null check (gems between 0 and 100),
  learns    text not null,
  skill     text not null,
  primary key (game_slug, id)
);

create table public.items (
  id    text primary key,
  slot  text not null check (slot in ('head', 'cloak', 'lantern', 'pet', 'mount')),
  name  text not null,
  price int  not null check (price >= 0)
);

-- ---------------------------------------------------------------- progress, shared by every game

create table public.quest_completions (
  explorer_id  uuid not null references public.explorers (id) on delete cascade,
  game_slug    text not null,
  quest_id     text not null,
  completed_at timestamptz not null default now(),
  primary key (explorer_id, game_slug, quest_id),  -- this is what makes a quest pay only once
  foreign key (game_slug, quest_id) references public.quests (game_slug, id)
);

create table public.explorer_items (
  explorer_id uuid not null references public.explorers (id) on delete cascade,
  item_id     text not null references public.items (id),
  bought_at   timestamptz not null default now(),
  primary key (explorer_id, item_id)
);

-- Every gem earned or spent. If a balance ever looks wrong, this shows why.
create table public.gem_ledger (
  id          bigint generated always as identity primary key,
  explorer_id uuid not null references public.explorers (id) on delete cascade,
  change      int  not null check (change <> 0),
  reason      text not null,  -- 'quest:kanzquest/first-trickle' or 'item:turban'
  created_at  timestamptz not null default now()
);
create index on public.gem_ledger (explorer_id);

create table public.play_days (
  explorer_id uuid not null references public.explorers (id) on delete cascade,
  day         date not null,
  seconds     int  not null default 0 check (seconds between 0 and 86400),
  primary key (explorer_id, day)
);

-- One save per game, for games that want to follow a child to another device.
create table public.game_saves (
  explorer_id uuid not null references public.explorers (id) on delete cascade,
  game_slug   text not null references public.games (slug),
  data        jsonb not null check (octet_length(data::text) < 262144),
  updated_at  timestamptz not null default now(),
  primary key (explorer_id, game_slug)
);

-- What a family has paid for. Written only by the payment webhook.
create table public.entitlements (
  family_id   uuid not null references public.families (id) on delete cascade,
  kind        text not null check (kind in ('story', 'pass')),
  source      text not null,  -- 'stripe', 'apple', 'google', 'gift'
  external_id text,
  expires_at  timestamptz,    -- null = forever (Full Story)
  primary key (family_id, kind)
);

-- ---------------------------------------------------------------- who may do what

alter table public.families          enable row level security;
alter table public.explorers         enable row level security;
alter table public.games             enable row level security;
alter table public.quests            enable row level security;
alter table public.items             enable row level security;
alter table public.quest_completions enable row level security;
alter table public.explorer_items    enable row level security;
alter table public.gem_ledger        enable row level security;
alter table public.play_days         enable row level security;
alter table public.game_saves        enable row level security;
alter table public.entitlements      enable row level security;

-- Start from nothing, then allow only what is listed.
revoke all on public.families, public.explorers, public.games, public.quests, public.items, public.quest_completions,
  public.explorer_items, public.gem_ledger, public.play_days, public.game_saves, public.entitlements from anon, authenticated;

grant select on public.families, public.explorers, public.quest_completions, public.explorer_items, public.gem_ledger,
  public.play_days, public.game_saves, public.entitlements to authenticated;
grant select on public.games, public.quests, public.items to anon, authenticated;

grant insert (id), update (pin_hash, daily_limit_minutes) on public.families to authenticated;
grant insert (family_id, first_word, second_word), update (first_word, second_word, look), delete on public.explorers to authenticated;
grant insert (explorer_id, game_slug, data), update (data, updated_at) on public.game_saves to authenticated;

create function public.is_mine(explorer uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.explorers e where e.id = explorer and e.family_id = (select auth.uid()));
$$;

create policy "own family"          on public.families  for select to authenticated using (id = (select auth.uid()));
create policy "make own family"     on public.families  for insert to authenticated with check (id = (select auth.uid()));
create policy "change own family"   on public.families  for update to authenticated using (id = (select auth.uid()));

create policy "own explorers"       on public.explorers for select to authenticated using (family_id = (select auth.uid()));
-- No child record of any kind can exist before parental consent has been recorded.
create policy "add explorers"       on public.explorers for insert to authenticated with check (
  family_id = (select auth.uid())
  and exists (select 1 from public.families f where f.id = family_id and f.consent_at is not null));
create policy "change explorers"    on public.explorers for update to authenticated using (family_id = (select auth.uid()));
create policy "delete explorers"    on public.explorers for delete to authenticated using (family_id = (select auth.uid()));

create policy "read games"          on public.games  for select to anon, authenticated using (true);
create policy "read quests"         on public.quests for select to anon, authenticated using (true);
create policy "read items"          on public.items  for select to anon, authenticated using (true);

create policy "own completions"     on public.quest_completions for select to authenticated using (public.is_mine(explorer_id));
create policy "own items"           on public.explorer_items    for select to authenticated using (public.is_mine(explorer_id));
create policy "own ledger"          on public.gem_ledger        for select to authenticated using (public.is_mine(explorer_id));
create policy "own play time"       on public.play_days         for select to authenticated using (public.is_mine(explorer_id));
create policy "own saves"           on public.game_saves        for select to authenticated using (public.is_mine(explorer_id));
create policy "add own saves"       on public.game_saves        for insert to authenticated with check (public.is_mine(explorer_id));
create policy "change own saves"    on public.game_saves        for update to authenticated using (public.is_mine(explorer_id));
create policy "own plans"           on public.entitlements      for select to authenticated using (family_id = (select auth.uid()));

-- ---------------------------------------------------------------- earning and spending

-- An explorer can only wear things that are free or that they own.
create function public.check_look() returns trigger
language plpgsql security definer set search_path = '' as $$
declare part text; wanted text;
begin
  foreach part in array array['head', 'cloak', 'lantern', 'pet', 'mount'] loop
    wanted := new.look ->> part;
    if not exists (
      select 1 from public.items i where i.id = wanted and i.slot = part
        and (i.price = 0 or exists (select 1 from public.explorer_items o where o.explorer_id = new.id and o.item_id = i.id))
    ) then raise exception 'This explorer cannot wear "%"', wanted; end if;
  end loop;
  return new;
end $$;
create trigger check_look before update of look on public.explorers for each row execute function public.check_look();

-- Pays a quest once. Returns the gems paid now (0 if it was already finished) and the balance.
create function public.complete_quest(p_explorer uuid, p_game text, p_quest text)
returns table (paid int, balance int)
language plpgsql security definer set search_path = '' as $$
declare v_gems int; v_balance int;
begin
  if not public.is_mine(p_explorer) then raise exception 'Not your explorer'; end if;
  select q.gems into v_gems from public.quests q where q.game_slug = p_game and q.id = p_quest;
  if v_gems is null then raise exception 'No such quest'; end if;

  insert into public.quest_completions (explorer_id, game_slug, quest_id) values (p_explorer, p_game, p_quest) on conflict do nothing;
  if not found then v_gems := 0; end if;

  update public.explorers e set gems_balance = e.gems_balance + v_gems, gems_lifetime = e.gems_lifetime + v_gems
    where e.id = p_explorer returning e.gems_balance into v_balance;
  if v_gems > 0 then
    insert into public.gem_ledger (explorer_id, change, reason) values (p_explorer, v_gems, 'quest:' || p_game || '/' || p_quest);
  end if;
  return query select v_gems, v_balance;
end $$;

-- Spends gems on an item. Returns the new balance.
create function public.buy_item(p_explorer uuid, p_item text) returns int
language plpgsql security definer set search_path = '' as $$
declare v_price int; v_balance int;
begin
  if not public.is_mine(p_explorer) then raise exception 'Not your explorer'; end if;
  select i.price into v_price from public.items i where i.id = p_item;
  if v_price is null then raise exception 'No such item'; end if;

  -- Lock the row first, so two quick taps cannot spend the same gems twice.
  select e.gems_balance into v_balance from public.explorers e where e.id = p_explorer for update;
  if v_price = 0 or exists (select 1 from public.explorer_items o where o.explorer_id = p_explorer and o.item_id = p_item) then
    return v_balance;
  end if;
  if v_balance < v_price then raise exception 'Not enough gems'; end if;

  insert into public.explorer_items (explorer_id, item_id) values (p_explorer, p_item);
  insert into public.gem_ledger (explorer_id, change, reason) values (p_explorer, -v_price, 'item:' || p_item);
  update public.explorers e set gems_balance = e.gems_balance - v_price where e.id = p_explorer returning e.gems_balance into v_balance;
  return v_balance;
end $$;

-- Adds play time to a day (the child's own date) and returns the seconds played that day.
create function public.add_play_time(p_explorer uuid, p_day date, p_seconds int) returns int
language plpgsql security definer set search_path = '' as $$
declare v_total int;
begin
  if not public.is_mine(p_explorer) then raise exception 'Not your explorer'; end if;
  if p_seconds not between 1 and 120 or p_day not between current_date - 1 and current_date + 1 then raise exception 'Not a real play time'; end if;
  insert into public.play_days as d (explorer_id, day, seconds) values (p_explorer, p_day, p_seconds)
    on conflict (explorer_id, day) do update set seconds = least(86400, d.seconds + excluded.seconds)
    returning d.seconds into v_total;
  return v_total;
end $$;

revoke execute on function public.is_mine(uuid), public.check_look(), public.complete_quest(uuid, text, text), public.buy_item(uuid, text), public.add_play_time(uuid, date, int) from public, anon;
grant execute on function public.is_mine(uuid), public.complete_quest(uuid, text, text), public.buy_item(uuid, text), public.add_play_time(uuid, date, int) to authenticated;
