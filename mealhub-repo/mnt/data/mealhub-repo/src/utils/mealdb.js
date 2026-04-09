const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export async function searchMealsByTopic(topic) {
  const response = await fetch(`${BASE_URL}/search.php?s=${encodeURIComponent(topic)}`);
  if (!response.ok) throw new Error('Unable to fetch recipes.');
  const data = await response.json();
  return data.meals || [];
}

export async function getMealById(id) {
  const response = await fetch(`${BASE_URL}/lookup.php?i=${encodeURIComponent(id)}`);
  if (!response.ok) throw new Error('Unable to fetch recipe details.');
  const data = await response.json();
  return data.meals?.[0] || null;
}

export function extractIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i += 1) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (ingredient) {
      ingredients.push({
        name: ingredient,
        measure: measure || 'To taste',
      });
    }
  }

  return ingredients.sort((a, b) => a.name.localeCompare(b.name));
}
