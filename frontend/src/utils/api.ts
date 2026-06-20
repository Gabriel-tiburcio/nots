import axios from 'axios'
import { NewsItem } from '../types'

const api = axios.create({ baseURL: '/api' })

export async function fetchTopHeadlines(page = 1, pageSize = 10) {
  const res = await api.get(`/news/top-headlines`, { params: { page, pageSize } })
  return res.data.items as NewsItem[]
}

export async function searchNews(q: string, page = 1, pageSize = 10) {
  const res = await api.get(`/news/search`, { params: { q, page, pageSize } })
  return res.data.items as NewsItem[]
}

export async function fetchCategory(category: string, page = 1, pageSize = 10) {
  const res = await api.get(`/news/category/${category}`, { params: { page, pageSize } })
  return res.data.items as NewsItem[]
}

export default api
