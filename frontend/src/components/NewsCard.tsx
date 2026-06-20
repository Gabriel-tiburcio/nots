import React from 'react'
import { NewsItem } from '../types'
import { Link } from 'react-router-dom'

export default function NewsCard({ item }: { item: NewsItem }){
  const date = new Date(item.publishedAt).toLocaleString('pt-BR')
  return (
    <article className="news-card">
      <a href={item.url} target="_blank" rel="noopener noreferrer">
        <img className="thumb" src={item.image || '/placeholder.png'} alt={item.title} />
      </a>
      <div className="news-body">
        <h3 className="title"><a href={item.url} target="_blank" rel="noopener noreferrer">{item.title}</a></h3>
        <p className="desc">{item.description ?? ''}</p>
        <div className="meta">{item.source?.name} • {date}</div>
        <div className="actions">
          <Link to={`/news/${item.id}`} className="detail">Detalhes</Link>
          <button onClick={() => navigator.clipboard?.writeText(item.url)}>Copiar link</button>
        </div>
      </div>
    </article>
  )
}
