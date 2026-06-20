export interface NewsSource {
  name: string;
  url?: string | null;
}

export interface NewsItem {
  id: string;
  title: string;
  description?: string | null;
  content?: string | null;
  url: string;
  image?: string | null;
  publishedAt: string; // ISO
  source: NewsSource;
  category?: string | null;
  language?: string | null;
}
