import postgres from "postgres";

/**
 * The Porch's database (Postgres: Neon on Vercel, a local one in development).
 * Without DATABASE_URL the Porch shows "opening soon" instead of failing.
 */

type Sql = ReturnType<typeof postgres>;

const g = globalThis as unknown as { porchSql?: Sql; porchSchema?: Promise<void> };

export function porchOpen() {
  return Boolean(process.env.DATABASE_URL);
}

export function db(): Sql {
  if (!g.porchSql) {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error("The Porch has no database yet");
    const local = /localhost|127\.0\.0\.1/.test(url);
    g.porchSql = postgres(url, {
      max: 3,
      idle_timeout: 20,
      prepare: false, // Neon's pooled address doesn't keep prepared statements
      ssl: local ? false : "require",
    });
  }
  return g.porchSql;
}

/** Creates the tables the first time; safe to run again. */
export function ready(): Promise<void> {
  if (!g.porchSchema) {
    g.porchSchema = (async () => {
      const sql = db();
      await sql.unsafe(SCHEMA);
    })().catch((e) => {
      g.porchSchema = undefined;
      throw e;
    });
  }
  return g.porchSchema;
}

const SCHEMA = `
create table if not exists porch_members (
  id uuid primary key default gen_random_uuid(),
  email text unique,
  handle text unique not null,
  name text not null default '',
  town text not null default '',
  bio text not null default '',
  avatar_url text,
  role text not null default 'member',      -- member | moderator | admin
  status text not null default 'new',       -- new | trusted | banned
  approved_count int not null default 0,
  agreed_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists porch_codes (
  email text primary key,
  code_hash text not null,
  tries int not null default 0,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create table if not exists porch_sessions (
  token_hash text primary key,
  member_id uuid not null references porch_members(id) on delete cascade,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);
create table if not exists porch_topics (
  id bigserial primary key,
  category text not null,
  member_id uuid not null references porch_members(id),
  title text not null,
  body text not null default '',
  photos text[] not null default '{}',
  status text not null default 'live',      -- pending | live | hidden | removed
  hold_reason text,
  pinned boolean not null default false,
  locked boolean not null default false,
  week int unique,                          -- set on the weekly question's topic
  reply_count int not null default 0,
  created_at timestamptz not null default now(),
  last_at timestamptz not null default now()
);
create index if not exists porch_topics_list on porch_topics (status, pinned desc, last_at desc);
create table if not exists porch_replies (
  id bigserial primary key,
  topic_id bigint not null references porch_topics(id) on delete cascade,
  member_id uuid not null references porch_members(id),
  body text not null default '',
  photos text[] not null default '{}',
  status text not null default 'live',
  hold_reason text,
  created_at timestamptz not null default now()
);
create index if not exists porch_replies_topic on porch_replies (topic_id, created_at);
create table if not exists porch_reports (
  id bigserial primary key,
  kind text not null,                       -- topic | reply
  target_id bigint not null,
  member_id uuid not null references porch_members(id),
  reason text not null default '',
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  unique (kind, target_id, member_id)
);
create table if not exists porch_log (
  id bigserial primary key,
  member_id uuid references porch_members(id),
  action text not null,
  kind text,
  target text,
  note text,
  created_at timestamptz not null default now()
);
create table if not exists porch_kv (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);
`;
