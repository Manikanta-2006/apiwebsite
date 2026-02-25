import { useState, useEffect } from "react";
import axios from "axios";

const API_KEY = "9c7bbd6d";

function Movies() {
  const [query, setQuery] = useState("Marvel");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMovies = async (searchQuery) => {
    if (!searchQuery) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`https://www.omdbapi.com/?s=${searchQuery}&apikey=${API_KEY}`);
      if (res.data.Response === "True") {
        setMovies(res.data.Search);
      } else {
        setMovies([]);
        setError(res.data.Error);
      }
    } catch (err) {
      setError("Failed to fetch movies. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    searchMovies(query);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    searchMovies(query);
  };

  return (
    <div className="movies-page-container">
      <div className="container py-5 animate-up">
        <div className="text-center mb-5">
          <h1 className="fw-bold mb-3 text-white">OMDb Movie Search</h1>
          <p className="text-white-50">Search through millions of movie titles and details.</p>

          <form onSubmit={handleSubmit} className="row justify-content-center g-2">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-lg rounded-pill shadow-sm bg-white bg-opacity-75 border-0"
                placeholder="Search movies (e.g. Batman, Inception)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="col-auto">
              <button type="submit" className="btn btn-primary btn-lg rounded-pill shadow-sm px-4">Search</button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="text-center my-5 py-5">
            <div className="spinner-border text-white" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-white">Searching the archives...</p>
          </div>
        ) : error ? (
          <div className="alert alert-warning text-center rounded-3 shadow-sm" role="alert">
            {error}
          </div>
        ) : (
          <div className="row g-4">
            {movies.map((movie) => (
              <div key={movie.imdbID} className="col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 border-0 shadow-lg overflow-hidden movie-glass-card">
                  <img
                    src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/400x600?text=No+Poster"}
                    className="card-img-top object-fit-cover"
                    alt={movie.Title}
                    style={{ height: "400px" }}
                  />
                  <div className="card-body text-white">
                    <span className="badge bg-primary mb-2">{movie.Year}</span>
                    <h5 className="card-title fw-bold text-truncate" title={movie.Title}>{movie.Title}</h5>
                    <p className="card-text text-white-50 small">{movie.Type.charAt(0).toUpperCase() + movie.Type.slice(1)}</p>
                  </div>
                  <div className="card-footer bg-transparent border-0 pb-3">
                    <a href={`https://www.imdb.com/title/${movie.imdbID}`} target="_blank" rel="noreferrer" className="btn btn-outline-light btn-sm w-100 rounded-pill">View on IMDb</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .movies-page-container {
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          min-height: 100vh;
        }
        .movie-glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s ease;
        }
        .movie-glass-card:hover {
          transform: scale(1.03);
          background: rgba(255, 255, 255, 0.15);
        }
      `}</style>
    </div>
  );
}

export default Movies;