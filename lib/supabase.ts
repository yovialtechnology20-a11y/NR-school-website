import { createClient } from '@supabase/supabase-js';

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  process.env.SUPABASE_URL ||
  '';
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  process.env.SUPABASE_ANON_KEY ||
  '';

if (!supabaseUrl || !supabaseAnonKey) {
  // eslint-disable-next-line no-console
  console.warn('Supabase environment variables are not configured.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});

export type NewsItem = {
  id: string;
  title: string;
  excerpt: string | null;
  body: string;
  category: string;
  image_url: string | null;
  pinned: boolean;
  published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
};

export type EventItem = {
  id: string;
  title: string;
  description: string | null;
  date: string;
  end_date: string | null;
  location: string | null;
  banner_url: string | null;
  category: string;
  created_at: string;
  updated_at: string;
};

export type Achievement = {
  id: string;
  title: string;
  description: string | null;
  category: string;
  year: number;
  image_url: string | null;
  student_name: string | null;
  created_at: string;
  updated_at: string;
};

export type GalleryAlbum = {
  id: string;
  name: string;
  description: string | null;
  category: string;
  cover_url: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type GalleryImage = {
  id: string;
  album_id: string | null;
  url: string;
  caption: string | null;
  sort_order: number;
  created_at: string;
};

export type FacultyMember = {
  id: string;
  name: string;
  designation: string;
  department: string;
  qualifications: string | null;
  photo_url: string | null;
  bio: string | null;
  email: string | null;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type Faculty = FacultyMember;

export type Leader = {
  id: string;
  name: string;
  role: string;
  message: string | null;
  photo_url: string | null;
  bio: string | null;
  category: string | null;
  sort_order: number;
  created_at: string;
  updated_at?: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string | null;
  quote: string;
  rating: number;
  sort_order: number;
  created_at: string;
};

export type Statistic = {
  id: string;
  label: string;
  value: number;
  icon: string | null;
  sort_order: number;
  created_at: string;
};

export type Enquiry = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  message: string | null;
  type: string;
  status: string;
  created_at: string;
};

export type Faq = {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type SiteSetting = {
  id: string;
  key: string;
  value: string | null;
  created_at: string;
  updated_at: string;
};
