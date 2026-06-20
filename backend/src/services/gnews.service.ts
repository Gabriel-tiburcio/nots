import axios, { AxiosResponse } from "axios";
import crypto from "crypto";
import { NewsItem } from "../types";
import SimpleCache from "../utils/cache";

const GNEWS_BASE = "https://gnews.io/api/v4";
const DEFAULT_LANG = "pt";
const DEFAULT_COUNTRY = "br";

function makeIdFromUrl(url: string) {
  return crypto.createHash("sha1").update(url).digest("hex");
}

function normalizeArticle(a: unknown, category?: string): NewsItem {
  if (!a || typeof a !== "object") {
    throw new Error("Invalid article shape");
  }
  const obj: any = a as any;
  const url = obj.url || obj.link || "";
  return {
    id: makeIdFromUrl(String(url)),
    title: String(obj.title || ""),
    description: obj.description || obj.summary || null,
    content: obj.content || null,
    url: String(url),
    image: obj.image || null,
    publishedAt: obj.publishedAt || obj.published_at || new Date().toISOString(),
    source: { name: (obj.source && obj.source.name) || obj.source || "Unknown", url: (obj.source && obj.source.url) || null },
    category: category || null,
    language: obj.lang || DEFAULT_LANG,
  };
}

export default class GNewsService {
  private apiKey: string;
  private cache = new SimpleCache<NewsItem[]>(120000);

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(path: string, params: Record<string, any> = {}) {
    const url = `${GNEWS_BASE}/${path}`;
    const res: AxiosResponse<any> = await axios.get(url, {
      params: { token: this.apiKey, lang: DEFAULT_LANG, country: DEFAULT_COUNTRY, ...params },
      timeout: 8000,
    });
    return res.data;
  }

  async topHeadlines(page = 1, pageSize = 10) {
    const key = `top:${page}:${pageSize}`;
    const cached = this.cache.get(key);
    if (cached) return cached;
    const params = { page, max: pageSize };
    const data = await this.request("top-headlines", params);
    const articles = data.articles || data.results || [];
    const items = articles.map((a: unknown) => normalizeArticle(a));
    this.cache.set(key, items);
    return items;
  }

  async search(q: string, page = 1, pageSize = 10) {
    const key = `search:${q}:${page}:${pageSize}`;
    const cached = this.cache.get(key);
    if (cached) return cached;
    const params = { q, page, max: pageSize };
    const data = await this.request("search", params);
    const articles = data.articles || data.results || [];
    const items = articles.map((a: unknown) => normalizeArticle(a));
    this.cache.set(key, items);
    return items;
  }

  async byCategory(category: string, page = 1, pageSize = 10) {
    const key = `category:${category}:${page}:${pageSize}`;
    const cached = this.cache.get(key);
    if (cached) return cached;
    const params = { topic: category, page, max: pageSize };
    const data = await this.request("top-headlines", params);
    const articles = data.articles || data.results || [];
    const items = articles.map((a: unknown) => normalizeArticle(a, category));
    this.cache.set(key, items);
    return items;
  }
}
