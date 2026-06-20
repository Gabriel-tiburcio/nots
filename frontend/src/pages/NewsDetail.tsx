import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchTopHeadlines, fetchCategory, searchNews } from '../utils/api'
import { NewsItem } from '../types'

// Minimal approach: lookup by id in several sources (first page). For MVP we attempt a simple search.
export default function NewsDetail(){
  const { id } = useParams()
  const [item, setItem] = useState<NewsItem | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(()=>{
    if(!id) return
    setLoading(true)
    // Try fetching top headlines and find by id
    fetchTopHeadlines(1,20).then(list=>{
      const found = list.find(i=>i.id===id)
      if(found) return setItem(found)
      // fallback: try popular categories
      return Promise.all([fetchCategory('general',1,20), fetchCategory('technology',1,20)])
        .then(results=>{
          for(const r of results){
            const f = r.find(i=>i.id===id)
            if(f) { setItem(f); break }
          }
        })
    }).catch(()=>{}).finally(()=>setLoading(false))
  },[id])

  if(loading) return <div className="loading">Carregando...</div>
  if(!item) return <div className="empty">Notícia não encontrada.</div>

  return (
    <article className="detail">
      <h1>{item.title}</h1>
      <div className="meta">{item.source.name} • {new Date(item.publishedAt).toLocaleString('pt-BR')}</div>
      <img className="detail-image" src={item.image || '/placeholder.png'} alt={item.title} />
      <p>{item.description}</p>
      <div className="content">{item.content}</div>
      <a className="open" href={item.url} target="_blank" rel="noopener noreferrer">Abrir fonte</a>
    </article>
  )
}
