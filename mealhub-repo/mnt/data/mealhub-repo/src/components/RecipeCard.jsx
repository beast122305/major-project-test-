import { Link } from 'react-router-dom';

function RecipeCard({ meal, saved, onToggleSave, rating, currentUser }) {
  return (
    <div className="col-md-6 col-xl-4">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={meal.strMealThumb}
          className="card-img-top recipe-thumb"
          alt={meal.strMeal}
        />
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
            <h5 className="card-title mb-0">{meal.strMeal}</h5>
            {rating ? <span className="badge bg-warning text-dark">{rating}★</span> : null}
          </div>
          <p className="text-muted small mb-2">
            {meal.strCategory || 'Recipe'} • {meal.strArea || 'Global cuisine'}
          </p>
          <p className="card-text flex-grow-1">
            Explore ingredients, instructions, and save this recipe to your personal list.
          </p>
          <div className="d-flex gap-2 mt-auto">
            <Link className="btn btn-outline-primary flex-fill" to={`/recipe/${meal.idMeal}`}>
              View Details
            </Link>
            <button
              className="btn btn-primary"
              onClick={() => onToggleSave(meal)}
              disabled={!currentUser}
              title={currentUser ? 'Save recipe' : 'Login to save recipes'}
            >
              {saved ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
