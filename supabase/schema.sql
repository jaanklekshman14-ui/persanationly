create table if not exists tests (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  description text not null,
  category text not null check (category in (
    'Personality',
    'Career',
    'Entrepreneur',
    'Leadership',
    'Relationships',
    'Creativity',
    'Productivity',
    'Fun & Entertainment'
  )),
  image text not null,
  duration text default '3 min',
  trending boolean default false,
  popular boolean default false,
  featured boolean default false,
  shared_count integer default 0,
  created_at timestamptz default now()
);

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references tests(id) on delete cascade,
  question text not null,
  sort_order integer not null default 0
);

create table if not exists answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid not null references questions(id) on delete cascade,
  answer_text text not null,
  personality_type text not null,
  score integer not null default 1,
  sort_order integer not null default 0
);

create table if not exists results (
  id uuid primary key default gen_random_uuid(),
  test_id uuid not null references tests(id) on delete cascade,
  personality_type text not null,
  title text not null,
  description text not null,
  strengths text[] not null default '{}',
  weaknesses text[] not null default '{}',
  careers text[] not null default '{}',
  famous_people text[] not null default '{}',
  recommendations text[] not null default '{}',
  unique(test_id, personality_type)
);

create table if not exists analytics_events (
  id uuid primary key default gen_random_uuid(),
  event_type text not null,
  test_id uuid references tests(id) on delete set null,
  result_type text,
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

alter table tests enable row level security;
alter table questions enable row level security;
alter table answers enable row level security;
alter table results enable row level security;
alter table analytics_events enable row level security;

create policy "Public can read tests" on tests for select using (true);
create policy "Public can read questions" on questions for select using (true);
create policy "Public can read answers" on answers for select using (true);
create policy "Public can read results" on results for select using (true);
create policy "Public can insert analytics" on analytics_events for insert with check (true);

create index if not exists tests_category_idx on tests(category);
create index if not exists tests_slug_idx on tests(slug);
create index if not exists questions_test_id_idx on questions(test_id);
create index if not exists answers_question_id_idx on answers(question_id);
create index if not exists results_test_id_idx on results(test_id);
