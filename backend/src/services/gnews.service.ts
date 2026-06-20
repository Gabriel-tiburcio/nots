import axios from "axios";
import crypto from "crypto";
import { NewsItem } from "../types";

const GNEWS_BASE = "https://gnews.io/api/v4";
const DEFAULT_LANG = "pt";
const DEFAULT_COUNTRY = "br";

function makeIdFromUrl(url: string) {
  return crypto.createHash("sha1").update(url).digest("hex");
}

function normalizeArticle(a: any, category?: string): NewsItem {
  const url = a.url || a.link || "";
  return {
    id: makeIdFromUrl(url),
    title: a.title || "",
    description: a.description || a.summary || null,
    content: a.content || null,
    url,
    image: a.image || null,
    publishedAt: a.publishedAt || a.published_at || new Date().toISOString(),
    source: { name: (a.source && a.source.name) || a.source || "Unknown", url: (a.source && a.source.url) || null },
    category: category || null,
    language: a.lang || DEFAULT_LANG,
  };
}

export default class GNewsService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  private async request(path: string, params: Record<string, any> = {}) {
    const url = `${GNEWS_BASE}/${path}`;
    const res = await axios.get(url, {
      params: { token: this.apiKey, lang: DEFAULT_LANG, country: DEFAULT_COUNTRY, ...params },
      timeout: 8000,
    });
    return res.data;
  }

  async topHeadlines(page = 1, pageSize = 10) {
    const params = { page, max: pageSize };
    const data = await this.request("top-headlines", params);
    const articles = data.articles || data.results || [];
    return articles.map((a: any) => normalizeArticle(a));
  }

  async search(q: string, page = 1, pageSize = 10) {
    const params = { q, page, max: pageSize };
    const data = await this.request("search", params);
    const articles = data.articles || data.results || [];
    return articles.map((a: any) => normalizeArticle(a));
  }

  async byCategory(category: string, page = 1, pageSize = 10) {
    const params = { topic: category, page, max: pageSize };
    const data = await this.request("top-headlines", params);
    const articles = data.articles || data.results || [];
    return articles.map((a: any) => normalizeArticle(a, category));
  }
}
