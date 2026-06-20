import React, { useEffect, useState } from 'react'
import { fetchTopHeadlines } from '../utils/api'
import NewsList from '../components/NewsList'
import SearchBar from '../components/SearchBar'
import { NewsItem } from '../types'

export default function Home(){
  const [items, setItems] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(()=>{
    let mounted = true
    setLoading(true)
    fetchTopHeadlines().then(data=>{
      if(mounted) setItems(data)
    }).catch(()=>setError('Erro ao carregar notícias')).finally(()=>mounted && setLoading(false))
    return ()=>{ mounted = false }
  },[])

  return (
    <div>
      <SearchBar />
      {loading && <div className="loading">Carregando...</div>}
      {error && <div className="error">{error}</div>}
      <NewsList items={items} />
    </div>
  )
}
