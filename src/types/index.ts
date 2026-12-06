export type LibraryCategory =
  | 'AI Tools'
  | 'Smart Workflows'
  | 'Prompts'
  | 'Tech Guides'
  | 'Free Resources';

export interface LibraryItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  category: LibraryCategory | string;
  tags: string[];
  resource_url?: string | null;
  thumbnail_url?: string | null;
  published: boolean;
  featured: boolean;
  views_count: number;
  created_at: string;
  updated_at?: string;
}

export interface CourseItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  price: number;
  original_price?: number | null;
  badge?: string | null;
  duration?: string | null;
  level?: string | null;
  modules: string[];
  thumbnail_url?: string | null;
  published: boolean;
  created_at: string;
}

export interface ViewerAccount {
  id: string;
  user_id?: string | null;
  email: string;
  full_name?: string | null;
  source?: string | null;
  total_views: number;
  last_seen_at: string;
  created_at: string;
}

export interface PageViewRecord {
  id: string;
  path: string;
  item_slug?: string | null;
  visitor_id: string;
  user_email?: string | null;
  referrer?: string | null;
  user_agent?: string | null;
  created_at: string;
}
