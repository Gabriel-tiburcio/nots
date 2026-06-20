import React from 'react'
import { NewsItem } from '../types'
import NewsCard from './NewsCard'

export default function NewsList({ items }: { items: NewsItem[] }){
  if(!items || items.length === 0) return <div className="empty">Nenhuma notícia encontrada.</div>
  return (
    <div className="news-list">
      {items.map(i => <NewsCard key={i.id} item={i} />)}
    </div>
  )
}
