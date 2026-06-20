import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import SearchResults from './pages/SearchResults'
import Category from './pages/Category'
import NewsDetail from './pages/NewsDetail'

export default function App(){
  return (
    <div className="app">
      <header className="header">
        <Link to="/" className="brand">GNews Portal</Link>
        <nav className="nav">
          <Link to="/category/general">Geral</Link>
          <Link to="/category/technology">Tecnologia</Link>
          <Link to="/category/business">Negócios</Link>
        </nav>
      </header>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/search" element={<SearchResults/>} />
          <Route path="/category/:category" element={<Category/>} />
          <Route path="/news/:id" element={<NewsDetail/>} />
        </Routes>
      </main>

      <footer className="footer">© Portal de Notícias GNews</footer>
    </div>
  )
}
