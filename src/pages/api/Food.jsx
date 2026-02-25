import { useState, useEffect } from "react";
import axios from "axios";

function Food() {
  const [query, setQuery] = useState("chicken");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchMeals = async (searchQuery) => {
    if (!searchQuery) return;
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`);
      if (res.data.meals) {
        setMeals(res.data.meals);
      } else {
        setMeals([]);
        setError("No recipes found for your search.");
      }
    } catch (err) {
      setError("Failed to reach the culinary database.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals(query);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMeals(query);
  };

  return (
    <div className="food-page-container">
      <div className="container py-5 animate-up">
        <div className="text-center mb-5">
          <h1 className="fw-bold mb-3 text-white">TheMealDB Finder</h1>
          <p className="text-white-50">Search for delicious recipes and cooking instructions.</p>

          <form onSubmit={handleSearch} className="row justify-content-center g-2">
            <div className="col-md-6">
              <input
                type="text"
                className="form-control form-control-lg rounded-pill shadow-sm bg-white bg-opacity-75 border-0"
                placeholder="Search for food (e.g. Pasta, Burger)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="col-auto">
              <button type="submit" className="btn btn-success btn-lg rounded-pill shadow-sm px-4">Find Recipes</button>
            </div>
          </form>
        </div>

        {loading ? (
          <div className="text-center my-5 py-5">
            <div className="spinner-border text-white" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : error ? (
          <div className="alert alert-info text-center rounded-3 shadow-sm bg-white bg-opacity-75 border-0" role="alert">
            {error}
          </div>
        ) : (
          <div className="row g-4">
            {meals.map((meal) => (
              <div key={meal.idMeal} className="col-md-4 col-lg-3">
                <div className="card h-100 border-0 shadow-lg overflow-hidden food-glass-card">
                  <div className="position-relative">
                    <img
                      src={meal.strMealThumb}
                      className="card-img-top"
                      alt={meal.strMeal}
                      style={{ height: "200px", objectFit: "cover" }}
                    />
                    <span className="badge bg-primary position-absolute top-0 end-0 m-3">{meal.strCategory}</span>
                  </div>
                  <div className="card-body text-white">
                    <h5 className="card-title fw-bold">{meal.strMeal}</h5>
                    <p className="card-text text-white-50 small">{meal.strArea} Cuisine</p>
                    <p className="card-text small text-truncate-3">{meal.strInstructions}</p>
                  </div>
                  <div className="card-footer bg-transparent border-0 pb-3">
                    <div className="d-grid gap-2">
                      <a href={meal.strYoutube} target="_blank" rel="noreferrer" className="btn btn-outline-danger btn-sm rounded-pill">Watch on YouTube</a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .food-page-container {
          background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=1600&auto=format&fit=crop');
          background-size: cover;
          background-position: center;
          background-attachment: fixed;
          min-height: 100vh;
        }
        .food-glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          transition: transform 0.3s ease;
        }
        .food-glass-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.15);
        }
        .text-truncate-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
}

export default Food;