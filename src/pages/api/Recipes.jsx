import { useState, useEffect } from "react";
import axios from "axios";

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get("https://dummyjson.com/recipes?limit=12");
        setRecipes(res.data.recipes);
      } catch (err) {
        setError("Failed to load culinary secrets.");
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
  }, []);

  return (
    <div className="container animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ marginBottom: '1rem' }}>Master Chef's Pantry</h1>
        <p style={{ color: 'var(--text-muted)' }}>Explore top-rated recipes from around the globe.</p>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem' }}>Preparing the kitchen...</div>
      ) : error ? (
        <div style={{ textAlign: 'center', color: '#ff4444' }}>{error}</div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: '2rem'
        }}>
          {recipes.map(recipe => (
            <div key={recipe.id} className="glass" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <img src={recipe.image} alt={recipe.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: 'var(--accent)', fontWeight: 'bold' }}>⭐ {recipe.rating}</span>
                  <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{recipe.cuisine}</span>
                </div>
                <h3 style={{ marginBottom: '1rem' }}>{recipe.name}</h3>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                  {recipe.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} style={{
                      fontSize: '0.7rem',
                      background: 'rgba(255,255,255,0.05)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '4px',
                      color: 'var(--text-muted)'
                    }}>
                      #{tag}
                    </span>
                  ))}
                </div>

                <div style={{
                  marginTop: 'auto',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.85rem',
                  borderTop: '1px solid rgba(255,255,255,0.05)',
                  paddingTop: '1rem'
                }}>
                  <span>⏳ {recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins</span>
                  <span style={{
                    color: recipe.difficulty === 'Easy' ? '#4ade80' : '#fbbf24',
                    fontWeight: '600'
                  }}>
                    {recipe.difficulty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Recipes;