function RecipeCard({ meal, toggleDetails, toggleFavorite, favorites }) {

  const isFavorite = favorites.some(
    f => f.idMeal === meal.idMeal
  );

  return (
    <div className="recipe-card">
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
      <button onClick={() => toggleDetails(meal)}>
        Show Details
      </button>
      <button onClick={() => toggleFavorite(meal)}>
        {isFavorite ? "❤️ Favorite" : "🤍 Favorite"}
      </button>
    </div>
  );
}

export default RecipeCard;