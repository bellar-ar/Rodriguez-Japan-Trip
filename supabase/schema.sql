-- Trip Bento Supabase Schema
-- Run this in the Supabase SQL editor to set up your database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ==================
-- TABLES
-- ==================

-- trips
create table trips (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  start_date date not null,
  end_date date not null,
  description text default '',
  created_at timestamptz default now()
);

-- trip_members
create table trip_members (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  name text not null,
  role text default 'member',
  age_group text check (age_group in ('adult', 'young_adult', 'teen')),
  created_at timestamptz default now()
);

-- city_stays
create table city_stays (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  city text not null,
  start_date date not null,
  end_date date not null,
  recommended_neighborhoods text[] default '{}',
  selected_neighborhood text,
  hotel_id uuid,
  booking_status text check (booking_status in ('not_started', 'researching', 'booked', 'confirmed')) default 'not_started',
  notes text default '',
  created_at timestamptz default now()
);

-- hotels
create table hotels (
  id uuid primary key default uuid_generate_v4(),
  city_stay_id uuid references city_stays(id) on delete cascade,
  name text not null,
  neighborhood text default '',
  price_per_night numeric(10,2) default 0,
  total_price numeric(10,2) default 0,
  booking_url text default '',
  booking_status text check (booking_status in ('not_started', 'researching', 'booked', 'confirmed')) default 'not_started',
  confirmation_number text default '',
  notes text default '',
  station_distance_minutes integer default 0,
  created_at timestamptz default now()
);

-- places
create table places (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  name text not null,
  city text not null,
  neighborhood text default '',
  category text check (category in ('food', 'cafe', 'shopping', 'sightseeing', 'anime', 'temple_shrine', 'nightlife', 'museum', 'theme_park', 'day_trip', 'practical')),
  subcategory text default '',
  address text default '',
  notes text default '',
  priority text check (priority in ('must_do', 'high', 'medium', 'low')) default 'medium',
  reservation_needed boolean default false,
  booked boolean default false,
  planned_date date,
  status text check (status in ('must_do', 'want_to', 'maybe', 'skip', 'booked', 'done')) default 'want_to',
  added_by text default '',
  age_restriction text check (age_restriction in ('none', 'adult_only', 'family_friendly')) default 'none',
  created_at timestamptz default now()
);

-- place_votes
create table place_votes (
  id uuid primary key default uuid_generate_v4(),
  place_id uuid references places(id) on delete cascade,
  member_id uuid references trip_members(id) on delete cascade,
  vote text check (vote in ('must_do', 'want_to', 'neutral', 'skip')),
  created_at timestamptz default now(),
  unique(place_id, member_id)
);

-- day_plans
create table day_plans (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  date date not null,
  day_number integer not null,
  title text default '',
  city text default '',
  morning text default '',
  afternoon text default '',
  evening text default '',
  late_night text default '',
  notes text default '',
  backup_plan text default '',
  transport_notes text default '',
  created_at timestamptz default now()
);

-- bookings
create table bookings (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  title text not null,
  category text check (category in ('attraction', 'hotel', 'transport', 'restaurant', 'experience', 'misc')),
  due_date date,
  booking_window_note text default '',
  official_url text default '',
  status text check (status in ('not_started', 'in_progress', 'booked', 'confirmed', 'paid')) default 'not_started',
  confirmation_number text default '',
  payment_status text check (payment_status in ('unpaid', 'partial', 'paid')) default 'unpaid',
  notes text default '',
  urgency text check (urgency in ('urgent', 'soon', 'normal')) default 'normal',
  created_at timestamptz default now()
);

-- transport_legs
create table transport_legs (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  date date not null,
  from_city text not null,
  to_city text not null,
  mode text check (mode in ('shinkansen', 'train', 'bus', 'flight', 'subway', 'taxi')),
  station_from text default '',
  station_to text default '',
  duration text default '',
  pass_coverage boolean default false,
  reserved_seat boolean default false,
  notes text default '',
  created_at timestamptz default now()
);

-- notes
create table notes (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  section text check (section in ('flights', 'packing', 'airport', 'shopping', 'money', 'etiquette', 'emergency', 'souvenirs', 'misc', 'checklist')),
  title text default '',
  content text default '',
  created_by text default '',
  created_at timestamptz default now()
);

-- food_places
create table food_places (
  id uuid primary key default uuid_generate_v4(),
  trip_id uuid references trips(id) on delete cascade,
  name text not null,
  city text not null,
  neighborhood text default '',
  cuisine text default '',
  meal_type text check (meal_type in ('breakfast', 'lunch', 'dinner', 'snack', 'bar')) default 'dinner',
  price_range text check (price_range in ('¥', '¥¥', '¥¥¥', '¥¥¥¥')) default '¥¥',
  notes text default '',
  reservation_needed boolean default false,
  reservation_status text check (reservation_status in ('not_needed', 'not_started', 'booked', 'confirmed')) default 'not_needed',
  address text default '',
  status text check (status in ('want_to', 'booked', 'done', 'skip')) default 'want_to',
  age_restriction text check (age_restriction in ('none', 'adult_only', 'family_friendly')) default 'none',
  added_by text default '',
  created_at timestamptz default now()
);

-- ==================
-- ROW LEVEL SECURITY
-- ==================

alter table trips enable row level security;
alter table trip_members enable row level security;
alter table city_stays enable row level security;
alter table hotels enable row level security;
alter table places enable row level security;
alter table place_votes enable row level security;
alter table day_plans enable row level security;
alter table bookings enable row level security;
alter table transport_legs enable row level security;
alter table notes enable row level security;
alter table food_places enable row level security;

-- For now, allow all authenticated users to read/write all data
-- In production, you'd scope this to specific user IDs

create policy "Allow all for now" on trips for all using (true) with check (true);
create policy "Allow all for now" on trip_members for all using (true) with check (true);
create policy "Allow all for now" on city_stays for all using (true) with check (true);
create policy "Allow all for now" on hotels for all using (true) with check (true);
create policy "Allow all for now" on places for all using (true) with check (true);
create policy "Allow all for now" on place_votes for all using (true) with check (true);
create policy "Allow all for now" on day_plans for all using (true) with check (true);
create policy "Allow all for now" on bookings for all using (true) with check (true);
create policy "Allow all for now" on transport_legs for all using (true) with check (true);
create policy "Allow all for now" on notes for all using (true) with check (true);
create policy "Allow all for now" on food_places for all using (true) with check (true);
