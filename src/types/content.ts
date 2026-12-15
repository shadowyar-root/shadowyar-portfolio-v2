export interface SiteProfile {
  id: number;
  name: string;
  subtitle: string;
  bio: string;
  tagline: string;
  avatar_url: string | null;
  github_url: string | null;
  email_url: string | null;
  updated_at: string;
}

export interface Skill {
  id: string;
  icon: string;
  name: string;
  description: string;
  level: number;
  category: 'skill' | 'language';
  language_label: string;
  sort_order: number;
  created_at: string;
}

export interface Project {
  id: string;
  code: string;
  title: string;
  description: string;
  tags: string[];
  image_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  published: boolean;
  sort_order: number;
  created_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  body: string;
  is_read: boolean;
  created_at: string;
}
