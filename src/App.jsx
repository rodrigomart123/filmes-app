import { useState } from 'react'

const API_KEY = import.meta.env.VITE_API_KEY

function App() {
  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSearch(e) {
    e.preventDefault()
    if (!search.trim()) return

    setLoading(true)
    setError('')

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?s=${search}&apikey=${API_KEY}`
      )
      const data = await res.json()

      if (data.Response === 'True') {
        setMovies(data.Search)
      } else {
        setMovies([])
        setError(data.Error)
      }
    } catch {
      setError('Erro ao buscar filmes')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container">
      <h1> Filmes</h1>

      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Pesquisar filmes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit">Pesquisar</button>
      </form>

      {loading && <p className="loading">A pesquisar...</p>}
      {error && <p className="error">{error}</p>}

      <div className="movies-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.imdbID} movie={movie} />
        ))}
      </div>
    </div>
  )
}

function MovieCard({ movie }) {
  const poster =
    movie.Poster !== 'N/A'
      ? movie.Poster
      : 'https://via.placeholder.com/300x450?text=Sem+Poster'

  return (
    <div className="movie-card">
      <div className="movie-poster">
        <img src={poster} alt={movie.Title} />
      </div>
      <div className="movie-info">
        <h3>{movie.Title}</h3>
        <p className="movie-year">{movie.Year}</p>
        <span className="type-badge">{movie.Type}</span>
      </div>
    </div>
  )
}

export default App
