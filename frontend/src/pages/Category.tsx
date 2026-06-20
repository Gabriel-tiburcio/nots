import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchCategory } from '../utils/api'
import NewsList from '../components/NewsList'
import { NewsItem } from '../types'

export default function Category(){
  const { category } = useParams()
  const [items, setItems] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(()=>{
    if(!category) return
    setLoading(true)
    fetchCategory(category).then(d=>setItems(d)).catch(()=>setError('Erro ao carregar categoria')).finally(()=>setLoading(false))
  },[category])

  return (
    <div>
      <h2>Categoria: {category}</h2>
      {loading && <div className="loading">Carregando...</div>}
      {error && <div className="error">{error}</div>}
      <NewsList items={items} />
    </div>
  )
}
