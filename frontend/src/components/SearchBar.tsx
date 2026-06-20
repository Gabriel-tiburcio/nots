import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function SearchBar(){
  const [q, setQ] = useState('')
  const nav = useNavigate()

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const term = q.trim()
    if(term.length < 3) return alert('Informe ao menos 3 caracteres')
    nav(`/search?q=${encodeURIComponent(term)}`)
  }

  return (
    <form onSubmit={submit} className="searchbar">
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar notícias..." />
      <button type="submit">Buscar</button>
    </form>
  )
}
