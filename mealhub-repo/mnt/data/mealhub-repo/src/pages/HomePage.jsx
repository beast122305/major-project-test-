import { useEffect, useMemo, useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import SearchBar from '../components/SearchBar';
import { useAuth } from '../context/AuthContext';
import { searchMealsByTopic } from '../utils/mealdb';
import { getUserCollection, getUserMap, setUserCollection } from '../utils/storage';

const SAVED_KEY = 'mealhub_saved_recipes';
const RATINGS_KEY = 'mealhub_recipe_ratings';

function HomePage() {
  const { currentUser } = useAuth();
  const [query, setQuery] = useState('chicken');
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [savedIds, setSavedIds] = useState([]);
  const [ratings, setRatings] = useState({});

  useEffect(() => {
    handleSearch('chicken');
  }, []);

  useEffect(() => {
    if (!currentUser) {
      setSavedIds([]);
      setRatings({});
      return;
    }

    setSavedIds(getUserCollection(SAVED_KEY, currentUser.id));
    setRatings(getUserMap(RATINGS_KEY, currentUser.id));
  }, [currentUser]);

  const handleSearch = async (forcedTopic) => {
    const topic = (forcedTopic ?? query).trim();
    if (!topic) return;

    try {
      setLoading(true);
      setError('');
      const results = await searchMealsByTopic(topic);
      setMeals(results);
      if (!results.length) {
        setError('No recipes matched that topic. Try a different search.');
      }
    } catch (err) {
      setError(err.message || 'Something went wrong while searching.');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSave = (meal) => {
    if (!currentUser) return;

    const exists = savedIds.includes(meal.idMeal);
    const next = exists ? savedIds.filter((id) => id !== meal.idMeal) : [...savedIds, meal.idMeal];
    setSavedIds(next);
    setUserCollection(SAVED_KEY, currentUser.id, next);
  };

  const summary = useMemo(() => {
    if (!meals.length) return 'No recipes loaded yet.';
    return `${meals.length} recipe${meals.length === 1 ? '' : 's'} found for “${query}”.`;
  }, [meals, query]);

  return (
    <div>
      <section className="p-4 p-md-5 mb-4 rounded-4 hero-panel text-white">
        <div className="col-lg-8">
          <h1 className="display-6 fw-bold mb-3">Find, save, and rate recipes in one place</h1>
          <p className="lead mb-4">
            Search TheMealDB by topic, browse organized ingredients, and build a personal collection.
          </p>
          <SearchBar query={query} setQuery={setQuery} onSearch={handleSearch} loading={loading} />
        </div>
      </section>

      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <div>
          <h2 className="h4 mb-1">Recipe Results</h2>
          <p className="text-muted mb-0">{summary}</p>
        </div>
        {!currentUser ? <span className="badge bg-secondary">Login to save and rate recipes</span> : null}
      </div>

      {error ? <div className="alert alert-warning">{error}</div> : null}

      <div className="row g-4">
        {meals.map((meal) => (
          <RecipeCard
            key={meal.idMeal}
            meal={meal}
            saved={savedIds.includes(meal.idMeal)}
            onToggleSave={handleToggleSave}
            rating={ratings[meal.idMeal]}
            currentUser={currentUser}
          />
        ))}
      </div>
    </div>
  );
}

export default HomePage;
