import { useEffect, useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import { useAuth } from '../context/AuthContext';
import { getMealById } from '../utils/mealdb';
import { getUserCollection, getUserMap, setUserCollection } from '../utils/storage';

const SAVED_KEY = 'mealhub_saved_recipes';
const RATINGS_KEY = 'mealhub_recipe_ratings';

function SavedRecipesPage() {
  const { currentUser } = useAuth();
  const [savedIds, setSavedIds] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [ratings, setRatings] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) return;

    const ids = getUserCollection(SAVED_KEY, currentUser.id);
    setSavedIds(ids);
    setRatings(getUserMap(RATINGS_KEY, currentUser.id));

    const loadSavedRecipes = async () => {
      setLoading(true);
      const results = await Promise.all(ids.map((id) => getMealById(id)));
      setRecipes(results.filter(Boolean));
      setLoading(false);
    };

    loadSavedRecipes();
  }, [currentUser]);

  const handleToggleSave = (meal) => {
    const next = savedIds.filter((id) => id !== meal.idMeal);
    setSavedIds(next);
    setRecipes((prev) => prev.filter((recipe) => recipe.idMeal !== meal.idMeal));
    setUserCollection(SAVED_KEY, currentUser.id, next);
  };

  if (loading) {
    return <div className="alert alert-info">Loading saved recipes...</div>;
  }

  return (
    <div>
      <div className="mb-4">
        <h1 className="h3 mb-1">Saved Recipes</h1>
        <p className="text-muted mb-0">Your personal list of saved meals.</p>
      </div>

      {!recipes.length ? (
        <div className="alert alert-secondary">
          You have not saved any recipes yet. Search from the home page and save one.
        </div>
      ) : (
        <div className="row g-4">
          {recipes.map((meal) => (
            <RecipeCard
              key={meal.idMeal}
              meal={meal}
              saved
              onToggleSave={handleToggleSave}
              rating={ratings[meal.idMeal]}
              currentUser={currentUser}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SavedRecipesPage;
