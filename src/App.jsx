import { useState, useEffect } from "react";
import RecipeCard from "./components/RecipeCard";
import "./App.css";

function App() {

  const [ingredient, setIngredient] = useState("");
  const [searchedIngredient, setSearchedIngredient] = useState("");
  const [recipes, setRecipes] = useState([]);

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved) : [];
  });

  const [loading, setLoading] = useState(false);

  const [page, setPage] = useState("home");
  const [history, setHistory] = useState(["home"]);

  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const navigate = (nextPage) => {
    setHistory(prev => [...prev, nextPage]);
    setPage(nextPage);
  };

  const goBack = () => {

    const newHistory = [...history];
    newHistory.pop();

    const previous = newHistory[newHistory.length - 1];

    setHistory(newHistory);
    setPage(previous);

    if (page === "results" && previous === "home") {
      setIngredient("");
      setSearchedIngredient("");
      setRecipes([]);
    }

  };

  const searchRecipes = () => {

    if (!ingredient) return;

    setLoading(true);
    setSearchedIngredient(ingredient);

    navigate("results");

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${ingredient}`)
      .then(res => res.json())
      .then(data => {
        setRecipes(data.meals || []);
        setLoading(false);
      });

  };

  const toggleFavorite = (meal) => {

    const exists = favorites.find(f => f.idMeal === meal.idMeal);

    if (exists) {
      setFavorites(favorites.filter(f => f.idMeal !== meal.idMeal));
    } else {
      setFavorites([...favorites, meal]);
    }

  };

  const toggleDetails = (meal) => {
    setSelectedRecipe(meal);
  };

  return (

    <div className="banner">

      {/* FAVORITES BUTTON */}

      <div className="top-bar">
        <button
          className="heart-btn"
          onClick={() => navigate("favorites")}
        >
          ❤️
        </button>
      </div>

      {/* HOME PAGE */}

      {page === "home" && (

        <div className="home-container">

          <h1 className="title">Food Recipe</h1>

          <div className="search-box">

            <input
              type="text"
              placeholder="Search recipes..."
              value={ingredient}
              onChange={(e) => setIngredient(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") searchRecipes();
              }}
            />

            <button onClick={searchRecipes}>🔍</button>

          </div>

        </div>

      )}

      {/* RESULTS PAGE */}

      {page === "results" && (

        <div className="results-page">

          <button className="back-btn" onClick={goBack}>←</button>

          <h1 className="page-title">Recipes 🍲</h1>

          {loading && <p>Loading...</p>}

          {recipes.length === 0 && !loading && (
            <p className="no-results">
              No recipes found for "{searchedIngredient}"
            </p>
          )}

          <div className="recipe-grid">

            {recipes.map((meal) => (

              <RecipeCard
                key={meal.idMeal}
                meal={meal}
                toggleDetails={toggleDetails}
                toggleFavorite={toggleFavorite}
                favorites={favorites}
              />

            ))}

          </div>

        </div>

      )}

      {/* FAVORITES PAGE */}

      {page === "favorites" && (

        <div className="results-page">

          <button className="back-btn" onClick={goBack}>←</button>

          <h1 className="page-title">Favorite Recipes ❤️</h1>

          <div className="recipe-grid">

            {favorites.length === 0 && (
              <p className="no-results">No favorites yet</p>
            )}

            {favorites.map((meal) => (

              <RecipeCard
                key={meal.idMeal}
                meal={meal}
                toggleDetails={toggleDetails}
                toggleFavorite={toggleFavorite}
                favorites={favorites}
              />

            ))}

          </div>

        </div>

      )}

      {/* MODAL */}

      {selectedRecipe && (

        <div
          className="modal-overlay"
          onClick={() => setSelectedRecipe(null)}
        >

          <div
            className="details-card"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>{selectedRecipe.strMeal}</h2>

            <img
              src={selectedRecipe.strMealThumb}
              alt={selectedRecipe.strMeal}
            />

            <p>{selectedRecipe.strInstructions}</p>


          </div>

        </div>

      )}

    </div>

  );

}

export default App;