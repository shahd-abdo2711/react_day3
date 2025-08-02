import { useEffect, useState } from "react";

export default function MealModal({ meal, onClose }) {
  const [fullMeal, setFullMeal] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`)
      .then((res) => res.json())
      .then((data) => setFullMeal(data.meals[0]));
  }, [meal]);

  if (!fullMeal) return null;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = fullMeal[`strIngredient${i}`];
    const measure = fullMeal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push(`${ingredient} - ${measure}`);
    }
  }

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <span className="close" onClick={onClose}>&times;</span>
        <h2>{fullMeal.strMeal}</h2>
        <img src={fullMeal.strMealThumb} alt={fullMeal.strMeal} />
        <h3>Ingredients</h3>
        <ul>
          {ingredients.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
        <h3>Instructions</h3>
        <p>{fullMeal.strInstructions}</p>
        {fullMeal.strYoutube && (
          <a href={fullMeal.strYoutube} target="_blank" rel="noopener noreferrer" className="video-link">
            Watch on YouTube
          </a>
        )}
      </div>
    </div>
  );
}
