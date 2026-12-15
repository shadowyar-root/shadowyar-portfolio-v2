/*
# Create portfolio content tables and admin access

1. New Tables
- `profile` — single-row site identity (name, tagline, bio, avatar url, github, email).
- `skills` — skill matrix entries (name, icon, description, level %, sort order).
- `projects` — portfolio project cards (title, description, image url, tags, links, sort order, published flag).
- `messages` — contact form submissions (name, email, subject, body, read flag).

2. Modified Tables
- None (all tables are new).

3. Security
- RLS enabled on all four tables.
- Public (anon + authenticated) can READ published/public content: profile, skills, published projects. Anonymous visitors can INSERT into `messages` (contact form) but can never read, update, or delete messages.
- Authenticated users (the admin, once signed in) get full CRUD on profile, skills, projects, and read/update/delete on messages. A user that is not signed in cannot write content tables.
- Grants: SELECT on profile/skills/projects to anon, authenticated; INSERT, SELECT, UPDATE, DELETE on all four content tables to authenticated; INSERT, SELECT on messages to anon, authenticated (anon may only insert; RLS restricts inserts and blocks reads).
- Messages table has no anon SELECT policy, so contact submissions are private to the signed-in admin.

4. Important Notes
- Tables are seeded with the current static site content in a later migration; do not reference generated ids across migrations.
- `tags` uses Postgres text arrays; `level` is an integer percent 0-100.
- `published` defaults true so new projects appear on the public site immediately.
*/

CREATE TABLE IF NOT EXISTS profile (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  tagline text NOT NULL DEFAULT '',
  bio text NOT NULL DEFAULT '',
  avatar_url text NOT NULL DEFAULT '',
  github_url text NOT NULL DEFAULT '',
  email text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  icon text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  level integer NOT NULL DEFAULT 0 CHECK (level >= 0 AND level <= 100),
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  image_url text NOT NULL DEFAULT '',
  tags text[] NOT NULL DEFAULT '{}',
  live_url text NOT NULL DEFAULT '',
  repo_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL DEFAULT '',
  body text NOT NULL,
  read boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Public read of site content
DROP POLICY IF EXISTS "Public can read profile" ON profile;
CREATE POLICY "Public can read profile" ON profile FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read skills" ON skills;
CREATE POLICY "Public can read skills" ON skills FOR SELECT TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "Public can read published projects" ON projects;
CREATE POLICY "Public can read published projects" ON projects FOR SELECT TO anon, authenticated USING (published = true);

-- Admin (any authenticated user) manages content
DROP POLICY IF EXISTS "Admin can insert skills" ON skills;
CREATE POLICY "Admin can insert skills" ON skills FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can update skills" ON skills;
CREATE POLICY "Admin can update skills" ON skills FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can delete skills" ON skills;
CREATE POLICY "Admin can delete skills" ON skills FOR DELETE TO authenticated USING (true);

DROP POLICY IF EXISTS "Admin can insert projects" ON projects;
CREATE POLICY "Admin can insert projects" ON projects FOR INSERT TO authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can update projects" ON projects;
CREATE POLICY "Admin can update projects" ON projects FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can delete projects" ON projects;
CREATE POLICY "Admin can delete projects" ON projects FOR DELETE TO authenticated USING (true);

DROP POLICY IF EXISTS "Admin can update profile" ON profile;
CREATE POLICY "Admin can update profile" ON profile FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

-- Messages: anyone can submit, only admin can read/manage
DROP POLICY IF EXISTS "Anyone can submit a message" ON messages;
CREATE POLICY "Anyone can submit a message" ON messages FOR INSERT TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can read messages" ON messages;
CREATE POLICY "Admin can read messages" ON messages FOR SELECT TO authenticated USING (true);

DROP POLICY IF EXISTS "Admin can update messages" ON messages;
CREATE POLICY "Admin can update messages" ON messages FOR UPDATE TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Admin can delete messages" ON messages;
CREATE POLICY "Admin can delete messages" ON messages FOR DELETE TO authenticated USING (true);

GRANT SELECT ON profile, skills, projects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON profile, skills, projects TO authenticated;
GRANT INSERT ON messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON messages TO authenticated;
