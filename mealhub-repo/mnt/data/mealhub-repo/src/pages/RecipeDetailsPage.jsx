import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import RatingStars from '../components/RatingStars';
import { useAuth } from '../context/AuthContext';
import { extractIngredients, getMealById } from '../utils/mealdb';
import { getUserCollection, getUserMap, setUserCollection, setUserMap } from '../utils/storage';

const SAVED_KEY = 'mealhub_saved_recipes';
const RATINGS_KEY = 'mealhub_recipe_ratings';

function RecipeDetailsPage() {
  const { id } = useParams();
  const { currentUser } = useAuth();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    const loadMeal = async () => {
      try {
        setLoading(true);
        const result = await getMealById(id);
        setMeal(result);
      } catch (err) {
        setError(err.message || 'Could not load the recipe.');
      } finally {
        setLoading(false);
      }
    };

    loadMeal();
  }, [id]);

  useEffect(() => {
    if (!currentUser || !id) {
      setSaved(false);
      setRating(0);
      return;
    }

    const savedIds = getUserCollection(SAVED_KEY, currentUser.id);
    const ratingMap = getUserMap(RATINGS_KEY, currentUser.id);
    setSaved(savedIds.includes(id));
    setRating(ratingMap[id] || 0);
  }, [currentUser, id]);

  const ingredients = useMemo(() => (meal ? extractIngredients(meal) : []), [meal]);

  const handleSave = () => {
    if (!currentUser || !meal) return;
    const savedIds = getUserCollection(SAVED_KEY, currentUser.id);
    const next = savedIds.includes(id)
      ? savedIds.filter((savedId) => savedId !== id)
      : [...savedIds, id];
    setUserCollection(SAVED_KEY, currentUser.id, next);
    setSaved(next.includes(id));
  };

  const handleRate = (value) => {
    if (!currentUser) return;
    const ratings = getUserMap(RATINGS_KEY, currentUser.id);
    const next = { ...ratings, [id]: value };
    setUserMap(RATINGS_KEY, currentUser.id, next);
    setRating(value);
  };

  if (loading) return <div className="alert alert-info">Loading recipe...</div>;
  if (error) return <div className="alert alert-danger">{error}</div>;
  if (!meal) return <div className="alert alert-warning">Recipe not found.</div>;

  return (
    <div>
      <Link className="btn btn-outline-secondary mb-4" to="/">
        ← Back to Search
      </Link>

      <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
        <div className="row g-0">
          <div className="col-lg-5">
            <img src={meal.strMealThumb} alt={meal.strMeal} className="detail-thumb w-100 h-100" />
          </div>
          <div className="col-lg-7">
            <div className="card-body p-4 p-md-5">
              <div className="d-flex justify-content-between align-items-start gap-3 flex-wrap">
                <div>
                  <h1 className="display-6 fw-bold mb-2">{meal.strMeal}</h1>
                  <p className="text-muted mb-3">
                    {meal.strCategory} • {meal.strArea}
                  </p>
                </div>
                <button
                  className={`btn ${saved ? 'btn-success' : 'btn-primary'}`}
                  onClick={handleSave}
                  disabled={!currentUser}
                >
                  {saved ? 'Saved Recipe' : 'Save Recipe'}
                </button>
              </div>

              <div className="mb-4">
                <h2 className="h5">Rate this recipe</h2>
                {currentUser ? (
                  <RatingStars rating={rating} onRate={handleRate} />
                ) : (
                  <p className="text-muted mb-0">Login to rate this recipe.</p>
                )}
              </div>

              <div className="row g-4">
                <div className="col-md-5">
                  <div className="ingredient-panel rounded-4 p-3 h-100">
                    <h2 className="h5">Organized Ingredients</h2>
                    <ul className="list-group list-group-flush mt-3">
                      {ingredients.map((item) => (
                        <li key={`${item.name}-${item.measure}`} className="list-group-item px-0 bg-transparent">
                          <span className="fw-semibold">{item.name}</span>
                          <span className="text-muted"> — {item.measure}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="col-md-7">
                  <h2 className="h5">Instructions</h2>
                  <p className="instruction-copy white-space-preline">{meal.strInstructions}</p>
                  {meal.strYoutube ? (
                    <a className="btn btn-outline-danger" href={meal.strYoutube} target="_blank" rel="noreferrer">
                      Watch Tutorial
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetailsPage;
