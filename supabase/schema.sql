-- Supabase schema for Online Bingo Game

-- Rooms table
create table if not exists rooms (
  id uuid primary key default gen_random_uuid(),
  room_code text unique not null,
  created_at timestamp with time zone default now()
);

-- Players table
create table if not exists players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid references rooms(id) on delete cascade,
  name text not null
);

-- Boards table
create table if not exists boards (
  player_id uuid references players(id) on delete cascade primary key,
  numbers integer[25] not null,
  marked boolean[25] not null default array_fill(false, ARRAY[25])
);

-- Game state table
create table if not exists game_state (
  room_id uuid references rooms(id) on delete cascade primary key,
  called_numbers integer[],
  winner uuid references players(id)
);

-- Enable Row Level Security (RLS)
alter table rooms enable row level security;
alter table players enable row level security;
alter table boards enable row level security;
alter table game_state enable row level security;

-- Create policies to allow all operations for anonymous users
create policy "Allow public access for rooms" on rooms for all using (true);
create policy "Allow public access for players" on players for all using (true);
create policy "Allow public access for boards" on boards for all using (true);
create policy "Allow public access for game_state" on game_state for all using (true);
