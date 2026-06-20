import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { searchNews } from '../utils/api'
import NewsList from '../components/NewsList'
import { NewsItem } from '../types'

function useQuery() {
  return new URLSearchParams(useLocation().search)
}

export default function SearchResults(){
  const q = useQuery().get('q') || ''
  const [items, setItems] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(()=>{
    if(q.length < 3) return setError('Informe ao menos 3 caracteres para busca')
    setLoading(true)
    searchNews(q).then(d=>setItems(d)).catch(()=>setError('Erro na busca')).finally(()=>setLoading(false))
  },[q])

  return (
    <div>
      <h2>Resultados para: "{q}"</h2>
      {loading && <div className="loading">Carregando...</div>}
      {error && <div className="error">{error}</div>}
      <NewsList items={items} />
    </div>
  )
}
